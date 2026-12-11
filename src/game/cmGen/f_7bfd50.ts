// 0x7bfd50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448cb0=4tc, 4c0aa0=16, 4c0c10=1, 527ee0=0, 53dba0=0, 54cdb0=2tc, 58e280=2tc, 58e9b0=3tc, 5a8f60=0, 5b7d20=1, 5cc7d0=0, 5e8290=9, 66f4e0=0, 68d020=0t, 68d040=0t, 68d0d0=2tc, 7c48b0=1tc, 7c6930=2c, 7c6a30=4tc, 802f80=4tc, 90bde0=2, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 945333=4, 945a60=2, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7bfd50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7bfd50;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7bfd50:
        R.push(0xffffffff); // 7bfd50: push -1
        R.push(0x95f67c); // 7bfd52: push 0x95f67c
        R.eax = (0) | 0; // 7bfd57: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7bfd5d: push eax
        /* fs */ // 7bfd5e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x82c, 32)) | 0; // 7bfd65: sub esp, 0x82c
        R.push((R.ebx >>> 0)); // 7bfd6b: push ebx
        R.push((R.ebp >>> 0)); // 7bfd6c: push ebp
        R.push((R.esi >>> 0)); // 7bfd6d: push esi
        R.push((R.edi >>> 0)); // 7bfd6e: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 7bfd6f: mov ebp, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7bfd71: xor edi, edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebp >>> 0)); // 7bfd73: mov dword ptr [esp + 0x34], ebp
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 7bfd77: mov dword ptr [esp + 0x50], edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edi >>> 0)); // 7bfd7b: mov dword ptr [esp + 0x48], edi
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 7bfd7f: mov dword ptr [esp + 0x3c], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7bfd83: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7bfd87: mov dword ptr [esp + 0x1c], edi
        pc = 0x7bfd8b; continue;
      case 0x7bfd8b:
        R.eax = (((R.esp + 0x294) | 0)) | 0; // 7bfd8b: lea eax, [esp + 0x294]
        R.push((R.eax >>> 0)); // 7bfd92: push eax
        R.push(0xc8); // 7bfd93: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 7bfd98: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bfd9e: test eax, eax
        if (R.zf) { pc = 0x7bfe32; continue; } // 7bfda0: je 0x7bfe32
        pc = 0x7bfda6; continue;
      case 0x7bfda6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7bfda6: mov al, byte ptr [esp + 0x294]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7bfdad: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7bfdaf: test al, al
        if (R.zf) { pc = 0x7bfe32; continue; } // 7bfdb1: je 0x7bfe32
        pc = 0x7bfdb3; continue;
      case 0x7bfdb3:
        R.esi = (((R.esp + 0x294) | 0)) | 0; // 7bfdb3: lea esi, [esp + 0x294]
        pc = 0x7bfdba; continue;
      case 0x7bfdba:
        R.push((R.esi >>> 0)); // 7bfdba: push esi
        R.api('kernel32.dll!GetDriveTypeA'); // 7bfdbb: call dword ptr [0x967100]
        R.sub((R.eax >>> 0), 0x5, 32); // 7bfdc1: cmp eax, 5
        if (!R.zf) { pc = 0x7bfe1a; continue; } // 7bfdc4: jne 0x7bfe1a
        pc = 0x7bfdc6; continue;
      case 0x7bfdc6:
        R.push(0x65); // 7bfdc6: push 0x65
        R.push(0x78); // 7bfdc8: push 0x78
        R.push(0x65); // 7bfdca: push 0x65
        R.push(0x2e); // 7bfdcc: push 0x2e
        R.push(0x32); // 7bfdce: push 0x32
        R.push(0x30); // 7bfdd0: push 0x30
        R.push(0x31); // 7bfdd2: push 0x31
        R.push(0x30); // 7bfdd4: push 0x30
        R.push(0x6d); // 7bfdd6: push 0x6d
        R.push(0x63); // 7bfdd8: push 0x63
        R.push((R.esi >>> 0)); // 7bfdda: push esi
        R.ecx = (((R.esp + 0x550) | 0)) | 0; // 7bfddb: lea ecx, [esp + 0x550]
        R.push(0x987e00); // 7bfde2: push 0x987e00
        R.push((R.ecx >>> 0)); // 7bfde7: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7bfde8: call 0x944c9f
        R.edx = (((R.esp + 0x75c) | 0)) | 0; // 7bfded: lea edx, [esp + 0x75c]
        R.push((R.edi >>> 0)); // 7bfdf4: push edi
        R.eax = (((R.esp + 0x55c) | 0)) | 0; // 7bfdf5: lea eax, [esp + 0x55c]
        R.push((R.edx >>> 0)); // 7bfdfc: push edx
        R.push((R.eax >>> 0)); // 7bfdfd: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 7bfdfe: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 7bfe03: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bfe06: test eax, eax
        if (R.zf) { pc = 0x7bfe78; continue; } // 7bfe08: je 0x7bfe78
        pc = 0x7bfe0a; continue;
      case 0x7bfe0a:
        R.ecx = (((R.esp + 0x728) | 0)) | 0; // 7bfe0a: lea ecx, [esp + 0x728]
        R.push((R.ecx >>> 0)); // 7bfe11: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 7bfe12: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7bfe17: add esp, 4
        pc = 0x7bfe1a; continue;
      case 0x7bfe1a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 7bfe1a: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7bfe1d: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x294) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7bfe20: mov al, byte ptr [esp + edx + 0x294]
        R.esi = (((R.esp + R.edx + 0x294) | 0)) | 0; // 7bfe27: lea esi, [esp + edx + 0x294]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7bfe2e: test al, al
        if (!R.zf) { pc = 0x7bfdba; continue; } // 7bfe30: jne 0x7bfdba
        pc = 0x7bfe32; continue;
      case 0x7bfe32:
        R.eax = (((R.esp + 0x94) | 0)) | 0; // 7bfe32: lea eax, [esp + 0x94]
        R.push(0x987df4); // 7bfe39: push 0x987df4
        R.push((R.eax >>> 0)); // 7bfe3e: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7bfe3f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7bfe44: add esp, 8
        R.ecx = (((R.esp + 0x194) | 0)) | 0; // 7bfe47: lea ecx, [esp + 0x194]
        R.push(0x987dc4); // 7bfe4e: push 0x987dc4
        R.push((R.ecx >>> 0)); // 7bfe53: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7bfe54: call 0x66f4e0
        R.edx = (((R.esp + 0x19c) | 0)) | 0; // 7bfe59: lea edx, [esp + 0x19c]
        R.push(0x1); // 7bfe60: push 1
        R.eax = (((R.esp + 0xa0) | 0)) | 0; // 7bfe62: lea eax, [esp + 0xa0]
        R.push((R.edx >>> 0)); // 7bfe69: push edx
        R.push((R.eax >>> 0)); // 7bfe6a: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 7bfe6b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7bfe70: add esp, 0x14
        pc = 0x7bfd8b; continue; // 7bfe73: jmp 0x7bfd8b
      case 0x7bfe78:
        R.push(0x8); // 7bfe78: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7bfe7a: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 7bfe7f: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7bfe81: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 7bfe84: mov dword ptr [esp + 0x24], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7bfe88: cmp esi, edi
        R.m.w32(((R.esp + 0x844) | 0) >>> 0, (R.edi >>> 0)); // 7bfe8a: mov dword ptr [esp + 0x844], edi
        if (R.zf) { pc = 0x7bfeb1; continue; } // 7bfe91: je 0x7bfeb1
        pc = 0x7bfe93; continue;
      case 0x7bfe93:
        R.push(0x2b); // 7bfe93: push 0x2b
        R.push(0xa78340); // 7bfe95: push 0xa78340
        R.push(0x987da0); // 7bfe9a: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 7bfe9f: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7bfea4: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 7bfea7: mov ecx, esi
        R.push((R.eax >>> 0)); // 7bfea9: push eax
        R.call(0x58e280, { n: 2, thisEcx: true, calleeClean: true }); // 7bfeaa: call 0x58e280
        pc = 0x7bfeb3; continue; // 7bfeaf: jmp 0x7bfeb3
      case 0x7bfeb1:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7bfeb1: xor eax, eax
        pc = 0x7bfeb3; continue;
      case 0x7bfeb3:
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7bfeb3: or esi, 0xffffffff
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7bfeb6: cmp eax, edi
        R.m.w32(((R.esp + 0x844) | 0) >>> 0, (R.esi >>> 0)); // 7bfeb8: mov dword ptr [esp + 0x844], esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.eax >>> 0)); // 7bfebf: mov dword ptr [ebp], eax
        if (!R.zf) { pc = 0x7bff33; continue; } // 7bfec2: jne 0x7bff33
        pc = 0x7bfec4; continue;
      case 0x7bfec4:
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 7bfec4: lea ecx, [esp + 0x94]
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 7bfecb: lea edx, [esp + 0x194]
        R.push((R.ecx >>> 0)); // 7bfed2: push ecx
        R.push((R.edx >>> 0)); // 7bfed3: push edx
        R.push((R.edi >>> 0)); // 7bfed4: push edi
        R.push((R.edi >>> 0)); // 7bfed5: push edi
        R.push(0xa78310); // 7bfed6: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7bfedb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7bfee0: add esp, 0x14
        R.eax = (((R.esp + 0x94) | 0)) | 0; // 7bfee3: lea eax, [esp + 0x94]
        R.ecx = (((R.esp + 0x194) | 0)) | 0; // 7bfeea: lea ecx, [esp + 0x194]
        R.push(0x5e); // 7bfef1: push 0x5e
        R.push((R.eax >>> 0)); // 7bfef3: push eax
        R.push((R.ecx >>> 0)); // 7bfef4: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7bfef5: call 0x90d130
        R.push((R.eax >>> 0)); // 7bfefa: push eax
        R.push(0x9870e8); // 7bfefb: push 0x9870e8
        R.push(0xae24d0); // 7bff00: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7bff05: call 0x944c9f
        R.push((R.edi >>> 0)); // 7bff0a: push edi
        R.push(0xae24d0); // 7bff0b: push 0xae24d0
        R.push(0x9870e0); // 7bff10: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7bff15: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7bff1a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7bff1d: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7bff23: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7bff28: call 0x5a8f60
        R.push((R.esi >>> 0)); // 7bff2d: push esi
        throw new Error('C++-undtagelse (0x945934)'); // 7bff2e: call 0x945934
        pc = 0x7bff33; continue;
      case 0x7bff33:
        R.eax = (R.m.u32(((R.esp + 0x84c) | 0) >>> 0)) | 0; // 7bff33: mov eax, dword ptr [esp + 0x84c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7bff3a: cmp eax, edi
        if (R.zf) { pc = 0x7bff4e; continue; } // 7bff3c: je 0x7bff4e
        pc = 0x7bff3e; continue;
      case 0x7bff3e:
        R.push((R.eax >>> 0)); // 7bff3e: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 7bff3f: mov ecx, ebp
        R.call(0x7c48b0, { n: 1, thisEcx: true, calleeClean: true }); // 7bff41: call 0x7c48b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7bff46: test eax, eax
        if (!R.zf) { pc = 0x7c0cd6; continue; } // 7bff48: jne 0x7c0cd6
        pc = 0x7bff4e; continue;
      case 0x7bff4e:
        R.push(0xc80); // 7bff4e: push 0xc80
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, 0x64); // 7bff53: mov dword ptr [ebp + 8], 0x64
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 7bff5a: mov dword ptr [ebp + 0xc], edi
        R.m.w32(((R.ebp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 7bff5d: mov dword ptr [ebp + 0x38], edi
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7bff60: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7bff65: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7bff68: cmp eax, edi
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7bff6a: mov dword ptr [ebp + 4], eax
        if (!R.zf) { pc = 0x7bffde; continue; } // 7bff6d: jne 0x7bffde
        pc = 0x7bff6f; continue;
      case 0x7bff6f:
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 7bff6f: lea edx, [esp + 0x94]
        R.eax = (((R.esp + 0x194) | 0)) | 0; // 7bff76: lea eax, [esp + 0x194]
        R.push((R.edx >>> 0)); // 7bff7d: push edx
        R.push((R.eax >>> 0)); // 7bff7e: push eax
        R.push((R.edi >>> 0)); // 7bff7f: push edi
        R.push((R.edi >>> 0)); // 7bff80: push edi
        R.push(0xa78310); // 7bff81: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7bff86: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7bff8b: add esp, 0x14
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 7bff8e: lea ecx, [esp + 0x94]
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 7bff95: lea edx, [esp + 0x194]
        R.push(0x79); // 7bff9c: push 0x79
        R.push((R.ecx >>> 0)); // 7bff9e: push ecx
        R.push((R.edx >>> 0)); // 7bff9f: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7bffa0: call 0x90d130
        R.push((R.eax >>> 0)); // 7bffa5: push eax
        R.push(0x9870e8); // 7bffa6: push 0x9870e8
        R.push(0xae24d0); // 7bffab: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7bffb0: call 0x944c9f
        R.push((R.edi >>> 0)); // 7bffb5: push edi
        R.push(0xae24d0); // 7bffb6: push 0xae24d0
        R.push(0x9870e0); // 7bffbb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7bffc0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7bffc5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7bffc8: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7bffce: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7bffd3: call 0x5a8f60
        R.push((R.esi >>> 0)); // 7bffd8: push esi
        throw new Error('C++-undtagelse (0x945934)'); // 7bffd9: call 0x945934
        pc = 0x7bffde; continue;
      case 0x7bffde:
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 7bffde: mov eax, dword ptr [0xae236c]
        R.m.w32(((R.ebp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 7bffe3: mov dword ptr [ebp + 0x34], eax
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7bffe6: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 7bffe9: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7bffec: sub ecx, eax
        R.push((R.ecx >>> 0)); // 7bffee: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7bffef: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7bfff4: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7bfff7: cmp eax, edi
        R.m.w32(((R.ebp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 7bfff9: mov dword ptr [ebp + 0x30], eax
        if (!R.zf) { pc = 0x7c0070; continue; } // 7bfffc: jne 0x7c0070
        pc = 0x7bfffe; continue;
      case 0x7bfffe:
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 7bfffe: lea edx, [esp + 0x94]
        R.eax = (((R.esp + 0x194) | 0)) | 0; // 7c0005: lea eax, [esp + 0x194]
        R.push((R.edx >>> 0)); // 7c000c: push edx
        R.push((R.eax >>> 0)); // 7c000d: push eax
        R.push((R.edi >>> 0)); // 7c000e: push edi
        R.push((R.edi >>> 0)); // 7c000f: push edi
        R.push(0xa78310); // 7c0010: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c0015: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c001a: add esp, 0x14
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 7c001d: lea ecx, [esp + 0x94]
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 7c0024: lea edx, [esp + 0x194]
        R.push(0x85); // 7c002b: push 0x85
        R.push((R.ecx >>> 0)); // 7c0030: push ecx
        R.push((R.edx >>> 0)); // 7c0031: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c0032: call 0x90d130
        R.push((R.eax >>> 0)); // 7c0037: push eax
        R.push(0x9870e8); // 7c0038: push 0x9870e8
        R.push(0xae24d0); // 7c003d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c0042: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c0047: push edi
        R.push(0xae24d0); // 7c0048: push 0xae24d0
        R.push(0x9870e0); // 7c004d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c0052: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c0057: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c005a: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7c0060: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7c0065: call 0x5a8f60
        R.push((R.esi >>> 0)); // 7c006a: push esi
        throw new Error('C++-undtagelse (0x945934)'); // 7c006b: call 0x945934
        pc = 0x7c0070; continue;
      case 0x7c0070:
        R.ecx = (R.m.u32(((R.ebp + 0x34) | 0) >>> 0)) | 0; // 7c0070: mov ecx, dword ptr [ebp + 0x34]
        R.eax = (0x40854000) | 0; // 7c0073: mov eax, 0x40854000
        R.m.w32(((R.ebp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 7c0078: mov dword ptr [ebp + 0x20], edi
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 7c007b: mov dword ptr [ebp + 0x10], edi
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c007e: mov dword ptr [ebp + 0x24], eax
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c0081: mov dword ptr [ebp + 0x14], eax
        R.eax = (0x40590000) | 0; // 7c0084: mov eax, 0x40590000
        R.m.w32(((R.ebp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 7c0089: mov dword ptr [ebp + 0x28], edi
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7c008c: mov dword ptr [ebp + 0x18], edi
        R.m.w32(((R.ebp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 7c008f: mov dword ptr [ebp + 0x2c], eax
        R.m.w32(((R.ebp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7c0092: mov dword ptr [ebp + 0x1c], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c0095: xor eax, eax
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 7c0097: cmp ecx, edi
        if (R.cLE) { pc = 0x7c00de; continue; } // 7c0099: jle 0x7c00de
        pc = 0x7c009b; continue;
      case 0x7c009b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c009b: xor ecx, ecx
        pc = 0x7c009d; continue;
      case 0x7c009d:
        R.ebx = (R.m.u32(((R.ebp + 0x30) | 0) >>> 0)) | 0; // 7c009d: mov ebx, dword ptr [ebp + 0x30]
        R.edx = ((R.ecx >>> 0)) | 0; // 7c00a0: mov edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c00a2: add edx, ebx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c00a4: inc eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edx >>> 0)); // 7c00a5: mov dword ptr [esp + 0x38], edx
        R.ecx = (R.add((R.ecx >>> 0), 0x27, 32)) | 0; // 7c00a9: add ecx, 0x27
        R.m.w32(((R.edx) | 0) >>> 0, (R.esi >>> 0)); // 7c00ac: mov dword ptr [edx], esi
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 7c00ae: mov dword ptr [edx + 4], esi
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 7c00b1: mov dword ptr [edx + 8], esi
        R.m.w32(((R.edx + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 7c00b4: mov dword ptr [edx + 0xc], esi
        R.m.w32(((R.edx + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7c00b7: mov dword ptr [edx + 0x10], esi
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7c00ba: mov dword ptr [edx + 0x14], esi
        R.m.w32(((R.edx + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 7c00bd: mov dword ptr [edx + 0x18], esi
        R.m.w32(((R.edx + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 7c00c0: mov dword ptr [edx + 0x1c], esi
        R.m.w16(((R.edx + 0x20) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7c00c3: mov word ptr [edx + 0x20], di
        R.m.w16(((R.edx + 0x22) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 7c00c7: mov word ptr [edx + 0x22], di
        R.m.w8(((R.edx + 0x26) | 0) >>> 0, 0x0); // 7c00cb: mov byte ptr [edx + 0x26], 0
        R.m.w8(((R.edx + 0x25) | 0) >>> 0, 0x0); // 7c00cf: mov byte ptr [edx + 0x25], 0
        R.m.w8(((R.edx + 0x24) | 0) >>> 0, 0x0); // 7c00d3: mov byte ptr [edx + 0x24], 0
        R.edx = (R.m.u32(((R.ebp + 0x34) | 0) >>> 0)) | 0; // 7c00d7: mov edx, dword ptr [ebp + 0x34]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7c00da: cmp eax, edx
        if (R.cL) { pc = 0x7c009d; continue; } // 7c00dc: jl 0x7c009d
        pc = 0x7c00de; continue;
      case 0x7c00de:
        R.m.w32(((R.ebp + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 7c00de: mov dword ptr [ebp + 0x3c], edi
        R.m.w32(((R.ebp + 0x40) | 0) >>> 0, (R.edi >>> 0)); // 7c00e1: mov dword ptr [ebp + 0x40], edi
        R.m.w32(((R.ebp + 0x44) | 0) >>> 0, (R.edi >>> 0)); // 7c00e4: mov dword ptr [ebp + 0x44], edi
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c00e7: mov eax, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7c00ec: mov esi, dword ptr [0xae23bc]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c00f2: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7c00f4: mov dword ptr [esp + 0x14], edi
        if (R.cLE) { pc = 0x7c0279; continue; } // 7c00f8: jle 0x7c0279
        pc = 0x7c00fe; continue;
      case 0x7c00fe:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x56) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7c00fe: movsx cx, byte ptr [esi + 0x56]
        R.eax = (0x14) | 0; // 7c0103: mov eax, 0x14
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 7c0108: mov byte ptr [esp + 0x2c], 1
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c010d: sub eax, ecx
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 7c010f: lea edi, [eax + eax*4]
        R.edi = (R.shl((R.edi >>> 0), 0x1, 32)) | 0; // 7c0112: shl edi, 1
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 7c0114: mov dword ptr [esp + 0x4c], edi
        pc = 0x7c0118; continue;
      case 0x7c0118:
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7c0118: mov ebx, dword ptr [esp + 0x2c]
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c011c: mov ecx, ebp
        R.push((R.ebx >>> 0)); // 7c011e: push ebx
        R.push((R.esi >>> 0)); // 7c011f: push esi
        R.call(0x7c6930, { n: 2, thisEcx: false, calleeClean: true }); // 7c0120: call 0x7c6930
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7c0125: test ax, ax
        if (R.zf) { pc = 0x7c0166; continue; } // 7c0128: je 0x7c0166
        pc = 0x7c012a; continue;
      case 0x7c012a:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7c012a: cmp ax, di
        if (R.cL) { pc = 0x7c0166; continue; } // 7c012d: jl 0x7c0166
        pc = 0x7c012f; continue;
      case 0x7c012f:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c012f: movsx ecx, ax
        R.edx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c0132: movsx edx, di
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7c0135: sub ecx, edx
        R.eax = (0x51eb851f) | 0; // 7c0137: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7c013c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 7c013e: sar edx, 4
        R.eax = ((R.edx >>> 0)) | 0; // 7c0141: mov eax, edx
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0xa); // 7c0143: mov byte ptr [esp + 0x30], 0xa
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 7c0148: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c014b: add edx, eax
        R.sub((R.edx >>> 0), 0xa, 32); // 7c014d: cmp edx, 0xa
        if (!R.cLE) { pc = 0x7c0156; continue; } // 7c0150: jg 0x7c0156
        pc = 0x7c0152; continue;
      case 0x7c0152:
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c0152: mov byte ptr [esp + 0x30], dl
        pc = 0x7c0156; continue;
      case 0x7c0156:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7c0156: mov ecx, dword ptr [esp + 0x30]
        R.push(0x0); // 7c015a: push 0
        R.push((R.ecx >>> 0)); // 7c015c: push ecx
        R.push((R.ebx >>> 0)); // 7c015d: push ebx
        R.push((R.esi >>> 0)); // 7c015e: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c015f: mov ecx, ebp
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 7c0161: call 0x7c6a30
        pc = 0x7c0166; continue;
      case 0x7c0166:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0166: mov al, byte ptr [esp + 0x2c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7c016a: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x40, 8); // 7c016c: cmp al, 0x40
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c016e: mov byte ptr [esp + 0x2c], al
        if (R.cLE) { pc = 0x7c0118; continue; } // 7c0172: jle 0x7c0118
        pc = 0x7c0174; continue;
      case 0x7c0174:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7c0174: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0177: test eax, eax
        if (!R.zf) { pc = 0x7c025d; continue; } // 7c0179: jne 0x7c025d
        pc = 0x7c017f; continue;
      case 0x7c017f:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7c017f: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0182: test eax, eax
        if (R.zf) { pc = 0x7c025d; continue; } // 7c0184: je 0x7c025d
        pc = 0x7c018a; continue;
      case 0x7c018a:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7c018a: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c018d: test eax, eax
        if (R.zf) { pc = 0x7c025d; continue; } // 7c018f: je 0x7c025d
        pc = 0x7c0195; continue;
      case 0x7c0195:
        R.edi = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 7c0195: mov edi, dword ptr [eax + 0x53]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c0198: test edi, edi
        if (R.zf) { pc = 0x7c025d; continue; } // 7c019a: je 0x7c025d
        pc = 0x7c01a0; continue;
      case 0x7c01a0:
        R.sub((R.edi >>> 0), R.m.u32(((R.esi + 0x1a) | 0) >>> 0), 32); // 7c01a0: cmp edi, dword ptr [esi + 0x1a]
        if (R.zf) { pc = 0x7c025d; continue; } // 7c01a3: je 0x7c025d
        pc = 0x7c01a9; continue;
      case 0x7c01a9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xdd6eca) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c01a9: mov al, byte ptr [0xdd6eca]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c01ae: mov cl, byte ptr [esi + 0x40]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c01b1: sub al, cl
        if (R.sf) { pc = 0x7c025d; continue; } // 7c01b3: js 0x7c025d
        pc = 0x7c01b9; continue;
      case 0x7c01b9:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 7c01b9: cmp al, 0xa
        if (R.cLE) { pc = 0x7c01c1; continue; } // 7c01bb: jle 0x7c01c1
        pc = 0x7c01bd; continue;
      case 0x7c01bd:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 7c01bd: mov al, 0xa
        pc = 0x7c01c9; continue; // 7c01bf: jmp 0x7c01c9
      case 0x7c01c1:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c01c1: test al, al
        if (R.zf) { pc = 0x7c025d; continue; } // 7c01c3: je 0x7c025d
        pc = 0x7c01c9; continue;
      case 0x7c01c9:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c01c9: movsx edx, al
        R.eax = (((R.m.u8(((R.esi + 0x56) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c01cc: movsx eax, byte ptr [esi + 0x56]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7c01d0: mov dword ptr [esp + 0x24], edx
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 7c01d4: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c01d8: mov dword ptr [esp + 0x24], eax
        R.st[0] = R.st[0] * R.m.s32(((R.esp + 0x24) | 0) >>> 0); // 7c01dc: fimul dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.05; // 7c01e0: fmul qword ptr [0x967888]
        R.ftol(); // 7c01e6: call 0x945640
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c01eb: mov cl, byte ptr [edi + 0x77]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c01ee: mov bl, al
        R.eax = (R.m.u32(((R.ebp + 0x3c) | 0) >>> 0)) | 0; // 7c01f0: mov eax, dword ptr [ebp + 0x3c]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c01f3: mov byte ptr [esp + 0x10], bl
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c01f7: test eax, eax
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c01f9: mov byte ptr [esp + 0x20], cl
        if (!R.zf) { pc = 0x7c020d; continue; } // 7c01fd: jne 0x7c020d
        pc = 0x7c01ff; continue;
      case 0x7c01ff:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c01ff: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c0203: mov edx, dword ptr [esp + 0x20]
        R.push(0x1); // 7c0207: push 1
        R.push((R.ecx >>> 0)); // 7c0209: push ecx
        R.push((R.edx >>> 0)); // 7c020a: push edx
        pc = 0x7c0255; continue; // 7c020b: jmp 0x7c0255
      case 0x7c020d:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c020d: mov edx, dword ptr [esi]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c020f: mov byte ptr [esp + 0x44], cl
        R.ecx = (R.m.u32(((R.ebp + 0x44) | 0) >>> 0)) | 0; // 7c0213: mov ecx, dword ptr [ebp + 0x44]
        R.push(0x7c6d40); // 7c0216: push 0x7c6d40
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 7c021b: mov dword ptr [esp + 0x44], edx
        R.push(0x6); // 7c021f: push 6
        R.push((R.ecx >>> 0)); // 7c0221: push ecx
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 7c0222: lea edx, [esp + 0x4c]
        R.push((R.eax >>> 0)); // 7c0226: push eax
        R.push((R.edx >>> 0)); // 7c0227: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7c0228: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c022d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0230: test eax, eax
        if (R.zf) { pc = 0x7c0249; continue; } // 7c0232: je 0x7c0249
        pc = 0x7c0234; continue;
      case 0x7c0234:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0234: mov dl, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c0237: add dl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c0239: mov cl, dl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c023b: mov byte ptr [eax + 5], dl
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 7c023e: cmp cl, 0xa
        if (R.cLE) { pc = 0x7c025d; continue; } // 7c0241: jle 0x7c025d
        pc = 0x7c0243; continue;
      case 0x7c0243:
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0xa); // 7c0243: mov byte ptr [eax + 5], 0xa
        pc = 0x7c025d; continue; // 7c0247: jmp 0x7c025d
      case 0x7c0249:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c0249: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c024d: mov ecx, dword ptr [esp + 0x20]
        R.push(0x1); // 7c0251: push 1
        R.push((R.eax >>> 0)); // 7c0253: push eax
        R.push((R.ecx >>> 0)); // 7c0254: push ecx
        pc = 0x7c0255; continue;
      case 0x7c0255:
        R.push((R.esi >>> 0)); // 7c0255: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c0256: mov ecx, ebp
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 7c0258: call 0x7c6a30
        pc = 0x7c025d; continue;
      case 0x7c025d:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c025d: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c0261: mov ecx, dword ptr [0xae2364]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c0267: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 7c0268: add esi, 0x6e
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c026b: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c026d: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x7c00fe; continue; } // 7c0271: jl 0x7c00fe
        pc = 0x7c0277; continue;
      case 0x7c0277:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c0277: xor edi, edi
        pc = 0x7c0279; continue;
      case 0x7c0279:
        R.edx = (R.m.u32(((R.ebp + 0x44) | 0) >>> 0)) | 0; // 7c0279: mov edx, dword ptr [ebp + 0x44]
        R.eax = (R.m.u32(((R.ebp + 0x3c) | 0) >>> 0)) | 0; // 7c027c: mov eax, dword ptr [ebp + 0x3c]
        R.push(0x7c6d40); // 7c027f: push 0x7c6d40
        R.push(0x6); // 7c0284: push 6
        R.push((R.edx >>> 0)); // 7c0286: push edx
        R.push((R.eax >>> 0)); // 7c0287: push eax
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 7c0288: call 0x945333
        R.push(0xa78300); // 7c028d: push 0xa78300
        R.push(0xae2c98); // 7c0292: push 0xae2c98
        R.call(0x945a60, { n: 6, thisEcx: false, calleeClean: false }); // 7c0297: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7c029c: add esp, 0x18
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c029f: test eax, eax
        if (!R.zf) { pc = 0x7c0cd6; continue; } // 7c02a1: jne 0x7c0cd6
        pc = 0x7c02a7; continue;
      case 0x7c02a7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb74348) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c02a7: mov al, byte ptr [0xb74348]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c02ac: test al, al
        if (!R.zf) { pc = 0x7c0cd6; continue; } // 7c02ae: jne 0x7c0cd6
        pc = 0x7c02b4; continue;
      case 0x7c02b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9b5981) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c02b4: mov al, byte ptr [0x9b5981]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c02b9: test al, al
        if (R.zf) { pc = 0x7c0cd6; continue; } // 7c02bb: je 0x7c0cd6
        pc = 0x7c02c1; continue;
      case 0x7c02c1:
        R.sub(R.m.u32(((0xae23cc) | 0) >>> 0), (R.edi >>> 0), 32); // 7c02c1: cmp dword ptr [0xae23cc], edi
        if (!R.zf) { pc = 0x7c0330; continue; } // 7c02c7: jne 0x7c0330
        pc = 0x7c02c9; continue;
      case 0x7c02c9:
        R.ecx = (((R.esp + 0x94) | 0)) | 0; // 7c02c9: lea ecx, [esp + 0x94]
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 7c02d0: lea edx, [esp + 0x194]
        R.push((R.ecx >>> 0)); // 7c02d7: push ecx
        R.push((R.edx >>> 0)); // 7c02d8: push edx
        R.push((R.edi >>> 0)); // 7c02d9: push edi
        R.push((R.edi >>> 0)); // 7c02da: push edi
        R.push(0xa78310); // 7c02db: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c02e0: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c02e5: add esp, 0x14
        R.eax = (((R.esp + 0x94) | 0)) | 0; // 7c02e8: lea eax, [esp + 0x94]
        R.ecx = (((R.esp + 0x194) | 0)) | 0; // 7c02ef: lea ecx, [esp + 0x194]
        R.push(0xef); // 7c02f6: push 0xef
        R.push((R.eax >>> 0)); // 7c02fb: push eax
        R.push((R.ecx >>> 0)); // 7c02fc: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c02fd: call 0x90d130
        R.push((R.eax >>> 0)); // 7c0302: push eax
        R.push(0x9870e8); // 7c0303: push 0x9870e8
        R.push(0xae24d0); // 7c0308: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c030d: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c0312: push edi
        R.push(0xae24d0); // 7c0313: push 0xae24d0
        R.push(0x9870e0); // 7c0318: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c031d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c0322: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c0325: mov dword ptr [0xb67a34], edi
        pc = 0x7c0cd6; continue; // 7c032b: jmp 0x7c0cd6
      case 0x7c0330:
        R.edx = (((R.esp + 0x35c) | 0)) | 0; // 7c0330: lea edx, [esp + 0x35c]
        R.push(0x9b5084); // 7c0337: push 0x9b5084
        R.push((R.edx >>> 0)); // 7c033c: push edx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 7c033d: call 0x66f4e0
        R.eax = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c0342: mov eax, dword ptr [0xae2374]
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0347: mov ecx, dword ptr [0xae23cc]
        R.push(0x7c6d90); // 7c034d: push 0x7c6d90
        R.push(0x11); // 7c0352: push 0x11
        R.push((R.eax >>> 0)); // 7c0354: push eax
        R.push((R.ecx >>> 0)); // 7c0355: push ecx
        R.call(0x945333, { n: 6, thisEcx: false, calleeClean: false }); // 7c0356: call 0x945333
        R.edx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c035b: mov edx, dword ptr [0xae2374]
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 7c0361: add esp, 0x18
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c0364: xor ebx, ebx
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c0366: xor esi, esi
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 7c0368: dec edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 7c0369: mov dword ptr [esp + 0x20], esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c036d: test edx, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 7c036f: mov dword ptr [esp + 0x14], edi
        if (R.cL) { pc = 0x7c05a0; continue; } // 7c0373: jl 0x7c05a0
        pc = 0x7c0379; continue;
      case 0x7c0379:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7c0379: xor ebp, ebp
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7c037b: mov dword ptr [esp + 0x10], ebp
        pc = 0x7c037f; continue;
      case 0x7c037f:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c037f: mov ecx, dword ptr [esp + 0x14]
        R.edi = (0x1f4) | 0; // 7c0383: mov edi, 0x1f4
        R.eax = ((R.ecx >>> 0)) | 0; // 7c0388: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 7c038a: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.edi >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7c038b: idiv edi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c038d: test edx, edx
        if (!R.zf) { pc = 0x7c03b0; continue; } // 7c038f: jne 0x7c03b0
        pc = 0x7c0391; continue;
      case 0x7c0391:
        R.eax = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c0391: mov eax, dword ptr [0xae2374]
        R.push(0xffffffff); // 7c0396: push -1
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7c0398: inc ecx
        R.edx = (((R.eax + R.eax) | 0)) | 0; // 7c0399: lea edx, [eax + eax]
        R.eax = (((R.esp + 0x360) | 0)) | 0; // 7c039c: lea eax, [esp + 0x360]
        R.push((R.edx >>> 0)); // 7c03a3: push edx
        R.push((R.ecx >>> 0)); // 7c03a4: push ecx
        R.push((R.eax >>> 0)); // 7c03a5: push eax
        R.ecx = (0xb74450) | 0; // 7c03a6: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 7c03ab: call 0x802f80
        pc = 0x7c03b0; continue;
      case 0x7c03b0:
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c03b0: mov ecx, dword ptr [0xae23cc]
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c03b6: add ebp, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c03b8: mov al, byte ptr [ebp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c03bb: test al, al
        if (R.zf) { pc = 0x7c03ca; continue; } // 7c03bd: je 0x7c03ca
        pc = 0x7c03bf; continue;
      case 0x7c03bf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c03bf: mov al, byte ptr [ebp + 0xf]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c03c2: test al, al
        if (!R.zf) { pc = 0x7c03ca; continue; } // 7c03c4: jne 0x7c03ca
        pc = 0x7c03c6; continue;
      case 0x7c03c6:
        R.m.w8(((R.ebp + 0x10) | 0) >>> 0, 0x0); // 7c03c6: mov byte ptr [ebp + 0x10], 0
        pc = 0x7c03ca; continue;
      case 0x7c03ca:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7c03ca: mov eax, dword ptr [ebp + 4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c03cd: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c03cf: cmp eax, edi
        if (R.zf) { pc = 0x7c055e; continue; } // 7c03d1: je 0x7c055e
        pc = 0x7c03d7; continue;
      case 0x7c03d7:
        R.sub(R.m.u32(((R.eax + 0x61) | 0) >>> 0), (R.edi >>> 0), 32); // 7c03d7: cmp dword ptr [eax + 0x61], edi
        if (R.zf) { pc = 0x7c055e; continue; } // 7c03da: je 0x7c055e
        pc = 0x7c03e0; continue;
      case 0x7c03e0:
        R.ecx = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 7c03e0: mov ecx, dword ptr [ebp + 0xa]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 7c03e3: cmp ecx, edi
        if (R.zf) { pc = 0x7c055e; continue; } // 7c03e5: je 0x7c055e
        pc = 0x7c03eb; continue;
      case 0x7c03eb:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7c03eb: cmp eax, ebx
        if (!R.zf) { pc = 0x7c03f3; continue; } // 7c03ed: jne 0x7c03f3
        pc = 0x7c03ef; continue;
      case 0x7c03ef:
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 7c03ef: cmp ecx, esi
        if (R.zf) { pc = 0x7c0424; continue; } // 7c03f1: je 0x7c0424
        pc = 0x7c03f3; continue;
      case 0x7c03f3:
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 7c03f3: cmp ebx, edi
        if (R.zf) { pc = 0x7c0412; continue; } // 7c03f5: je 0x7c0412
        pc = 0x7c03f7; continue;
      case 0x7c03f7:
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7c03f7: cmp esi, edi
        if (R.zf) { pc = 0x7c0412; continue; } // 7c03f9: je 0x7c0412
        pc = 0x7c03fb; continue;
      case 0x7c03fb:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c03fb: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c03ff: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 7c0403: mov ecx, dword ptr [0xad9dac]
        R.push((R.edx >>> 0)); // 7c0409: push edx
        R.push((R.eax >>> 0)); // 7c040a: push eax
        R.push((R.esi >>> 0)); // 7c040b: push esi
        R.push((R.ebx >>> 0)); // 7c040c: push ebx
        R.call(0x448cb0, { n: 4, thisEcx: true, calleeClean: true }); // 7c040d: call 0x448cb0
        pc = 0x7c0412; continue;
      case 0x7c0412:
        R.esi = (R.m.u32(((R.ebp + 0xa) | 0) >>> 0)) | 0; // 7c0412: mov esi, dword ptr [ebp + 0xa]
        R.ebx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7c0415: mov ebx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 7c0418: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 7c041c: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 7c0420: mov dword ptr [esp + 0x1c], edi
        pc = 0x7c0424; continue;
      case 0x7c0424:
        R.push(0xa782f4); // 7c0424: push 0xa782f4
        R.push(0xae2c98); // 7c0429: push 0xae2c98
        R.call(0x945a60, { n: 2, thisEcx: false, calleeClean: false }); // 7c042e: call 0x945a60
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c0433: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0436: test eax, eax
        if (R.zf) { pc = 0x7c0540; continue; } // 7c0438: je 0x7c0540
        pc = 0x7c043e; continue;
      case 0x7c043e:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7c043e: mov eax, dword ptr [ebp + 4]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c0441: cmp eax, edi
        if (R.zf) { pc = 0x7c0540; continue; } // 7c0443: je 0x7c0540
        pc = 0x7c0449; continue;
      case 0x7c0449:
        R.eax = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 7c0449: mov eax, dword ptr [eax + 0x61]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c044c: cmp eax, edi
        if (R.zf) { pc = 0x7c0540; continue; } // 7c044e: je 0x7c0540
        pc = 0x7c0454; continue;
      case 0x7c0454:
        R.push((R.eax >>> 0)); // 7c0454: push eax
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 7c0455: call 0x5b7d20
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c045a: add esp, 4
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 7c045d: cmp ax, 1
        if (!R.zf) { pc = 0x7c0540; continue; } // 7c0461: jne 0x7c0540
        pc = 0x7c0467; continue;
      case 0x7c0467:
        R.sub(R.m.u8(((R.ebp + 0x10) | 0) >>> 0), 0x6, 8); // 7c0467: cmp byte ptr [ebp + 0x10], 6
        if (R.cf) { pc = 0x7c0540; continue; } // 7c046b: jb 0x7c0540
        pc = 0x7c0471; continue;
      case 0x7c0471:
        R.push(0xa782d0); // 7c0471: push 0xa782d0
        R.push(0xde1f64); // 7c0476: push 0xde1f64
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c047b: call 0x944c9f
        R.edi = (0xde1f64) | 0; // 7c0480: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c0485: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c0488: xor eax, eax
        R.push(0x1); // 7c048a: push 1
        R.str('repne scasb'); // 7c048c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7c048e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c0490: dec ecx
        R.push(0x7d0); // 7c0491: push 0x7d0
        R.ecx = (R.add((R.ecx >>> 0), 0xde1f64, 32)) | 0; // 7c0496: add ecx, 0xde1f64
        R.push((R.ecx >>> 0)); // 7c049c: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7c049d: mov ecx, dword ptr [ebp + 4]
        R.push((R.ecx >>> 0)); // 7c04a0: push ecx
        R.call(0x53dba0, { n: 0, thisEcx: false, calleeClean: false }); // 7c04a1: call 0x53dba0
        R.edi = (0x99cae4) | 0; // 7c04a6: mov edi, 0x99cae4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c04ab: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c04ae: xor eax, eax
        R.str('repne scasb'); // 7c04b0: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7c04b2: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c04b4: sub edi, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7c04b6: mov esi, edi
        R.edx = ((R.ecx >>> 0)) | 0; // 7c04b8: mov edx, ecx
        R.edi = (0xde1f64) | 0; // 7c04ba: mov edi, 0xde1f64
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7c04bf: or ecx, 0xffffffff
        R.str('repne scasb'); // 7c04c2: repne scasb al, byte ptr es:[edi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7c04c4: mov ecx, edx
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 7c04c6: dec edi
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7c04c7: shr ecx, 2
        R.str('rep movsd'); // 7c04ca: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 7c04cc: mov ecx, edx
        R.eax = (((R.esp + 0xac) | 0)) | 0; // 7c04ce: lea eax, [esp + 0xac]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7c04d5: and ecx, 3
        R.push((R.eax >>> 0)); // 7c04d8: push eax
        R.str('rep movsb'); // 7c04d9: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (((R.esp + 0x1b0) | 0)) | 0; // 7c04db: lea ecx, [esp + 0x1b0]
        R.push((R.ecx >>> 0)); // 7c04e2: push ecx
        R.push(0x0); // 7c04e3: push 0
        R.push(0x0); // 7c04e5: push 0
        R.push(0xa78310); // 7c04e7: push 0xa78310
        R.call(0x944cff, { n: 11, thisEcx: true, calleeClean: false }); // 7c04ec: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 7c04f1: add esp, 0x2c
        R.edx = (((R.esp + 0x94) | 0)) | 0; // 7c04f4: lea edx, [esp + 0x94]
        R.eax = (((R.esp + 0x194) | 0)) | 0; // 7c04fb: lea eax, [esp + 0x194]
        R.push(0x139); // 7c0502: push 0x139
        R.push((R.edx >>> 0)); // 7c0507: push edx
        R.push((R.eax >>> 0)); // 7c0508: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c0509: call 0x90d130
        R.push((R.eax >>> 0)); // 7c050e: push eax
        R.push(0x9870e8); // 7c050f: push 0x9870e8
        R.push(0xae24d0); // 7c0514: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c0519: call 0x944c9f
        R.push(0x0); // 7c051e: push 0
        R.push(0xae24d0); // 7c0520: push 0xae24d0
        R.push(0x9870e0); // 7c0525: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c052a: call 0x5e8290
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 7c052f: mov esi, dword ptr [esp + 0x44]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c0533: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c0536: mov dword ptr [0xb67a34], 0
        pc = 0x7c0540; continue;
      case 0x7c0540:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.ebp + 0xf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0540: movzx cx, byte ptr [ebp + 0xf]
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c0545: mov edx, dword ptr [esp + 0x18]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c0549: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c054d: add edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7c054f: mov dword ptr [esp + 0x18], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ebp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0553: movzx dx, byte ptr [ebp + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c0558: add eax, edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7c055a: mov dword ptr [esp + 0x1c], eax
        pc = 0x7c055e; continue;
      case 0x7c055e:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c055e: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c0562: mov ebp, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c0566: mov ecx, dword ptr [0xae2374]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c056c: inc eax
        R.ebp = (R.add((R.ebp >>> 0), 0x11, 32)) | 0; // 7c056d: add ebp, 0x11
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c0570: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c0571: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c0573: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 7c0577: mov dword ptr [esp + 0x10], ebp
        if (R.cLE) { pc = 0x7c037f; continue; } // 7c057b: jle 0x7c037f
        pc = 0x7c0581; continue;
      case 0x7c0581:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7c0581: test ebx, ebx
        if (R.zf) { pc = 0x7c05a0; continue; } // 7c0583: je 0x7c05a0
        pc = 0x7c0585; continue;
      case 0x7c0585:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c0585: test esi, esi
        if (R.zf) { pc = 0x7c05a0; continue; } // 7c0587: je 0x7c05a0
        pc = 0x7c0589; continue;
      case 0x7c0589:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c0589: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c058d: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 7c0591: mov ecx, dword ptr [0xad9dac]
        R.push((R.edx >>> 0)); // 7c0597: push edx
        R.push((R.eax >>> 0)); // 7c0598: push eax
        R.push((R.esi >>> 0)); // 7c0599: push esi
        R.push((R.ebx >>> 0)); // 7c059a: push ebx
        R.call(0x448cb0, { n: 4, thisEcx: true, calleeClean: true }); // 7c059b: call 0x448cb0
        pc = 0x7c05a0; continue;
      case 0x7c05a0:
        R.ecx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c05a0: mov ecx, dword ptr [0xae2374]
        R.edx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c05a6: mov edx, dword ptr [0xae23cc]
        R.push(0x7c6de0); // 7c05ac: push 0x7c6de0
        R.push(0x11); // 7c05b1: push 0x11
        R.push((R.ecx >>> 0)); // 7c05b3: push ecx
        R.push((R.edx >>> 0)); // 7c05b4: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7c05b5: call 0x945333
        R.edi = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c05ba: mov edi, dword ptr [0xae2374]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7c05c0: add esp, 0x10
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x1); // 7c05c3: mov dword ptr [esp + 0x20], 1
        R.eax = (((R.edi + -0x2) | 0)) | 0; // 7c05cb: lea eax, [edi - 2]
        R.sub((R.eax >>> 0), 0x1, 32); // 7c05ce: cmp eax, 1
        if (R.cLE) { pc = 0x7c072a; continue; } // 7c05d1: jle 0x7c072a
        pc = 0x7c05d7; continue;
      case 0x7c05d7:
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c05d7: mov ecx, dword ptr [0xae23cc]
        R.eax = (0x11) | 0; // 7c05dd: mov eax, 0x11
        pc = 0x7c05e2; continue;
      case 0x7c05e2:
        R.esi = (R.m.u32(((R.eax + R.ecx + -0xd) | 0) >>> 0)) | 0; // 7c05e2: mov esi, dword ptr [eax + ecx - 0xd]
        R.edx = (R.m.u32(((R.eax + R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c05e6: mov edx, dword ptr [eax + ecx + 4]
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 7c05ea: cmp esi, edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 7c05ec: mov dword ptr [esp + 0x24], esi
        if (!R.zf) { pc = 0x7c0711; continue; } // 7c05f0: jne 0x7c0711
        pc = 0x7c05f6; continue;
      case 0x7c05f6:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx + -0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c05f6: mov dx, word ptr [eax + ecx - 9]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + R.ecx + 0x19) | 0) >>> 0), 16); // 7c05fb: cmp dx, word ptr [eax + ecx + 0x19]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c0600: mov dword ptr [esp + 0x10], edx
        if (R.zf) { pc = 0x7c0711; continue; } // 7c0604: je 0x7c0711
        pc = 0x7c060a; continue;
      case 0x7c060a:
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + R.ecx + 0x8) | 0) >>> 0), 16); // 7c060a: cmp dx, word ptr [eax + ecx + 8]
        if (!R.zf) { pc = 0x7c0711; continue; } // 7c060f: jne 0x7c0711
        pc = 0x7c0615; continue;
      case 0x7c0615:
        R.ebp = (R.m.u32(((R.eax + R.ecx + -0x7) | 0) >>> 0)) | 0; // 7c0615: mov ebp, dword ptr [eax + ecx - 7]
        R.edx = (R.m.u32(((R.eax + R.ecx + 0xa) | 0) >>> 0)) | 0; // 7c0619: mov edx, dword ptr [eax + ecx + 0xa]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 7c061d: cmp ebp, edx
        if (R.zf) { pc = 0x7c0711; continue; } // 7c061f: je 0x7c0711
        pc = 0x7c0625; continue;
      case 0x7c0625:
        R.sub((R.ebp >>> 0), R.m.u32(((R.eax + R.ecx + 0x1b) | 0) >>> 0), 32); // 7c0625: cmp ebp, dword ptr [eax + ecx + 0x1b]
        if (!R.zf) { pc = 0x7c0711; continue; } // 7c0629: jne 0x7c0711
        pc = 0x7c062f; continue;
      case 0x7c062f:
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + R.ecx + 0x15) | 0) >>> 0), 32); // 7c062f: cmp esi, dword ptr [eax + ecx + 0x15]
        if (!R.zf) { pc = 0x7c0711; continue; } // 7c0633: jne 0x7c0711
        pc = 0x7c0639; continue;
      case 0x7c0639:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0639: mov bl, byte ptr [eax + ecx - 2]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + -0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c063d: mov dl, byte ptr [eax + ecx - 3]
        R.edi = (R.m.u32(((R.eax + R.ecx + -0x11) | 0) >>> 0)) | 0; // 7c0641: mov edi, dword ptr [eax + ecx - 0x11]
        R.esi = (((R.eax + R.ecx + -0x11) | 0)) | 0; // 7c0645: lea esi, [eax + ecx - 0x11]
        R.m.w8(((R.esp + 0x8f) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c0649: mov byte ptr [esp + 0x8f], bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0650: mov bl, byte ptr [eax + ecx - 1]
        R.ecx = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 7c0654: mov ecx, dword ptr [eax + ecx]
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 7c0657: mov dword ptr [esi], ecx
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0659: mov ecx, dword ptr [0xae23cc]
        R.esi = (R.m.u32(((R.eax + R.ecx + 0x4) | 0) >>> 0)) | 0; // 7c065f: mov esi, dword ptr [eax + ecx + 4]
        R.m.w32(((R.eax + R.ecx + -0xd) | 0) >>> 0, (R.esi >>> 0)); // 7c0663: mov dword ptr [eax + ecx - 0xd], esi
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0667: mov ecx, dword ptr [0xae23cc]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + R.ecx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c066d: mov si, word ptr [eax + ecx + 8]
        R.m.w16(((R.eax + R.ecx + -0x9) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c0672: mov word ptr [eax + ecx - 9], si
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0677: mov ecx, dword ptr [0xae23cc]
        R.esi = (R.m.u32(((R.eax + R.ecx + 0xa) | 0) >>> 0)) | 0; // 7c067d: mov esi, dword ptr [eax + ecx + 0xa]
        R.m.w32(((R.eax + R.ecx + -0x7) | 0) >>> 0, (R.esi >>> 0)); // 7c0681: mov dword ptr [eax + ecx - 7], esi
        R.esi = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0685: mov esi, dword ptr [0xae23cc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c068b: mov cl, byte ptr [eax + esi + 0xe]
        R.m.w8(((R.eax + R.esi + -0x3) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c068f: mov byte ptr [eax + esi - 3], cl
        R.esi = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0693: mov esi, dword ptr [0xae23cc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0699: mov cl, byte ptr [eax + esi + 0xf]
        R.m.w8(((R.eax + R.esi + -0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c069d: mov byte ptr [eax + esi - 2], cl
        R.esi = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06a1: mov esi, dword ptr [0xae23cc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c06a7: mov cl, byte ptr [eax + esi + 0x10]
        R.m.w8(((R.eax + R.esi + -0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c06ab: mov byte ptr [eax + esi - 1], cl
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06af: mov ecx, dword ptr [0xae23cc]
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c06b5: mov esi, dword ptr [esp + 0x24]
        R.m.w32(((R.eax + R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 7c06b9: mov dword ptr [eax + ecx], edi
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06bc: mov ecx, dword ptr [0xae23cc]
        R.m.w32(((R.eax + R.ecx + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 7c06c2: mov dword ptr [eax + ecx + 4], esi
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06c6: mov ecx, dword ptr [0xae23cc]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c06cc: mov si, word ptr [esp + 0x10]
        R.m.w16(((R.eax + R.ecx + 0x8) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 7c06d1: mov word ptr [eax + ecx + 8], si
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06d6: mov ecx, dword ptr [0xae23cc]
        R.m.w32(((R.eax + R.ecx + 0xa) | 0) >>> 0, (R.ebp >>> 0)); // 7c06dc: mov dword ptr [eax + ecx + 0xa], ebp
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06e0: mov ecx, dword ptr [0xae23cc]
        R.m.w8(((R.eax + R.ecx + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c06e6: mov byte ptr [eax + ecx + 0xe], dl
        R.edx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06ea: mov edx, dword ptr [0xae23cc]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x8f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c06f0: mov cl, byte ptr [esp + 0x8f]
        R.m.w8(((R.eax + R.edx + 0xf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c06f7: mov byte ptr [eax + edx + 0xf], cl
        R.edx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c06fb: mov edx, dword ptr [0xae23cc]
        R.m.w8(((R.eax + R.edx + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c0701: mov byte ptr [eax + edx + 0x10], bl
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0705: mov ecx, dword ptr [0xae23cc]
        R.edi = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c070b: mov edi, dword ptr [0xae2374]
        pc = 0x7c0711; continue;
      case 0x7c0711:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c0711: mov edx, dword ptr [esp + 0x20]
        R.esi = (((R.edi + -0x2) | 0)) | 0; // 7c0715: lea esi, [edi - 2]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7c0718: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x11, 32)) | 0; // 7c0719: add eax, 0x11
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 7c071c: cmp edx, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 7c071e: mov dword ptr [esp + 0x20], edx
        if (R.cL) { pc = 0x7c05e2; continue; } // 7c0722: jl 0x7c05e2
        pc = 0x7c0728; continue;
      case 0x7c0728:
        pc = 0x7c0730; continue; // 7c0728: jmp 0x7c0730
      case 0x7c072a:
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c072a: mov ecx, dword ptr [0xae23cc]
        pc = 0x7c0730; continue;
      case 0x7c0730:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c0730: xor esi, esi
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7c0732: xor ebp, ebp
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7c0734: cmp edi, esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 7c0736: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7c073a: mov dword ptr [esp + 0x14], esi
        if (R.cLE) { pc = 0x7c0ccd; continue; } // 7c073e: jle 0x7c0ccd
        pc = 0x7c0744; continue;
      case 0x7c0744:
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 7c0744: mov dword ptr [esp + 0x10], esi
        pc = 0x7c0748; continue;
      case 0x7c0748:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c0748: mov edi, dword ptr [esp + 0x14]
        R.ebx = (0x1f4) | 0; // 7c074c: mov ebx, 0x1f4
        R.eax = ((R.edi >>> 0)) | 0; // 7c0751: mov eax, edi
        R.edx = R.eax < 0 ? -1 : 0; // 7c0753: cdq 
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ebx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 7c0754: idiv ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7c0756: test edx, edx
        if (!R.zf) { pc = 0x7c0782; continue; } // 7c0758: jne 0x7c0782
        pc = 0x7c075a; continue;
      case 0x7c075a:
        R.eax = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c075a: mov eax, dword ptr [0xae2374]
        R.push(0xffffffff); // 7c075f: push -1
        R.ecx = (((R.eax + R.eax) | 0)) | 0; // 7c0761: lea ecx, [eax + eax]
        R.edx = (((R.eax + R.edi + 0x1) | 0)) | 0; // 7c0764: lea edx, [eax + edi + 1]
        R.push((R.ecx >>> 0)); // 7c0768: push ecx
        R.eax = (((R.esp + 0x364) | 0)) | 0; // 7c0769: lea eax, [esp + 0x364]
        R.push((R.edx >>> 0)); // 7c0770: push edx
        R.push((R.eax >>> 0)); // 7c0771: push eax
        R.ecx = (0xb74450) | 0; // 7c0772: mov ecx, 0xb74450
        R.call(0x802f80, { n: 4, thisEcx: true, calleeClean: true }); // 7c0777: call 0x802f80
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c077c: mov ecx, dword ptr [0xae23cc]
        pc = 0x7c0782; continue;
      case 0x7c0782:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c0782: mov edx, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c0786: add edx, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7c0788: mov dword ptr [esp + 0x24], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c078c: mov ax, word ptr [edx + 8]
        R.sub(((R.eax >>> 0) & 0xffff), 0x76c, 16); // 7c0790: cmp ax, 0x76c
        if (R.cL) { pc = 0x7c0c7f; continue; } // 7c0794: jl 0x7c0c7f
        pc = 0x7c079a; continue;
      case 0x7c079a:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c079a: movsx eax, ax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c079d: xor edi, edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((0xdd6eca) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c079f: mov di, word ptr [0xdd6eca]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c07a6: cmp eax, edi
        if (!R.cL) { pc = 0x7c0c7f; continue; } // 7c07a8: jge 0x7c0c7f
        pc = 0x7c07ae; continue;
      case 0x7c07ae:
        R.ebx = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 7c07ae: mov ebx, dword ptr [edx + 4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7c07b1: test ebx, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 7c07b3: mov dword ptr [esp + 0x1c], ebx
        if (!R.zf) { pc = 0x7c0808; continue; } // 7c07b7: jne 0x7c0808
        pc = 0x7c07b9; continue;
      case 0x7c07b9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c07b9: test esi, esi
        if (R.zf) { pc = 0x7c0c7f; continue; } // 7c07bb: je 0x7c0c7f
        pc = 0x7c07c1; continue;
      case 0x7c07c1:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7c07c1: test ebp, ebp
        if (R.zf) { pc = 0x7c0c7f; continue; } // 7c07c3: je 0x7c0c7f
        pc = 0x7c07c9; continue;
      case 0x7c07c9:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7c07c9: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c07cd: mov edx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 7c07d1: push ebp
        R.ecx = (((R.eax + 0x1c) | 0)) | 0; // 7c07d2: lea ecx, [eax + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 7c07d5: add eax, 0x18
        R.push((R.ecx >>> 0)); // 7c07d8: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c07d9: mov ecx, dword ptr [edx]
        R.push((R.eax >>> 0)); // 7c07db: push eax
        R.call(0x58e9b0, { n: 3, thisEcx: true, calleeClean: true }); // 7c07dc: call 0x58e9b0
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c07e1: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7c07e3: call 0x68d040
        R.push((R.ebp >>> 0)); // 7c07e8: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7c07e9: call 0x944c94
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c07ee: mov ecx, dword ptr [0xae23cc]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7c07f4: xor ebp, ebp
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c07f6: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 7c07f9: mov dword ptr [esp + 0x18], ebp
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ebp >>> 0)); // 7c07fd: mov dword ptr [esp + 0x3c], ebp
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c0801: xor esi, esi
        pc = 0x7c0c7f; continue; // 7c0803: jmp 0x7c0c7f
      case 0x7c0808:
        R.edi = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 7c0808: mov edi, dword ptr [ebx + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c080b: test edi, edi
        if (R.zf) { pc = 0x7c0c7d; continue; } // 7c080d: je 0x7c0c7d
        pc = 0x7c0813; continue;
      case 0x7c0813:
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 7c0813: cmp ebx, esi
        if (R.zf) { pc = 0x7c09d3; continue; } // 7c0815: je 0x7c09d3
        pc = 0x7c081b; continue;
      case 0x7c081b:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7c081b: test ebp, ebp
        if (R.zf) { pc = 0x7c085b; continue; } // 7c081d: je 0x7c085b
        pc = 0x7c081f; continue;
      case 0x7c081f:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7c081f: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c0823: mov edx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 7c0827: push ebp
        R.ecx = (((R.eax + 0x1c) | 0)) | 0; // 7c0828: lea ecx, [eax + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 7c082b: add eax, 0x18
        R.push((R.ecx >>> 0)); // 7c082e: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c082f: mov ecx, dword ptr [edx]
        R.push((R.eax >>> 0)); // 7c0831: push eax
        R.call(0x58e9b0, { n: 3, thisEcx: true, calleeClean: true }); // 7c0832: call 0x58e9b0
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c0837: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7c0839: call 0x68d040
        R.push((R.ebp >>> 0)); // 7c083e: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7c083f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0844: add esp, 4
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c0847: xor edx, edx
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 7c0849: mov dword ptr [esp + 0x48], edx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 7c084d: mov dword ptr [esp + 0x50], edx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7c0851: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.edx >>> 0)); // 7c0855: mov dword ptr [esp + 0x3c], edx
        pc = 0x7c085d; continue; // 7c0859: jmp 0x7c085d
      case 0x7c085b:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7c085b: xor edx, edx
        pc = 0x7c085d; continue;
      case 0x7c085d:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c085d: mov eax, dword ptr [edi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7c085f: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 7c0862: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c0865: sub ecx, eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c0867: mov eax, dword ptr [esp + 0x34]
        R.edi = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 7c086b: mov edi, dword ptr [eax + 0x30]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 7c086e: add ecx, edi
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 7c0870: cmp esi, edx
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ecx >>> 0)); // 7c0872: mov dword ptr [esp + 0x38], ecx
        if (R.zf) { pc = 0x7c09a0; continue; } // 7c0876: je 0x7c09a0
        pc = 0x7c087c; continue;
      case 0x7c087c:
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7c087c: mov ebp, dword ptr [esp + 0x4c]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7c0880: mov bl, 1
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c0882: mov byte ptr [esp + 0x2c], bl
        R.edi = ((R.eax >>> 0)) | 0; // 7c0886: mov edi, eax
        pc = 0x7c0888; continue;
      case 0x7c0888:
        R.ecx = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 7c0888: mov ecx, dword ptr [esi + 0x1a]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c088b: test ecx, ecx
        if (R.zf) { pc = 0x7c09a0; continue; } // 7c088d: je 0x7c09a0
        pc = 0x7c0893; continue;
      case 0x7c0893:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7c0893: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0896: test eax, eax
        if (R.zf) { pc = 0x7c08f2; continue; } // 7c0898: je 0x7c08f2
        pc = 0x7c089a; continue;
      case 0x7c089a:
        R.edx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 7c089a: mov edx, dword ptr [eax + 0x53]
        R.sub(R.m.u8(((R.edx + 0x77) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7c089d: cmp byte ptr [edx + 0x77], bl
        if (!R.zf) { pc = 0x7c08f2; continue; } // 7c08a0: jne 0x7c08f2
        pc = 0x7c08a2; continue;
      case 0x7c08a2:
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 7c08a2: cmp byte ptr [ecx + 0x77], bl
        if (R.zf) { pc = 0x7c08f2; continue; } // 7c08a5: je 0x7c08f2
        pc = 0x7c08a7; continue;
      case 0x7c08a7:
        R.ecx = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 7c08a7: mov ecx, dword ptr [esi + 0x42]
        R.edx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 7c08aa: mov edx, dword ptr [esi + 0x3e]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c08ad: movsx eax, bl
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + R.eax * 2 + 0x292) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c08b0: mov di, word ptr [esp + eax*2 + 0x292]
        R.push((R.ecx >>> 0)); // 7c08b8: push ecx
        R.ebp = (((R.esp + R.eax * 2 + 0x296) | 0)) | 0; // 7c08b9: lea ebp, [esp + eax*2 + 0x296]
        R.push((R.edx >>> 0)); // 7c08c0: push edx
        R.ecx = (0xdd6ec8) | 0; // 7c08c1: mov ecx, 0xdd6ec8
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7c08c6: call 0x54cdb0
        R.sub(((R.edi >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7c08cb: cmp di, ax
        if (R.cLE) { pc = 0x7c08d4; continue; } // 7c08ce: jle 0x7c08d4
        pc = 0x7c08d0; continue;
      case 0x7c08d0:
        R.eax = ((R.edi >>> 0)) | 0; // 7c08d0: mov eax, edi
        pc = 0x7c08e6; continue; // 7c08d2: jmp 0x7c08e6
      case 0x7c08d4:
        R.eax = (R.m.u32(((R.esi + 0x42) | 0) >>> 0)) | 0; // 7c08d4: mov eax, dword ptr [esi + 0x42]
        R.ecx = (R.m.u32(((R.esi + 0x3e) | 0) >>> 0)) | 0; // 7c08d7: mov ecx, dword ptr [esi + 0x3e]
        R.push((R.eax >>> 0)); // 7c08da: push eax
        R.push((R.ecx >>> 0)); // 7c08db: push ecx
        R.ecx = (0xdd6ec8) | 0; // 7c08dc: mov ecx, 0xdd6ec8
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7c08e1: call 0x54cdb0
        pc = 0x7c08e6; continue;
      case 0x7c08e6:
        R.edi = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c08e6: mov edi, dword ptr [esp + 0x34]
        R.m.w16(((R.ebp) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c08ea: mov word ptr [ebp], ax
        R.ebp = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7c08ee: mov ebp, dword ptr [esp + 0x4c]
        pc = 0x7c08f2; continue;
      case 0x7c08f2:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c08f2: movsx edx, bl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + R.edx * 2 + 0x292) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c08f5: mov ax, word ptr [esp + edx*2 + 0x292]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7c08fd: test ax, ax
        if (R.zf) { pc = 0x7c0991; continue; } // 7c0900: je 0x7c0991
        pc = 0x7c0906; continue;
      case 0x7c0906:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7c0906: cmp ax, bp
        if (R.cL) { pc = 0x7c0991; continue; } // 7c0909: jl 0x7c0991
        pc = 0x7c090f; continue;
      case 0x7c090f:
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c090f: movsx ecx, ax
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c0912: movsx eax, bp
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c0915: sub ecx, eax
        R.eax = (0x51eb851f) | 0; // 7c0917: mov eax, 0x51eb851f
        { const p = BigInt(R.eax | 0) * BigInt((((R.ecx >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 7c091c: imul ecx
        R.edx = (R.sar((R.edx >>> 0), 0x4, 32)) | 0; // 7c091e: sar edx, 4
        R.ecx = ((R.edx >>> 0)) | 0; // 7c0921: mov ecx, edx
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, 0xa); // 7c0923: mov byte ptr [esp + 0x30], 0xa
        R.ecx = (R.shr((R.ecx >>> 0), 0x1f, 32)) | 0; // 7c0928: shr ecx, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c092b: add edx, ecx
        R.sub((R.edx >>> 0), 0xa, 32); // 7c092d: cmp edx, 0xa
        if (!R.cLE) { pc = 0x7c0936; continue; } // 7c0930: jg 0x7c0936
        pc = 0x7c0932; continue;
      case 0x7c0932:
        R.m.w8(((R.esp + 0x30) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c0932: mov byte ptr [esp + 0x30], dl
        pc = 0x7c0936; continue;
      case 0x7c0936:
        R.eax = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 7c0936: mov eax, dword ptr [edi + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0939: test eax, eax
        if (R.zf) { pc = 0x7c097d; continue; } // 7c093b: je 0x7c097d
        pc = 0x7c093d; continue;
      case 0x7c093d:
        R.edx = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 7c093d: mov edx, dword ptr [edi + 0x44]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c0940: mov ecx, dword ptr [esi]
        R.push(0x7c6d40); // 7c0942: push 0x7c6d40
        R.push(0x6); // 7c0947: push 6
        R.push((R.edx >>> 0)); // 7c0949: push edx
        R.push((R.eax >>> 0)); // 7c094a: push eax
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 7c094b: lea eax, [esp + 0x50]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 7c094f: mov dword ptr [esp + 0x50], ecx
        R.push((R.eax >>> 0)); // 7c0953: push eax
        R.m.w8(((R.esp + 0x58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c0954: mov byte ptr [esp + 0x58], bl
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 7c0958: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c095d: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0960: test eax, eax
        if (R.zf) { pc = 0x7c097d; continue; } // 7c0962: je 0x7c097d
        pc = 0x7c0964; continue;
      case 0x7c0964:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0964: mov cl, byte ptr [esp + 0x30]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0968: mov dl, byte ptr [eax + 5]
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c096b: add dl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c096d: mov cl, dl
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c096f: mov byte ptr [eax + 5], dl
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 7c0972: cmp cl, 0xa
        if (R.cLE) { pc = 0x7c0991; continue; } // 7c0975: jle 0x7c0991
        pc = 0x7c0977; continue;
      case 0x7c0977:
        R.m.w8(((R.eax + 0x5) | 0) >>> 0, 0xa); // 7c0977: mov byte ptr [eax + 5], 0xa
        pc = 0x7c0991; continue; // 7c097b: jmp 0x7c0991
      case 0x7c097d:
        R.edx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7c097d: mov edx, dword ptr [esp + 0x30]
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 7c0981: mov eax, dword ptr [esp + 0x2c]
        R.push(0x1); // 7c0985: push 1
        R.push((R.edx >>> 0)); // 7c0987: push edx
        R.push((R.eax >>> 0)); // 7c0988: push eax
        R.push((R.esi >>> 0)); // 7c0989: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 7c098a: mov ecx, edi
        R.call(0x7c6a30, { n: 4, thisEcx: true, calleeClean: true }); // 7c098c: call 0x7c6a30
        pc = 0x7c0991; continue;
      case 0x7c0991:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7c0991: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), 0x40, 8); // 7c0993: cmp bl, 0x40
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c0996: mov byte ptr [esp + 0x2c], bl
        if (R.cLE) { pc = 0x7c0888; continue; } // 7c099a: jle 0x7c0888
        pc = 0x7c09a0; continue;
      case 0x7c09a0:
        R.ecx = (0x20) | 0; // 7c09a0: mov ecx, 0x20
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c09a5: xor eax, eax
        R.edi = (((R.esp + 0x294) | 0)) | 0; // 7c09a7: lea edi, [esp + 0x294]
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7c09ae: mov ebp, dword ptr [esp + 0x18]
        R.str('rep stosd'); // 7c09b2: rep stosd dword ptr es:[edi], eax
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c09b4: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (0x14) | 0; // 7c09b8: mov eax, 0x14
        R.ebx = ((R.ecx >>> 0)) | 0; // 7c09bd: mov ebx, ecx
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + 0x56) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7c09bf: movsx dx, byte ptr [ecx + 0x56]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c09c4: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c09c6: mov edx, dword ptr [esp + 0x24]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7c09ca: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 7c09cd: shl eax, 1
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 7c09cf: mov dword ptr [esp + 0x4c], eax
        pc = 0x7c09d3; continue;
      case 0x7c09d3:
        R.ecx = (0xa) | 0; // 7c09d3: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c09d8: xor eax, eax
        R.edi = (((R.esp + 0x54) | 0)) | 0; // 7c09da: lea edi, [esp + 0x54]
        R.str('rep stosd'); // 7c09de: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7c09e0: stosw word ptr es:[edi], ax
        R.str('stosb'); // 7c09e2: stosb byte ptr es:[edi], al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edx + 0x8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c09e3: mov ax, word ptr [edx + 8]
        R.m.w16(((R.esp + 0x54) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c09e7: mov word ptr [esp + 0x54], ax
        R.eax = (R.m.u32(((R.edx + 0xa) | 0) >>> 0)) | 0; // 7c09ec: mov eax, dword ptr [edx + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c09ef: test eax, eax
        if (R.zf) { pc = 0x7c09fb; continue; } // 7c09f1: je 0x7c09fb
        pc = 0x7c09f3; continue;
      case 0x7c09f3:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c09f3: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x56) | 0) >>> 0, (R.ecx >>> 0)); // 7c09f5: mov dword ptr [esp + 0x56], ecx
        pc = 0x7c0a03; continue; // 7c09f9: jmp 0x7c0a03
      case 0x7c09fb:
        R.m.w32(((R.esp + 0x56) | 0) >>> 0, 0xfffffffe); // 7c09fb: mov dword ptr [esp + 0x56], 0xfffffffe
        pc = 0x7c0a03; continue;
      case 0x7c0a03:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a03: mov al, byte ptr [esp + 0x7e]
        R.m.w16(((R.esp + 0x68) | 0) >>> 0, 0xffff); // 7c0a07: mov word ptr [esp + 0x68], 0xffff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c0a0e: and al, 7
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7c0a10: or esi, 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x30, 8)) & 0xff) << 0)) | 0; // 7c0a13: or al, 0x30
        R.m.w8(((R.esp + 0x7e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c0a15: mov byte ptr [esp + 0x7e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a19: mov cl, byte ptr [edx + 0xf]
        R.m.w8(((R.esp + 0x5a) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c0a1c: mov byte ptr [esp + 0x5a], cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a20: mov cl, byte ptr [edx + 0x10]
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c0a23: mov byte ptr [esp + 0x5c], cl
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 7c0a27: mov ecx, dword ptr [esp + 0x50]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c0a2b: test ecx, ecx
        R.m.w32(((R.esp + 0x7a) | 0) >>> 0, (R.esi >>> 0)); // 7c0a2d: mov dword ptr [esp + 0x7a], esi
        if (R.zf) { pc = 0x7c0a69; continue; } // 7c0a31: je 0x7c0a69
        pc = 0x7c0a33; continue;
      case 0x7c0a33:
        R.edi = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 7c0a33: mov edi, dword ptr [esp + 0x48]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c0a37: test edi, edi
        if (R.zf) { pc = 0x7c0a69; continue; } // 7c0a39: je 0x7c0a69
        pc = 0x7c0a3b; continue;
      case 0x7c0a3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a3b: mov al, byte ptr [edx + 0xe]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a3e: mov dl, byte ptr [ecx + 0x2a]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c0a41: test al, al
        if (R.zf) { pc = 0x7c0a57; continue; } // 7c0a43: je 0x7c0a57
        pc = 0x7c0a45; continue;
      case 0x7c0a45:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf9, 8)) & 0xff) << 0)) | 0; // 7c0a45: and dl, 0xf9
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 7c0a48: or dl, 1
        R.m.w8(((R.ecx + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c0a4b: mov byte ptr [ecx + 0x2a], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a4e: mov al, byte ptr [edi + 0x2a]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf9, 8)) & 0xff) << 0)) | 0; // 7c0a51: and al, 0xf9
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x1, 8)) & 0xff) << 0)) | 0; // 7c0a53: or al, 1
        pc = 0x7c0a62; continue; // 7c0a55: jmp 0x7c0a62
      case 0x7c0a57:
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 7c0a57: and dl, 0xf8
        R.m.w8(((R.ecx + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c0a5a: mov byte ptr [ecx + 0x2a], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a5d: mov al, byte ptr [edi + 0x2a]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 7c0a60: and al, 0xf8
        pc = 0x7c0a62; continue;
      case 0x7c0a62:
        R.m.w8(((R.edi + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c0a62: mov byte ptr [edi + 0x2a], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0a65: mov al, byte ptr [esp + 0x7e]
        pc = 0x7c0a69; continue;
      case 0x7c0a69:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x54) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0a69: mov cx, word ptr [esp + 0x54]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x3c) | 0) >>> 0), 16); // 7c0a6e: cmp cx, word ptr [esp + 0x3c]
        if (!R.cf) { pc = 0x7c0ae5; continue; } // 7c0a73: jae 0x7c0ae5
        pc = 0x7c0a75; continue;
      case 0x7c0a75:
        R.edx = (((R.esp + 0x628) | 0)) | 0; // 7c0a75: lea edx, [esp + 0x628]
        R.eax = (((R.esp + 0x424) | 0)) | 0; // 7c0a7c: lea eax, [esp + 0x424]
        R.push((R.edx >>> 0)); // 7c0a83: push edx
        R.push((R.eax >>> 0)); // 7c0a84: push eax
        R.push(0x0); // 7c0a85: push 0
        R.push(0x0); // 7c0a87: push 0
        R.push(0xa78310); // 7c0a89: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c0a8e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c0a93: add esp, 0x14
        R.ecx = (((R.esp + 0x628) | 0)) | 0; // 7c0a96: lea ecx, [esp + 0x628]
        R.edx = (((R.esp + 0x424) | 0)) | 0; // 7c0a9d: lea edx, [esp + 0x424]
        R.push(0x1e0); // 7c0aa4: push 0x1e0
        R.push((R.ecx >>> 0)); // 7c0aa9: push ecx
        R.push((R.edx >>> 0)); // 7c0aaa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c0aab: call 0x90d130
        R.push((R.eax >>> 0)); // 7c0ab0: push eax
        R.push(0x9870e8); // 7c0ab1: push 0x9870e8
        R.push(0xae24d0); // 7c0ab6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c0abb: call 0x944c9f
        R.push(0x0); // 7c0ac0: push 0
        R.push(0xae24d0); // 7c0ac2: push 0xae24d0
        R.push(0x9870e0); // 7c0ac7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c0acc: call 0x5e8290
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0xa2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0ad1: mov al, byte ptr [esp + 0xa2]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c0ad8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c0adb: mov dword ptr [0xb67a34], 0
        pc = 0x7c0ae5; continue;
      case 0x7c0ae5:
        R.ecx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 7c0ae5: mov ecx, dword ptr [esp + 0x54]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7c0ae9: test ebp, ebp
        R.m.w32(((R.esp + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 7c0aeb: mov dword ptr [esp + 0x3c], ecx
        if (!R.zf) { pc = 0x7c0b2a; continue; } // 7c0aef: jne 0x7c0b2a
        pc = 0x7c0af1; continue;
      case 0x7c0af1:
        R.push(0xe); // 7c0af1: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 7c0af3: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0af8: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c0afb: mov dword ptr [esp + 0x24], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0aff: test eax, eax
        R.m.w32(((R.esp + 0x844) | 0) >>> 0, 0x1); // 7c0b01: mov dword ptr [esp + 0x844], 1
        if (R.zf) { pc = 0x7c0b17; continue; } // 7c0b0c: je 0x7c0b17
        pc = 0x7c0b0e; continue;
      case 0x7c0b0e:
        R.ecx = ((R.eax >>> 0)) | 0; // 7c0b0e: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7c0b10: call 0x68d020
        pc = 0x7c0b19; continue; // 7c0b15: jmp 0x7c0b19
      case 0x7c0b17:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c0b17: xor eax, eax
        pc = 0x7c0b19; continue;
      case 0x7c0b19:
        R.ebp = ((R.eax >>> 0)) | 0; // 7c0b19: mov ebp, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0b1b: mov al, byte ptr [esp + 0x7e]
        R.m.w32(((R.esp + 0x844) | 0) >>> 0, (R.esi >>> 0)); // 7c0b1f: mov dword ptr [esp + 0x844], esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 7c0b26: mov dword ptr [esp + 0x18], ebp
        pc = 0x7c0b2a; continue;
      case 0x7c0b2a:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c0b2a: and al, 7
        R.edx = (((R.esp + 0x54) | 0)) | 0; // 7c0b2c: lea edx, [esp + 0x54]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x30, 8)) & 0xff) << 0)) | 0; // 7c0b30: or al, 0x30
        R.push(0x2b); // 7c0b32: push 0x2b
        R.push((R.edx >>> 0)); // 7c0b34: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c0b35: mov ecx, ebp
        R.m.w8(((R.esp + 0x86) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c0b37: mov byte ptr [esp + 0x86], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7c0b3e: call 0x68d0d0
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.eax >>> 0)); // 7c0b43: mov dword ptr [esp + 0x50], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x7e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0b47: mov al, byte ptr [esp + 0x7e]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c0b4b: and al, 7
        R.ecx = (((R.esp + 0x54) | 0)) | 0; // 7c0b4d: lea ecx, [esp + 0x54]
        R.push(0x2b); // 7c0b51: push 0x2b
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x10, 8)) & 0xff) << 0)) | 0; // 7c0b53: or al, 0x10
        R.push((R.ecx >>> 0)); // 7c0b55: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c0b56: mov ecx, ebp
        R.m.w8(((R.esp + 0x86) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c0b58: mov byte ptr [esp + 0x86], al
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7c0b5f: call 0x68d0d0
        R.edi = (R.m.u32(((R.esp + 0x56) | 0) >>> 0)) | 0; // 7c0b64: mov edi, dword ptr [esp + 0x56]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.eax >>> 0)); // 7c0b68: mov dword ptr [esp + 0x48], eax
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7c0b6c: cmp edi, esi
        if (R.cLE) { pc = 0x7c0c54; continue; } // 7c0b6e: jle 0x7c0c54
        pc = 0x7c0b74; continue;
      case 0x7c0b74:
        R.eax = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7c0b74: mov eax, dword ptr [0xae23b4]
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 7c0b79: lea edx, [edi + edi*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7c0b7c: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 7c0b7f: add edx, edi
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7c0b81: add eax, edi
        R.eax = (R.m.u32(((R.eax + R.edx * 4 + 0x53) | 0) >>> 0)) | 0; // 7c0b83: mov eax, dword ptr [eax + edx*4 + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0b87: test eax, eax
        if (R.zf) { pc = 0x7c0c54; continue; } // 7c0b89: je 0x7c0c54
        pc = 0x7c0b8f; continue;
      case 0x7c0b8f:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx + 0x1a) | 0) >>> 0), 32); // 7c0b8f: cmp eax, dword ptr [ebx + 0x1a]
        if (R.zf) { pc = 0x7c0c54; continue; } // 7c0b92: je 0x7c0c54
        pc = 0x7c0b98; continue;
      case 0x7c0b98:
        R.ecx = (R.m.u32(((R.ebx + 0x1e) | 0) >>> 0)) | 0; // 7c0b98: mov ecx, dword ptr [ebx + 0x1e]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7c0b9b: test ecx, ecx
        if (R.zf) { pc = 0x7c0ba7; continue; } // 7c0b9d: je 0x7c0ba7
        pc = 0x7c0b9f; continue;
      case 0x7c0b9f:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7c0b9f: cmp eax, ecx
        if (R.zf) { pc = 0x7c0c54; continue; } // 7c0ba1: je 0x7c0c54
        pc = 0x7c0ba7; continue;
      case 0x7c0ba7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x77) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c0ba7: mov al, byte ptr [eax + 0x77]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7c0baa: test al, al
        if (R.cLE) { pc = 0x7c0c54; continue; } // 7c0bac: jle 0x7c0c54
        pc = 0x7c0bb2; continue;
      case 0x7c0bb2:
        R.sub(((R.eax >>> 0) & 0xff), 0x40, 8); // 7c0bb2: cmp al, 0x40
        if (!R.cLE) { pc = 0x7c0c54; continue; } // 7c0bb4: jg 0x7c0c54
        pc = 0x7c0bba; continue;
      case 0x7c0bba:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7c0bba: movsx ecx, al
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u8(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0bbd: movzx ax, byte ptr [esp + 0x5a]
        R.eax = (R.add((R.eax >>> 0), 0x1e, 32)) | 0; // 7c0bc3: add eax, 0x1e
        R.esi = (((R.esp + R.ecx * 2 + 0x292) | 0)) | 0; // 7c0bc6: lea esi, [esp + ecx*2 + 0x292]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0bcd: mov cx, word ptr [0xae2c92]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c0bd4: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 7c0bd7: mov eax, dword ptr [esp + 0x54]
        R.edx = ((R.edx & 0xffff0000) | (((R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 7c0bdb: sub dx, cx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c0bde: add edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 7c0be0: mov eax, dword ptr [ebx + 0x39]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 7c0be3: shl edx, 1
        R.m.w16(((R.esi) | 0) >>> 0, R.add(R.m.u16(((R.esi) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c0be5: add word ptr [esi], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0be8: mov dx, word ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0beb: test eax, eax
        if (R.zf) { pc = 0x7c0c54; continue; } // 7c0bed: je 0x7c0c54
        pc = 0x7c0bef; continue;
      case 0x7c0bef:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 7c0bef: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x7c0c54; continue; } // 7c0bf1: jne 0x7c0c54
        pc = 0x7c0bf3; continue;
      case 0x7c0bf3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c0bf3: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0bf5: mov ax, word ptr [ebx + 0x40]
        R.ebx = ((R.eax >>> 0)) | 0; // 7c0bf9: mov ebx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c0bfb: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((((R.ecx >>> 0) & 0xffff)) & 0xffff) << 0)) | 0; // 7c0bfd: mov ax, cx
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c0c00: sub eax, ebx
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c0c02: mov ebx, dword ptr [esp + 0x1c]
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c0c06: movsx edx, dx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 7c0c09: lea ecx, [eax + eax*8]
        R.eax = (((R.eax + R.ecx * 8) | 0)) | 0; // 7c0c0c: lea eax, [eax + ecx*8]
        R.ecx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c0c0f: movsx ecx, word ptr [ebx + 0x3e]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7c0c13: lea eax, [eax + eax*4]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c0c16: sub eax, ecx
        R.ecx = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c0c18: movsx ecx, word ptr [0xae2c90]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c0c1f: add eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c0c21: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 7c0c25: fild dword ptr [esp + 0x24]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7c0c29: mov dword ptr [esp + 0x24], edx
        R.st[0] = R.st[0] * 0.7; // 7c0c2d: fmul qword ptr [0x968e40]
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 7c0c33: fild dword ptr [esp + 0x24]
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); R.fpop(); // 7c0c37: fstp qword ptr [esp + 0x24]
        R.fcom(R.st[0], R.f64(((R.esp + 0x24) | 0))); // 7c0c3b: fcom qword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 7c0c3f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 7c0c41: test ah, 0x41
        if (R.zf) { pc = 0x7c0c4c; continue; } // 7c0c44: je 0x7c0c4c
        pc = 0x7c0c46; continue;
      case 0x7c0c46:
        R.fpop(); // 7c0c46: fstp st(0)
        R.fpush(R.f64(((R.esp + 0x24) | 0))); // 7c0c48: fld qword ptr [esp + 0x24]
        pc = 0x7c0c4c; continue;
      case 0x7c0c4c:
        R.ftol(); // 7c0c4c: call 0x945640
        R.m.w16(((R.esi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c0c51: mov word ptr [esi], ax
        pc = 0x7c0c54; continue;
      case 0x7c0c54:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 7c0c54: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c0c57: test eax, eax
        if (R.zf) { pc = 0x7c0c77; continue; } // 7c0c59: je 0x7c0c77
        pc = 0x7c0c5b; continue;
      case 0x7c0c5b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 7c0c5b: cmp dword ptr [eax], edi
        if (!R.zf) { pc = 0x7c0c77; continue; } // 7c0c5d: jne 0x7c0c77
        pc = 0x7c0c5f; continue;
      case 0x7c0c5f:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.esp + 0x5a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0c5f: movzx cx, byte ptr [esp + 0x5a]
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7c0c65: mov eax, dword ptr [esp + 0x38]
        R.m.w16(((R.eax + 0x20) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x20) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 7c0c69: add word ptr [eax + 0x20], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c0c6d: movzx dx, byte ptr [esp + 0x5c]
        R.m.w16(((R.eax + 0x22) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x22) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 7c0c73: add word ptr [eax + 0x22], dx
        pc = 0x7c0c77; continue;
      case 0x7c0c77:
        R.ecx = (R.m.u32(((0xae23cc) | 0) >>> 0)) | 0; // 7c0c77: mov ecx, dword ptr [0xae23cc]
        pc = 0x7c0c7d; continue;
      case 0x7c0c7d:
        R.esi = ((R.ebx >>> 0)) | 0; // 7c0c7d: mov esi, ebx
        pc = 0x7c0c7f; continue;
      case 0x7c0c7f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c0c7f: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c0c83: mov edi, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((0xae2374) | 0) >>> 0)) | 0; // 7c0c87: mov edx, dword ptr [0xae2374]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7c0c8d: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x11, 32)) | 0; // 7c0c8e: add edi, 0x11
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7c0c91: cmp eax, edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c0c93: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 7c0c97: mov dword ptr [esp + 0x10], edi
        if (R.cL) { pc = 0x7c0748; continue; } // 7c0c9b: jl 0x7c0748
        pc = 0x7c0ca1; continue;
      case 0x7c0ca1:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7c0ca1: test ebp, ebp
        if (R.zf) { pc = 0x7c0ccd; continue; } // 7c0ca3: je 0x7c0ccd
        pc = 0x7c0ca5; continue;
      case 0x7c0ca5:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 7c0ca5: mov eax, dword ptr [esp + 0x38]
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c0ca9: mov edx, dword ptr [esp + 0x34]
        R.push((R.ebp >>> 0)); // 7c0cad: push ebp
        R.ecx = (((R.eax + 0x1c) | 0)) | 0; // 7c0cae: lea ecx, [eax + 0x1c]
        R.eax = (R.add((R.eax >>> 0), 0x18, 32)) | 0; // 7c0cb1: add eax, 0x18
        R.push((R.ecx >>> 0)); // 7c0cb4: push ecx
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c0cb5: mov ecx, dword ptr [edx]
        R.push((R.eax >>> 0)); // 7c0cb7: push eax
        R.call(0x58e9b0, { n: 3, thisEcx: true, calleeClean: true }); // 7c0cb8: call 0x58e9b0
        R.ecx = ((R.ebp >>> 0)) | 0; // 7c0cbd: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7c0cbf: call 0x68d040
        R.push((R.ebp >>> 0)); // 7c0cc4: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7c0cc5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c0cca: add esp, 4
        pc = 0x7c0ccd; continue;
      case 0x7c0ccd:
        R.call(0x527ee0, { n: 0, thisEcx: false, calleeClean: false }); // 7c0ccd: call 0x527ee0
        R.ebp = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 7c0cd2: mov ebp, dword ptr [esp + 0x34]
        pc = 0x7c0cd6; continue;
      case 0x7c0cd6:
        R.ecx = (R.m.u32(((R.esp + 0x83c) | 0) >>> 0)) | 0; // 7c0cd6: mov ecx, dword ptr [esp + 0x83c]
        R.edi = (R.pop()) | 0; // 7c0cdd: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 7c0cde: mov eax, ebp
        R.esi = (R.pop()) | 0; // 7c0ce0: pop esi
        R.ebp = (R.pop()) | 0; // 7c0ce1: pop ebp
        R.ebx = (R.pop()) | 0; // 7c0ce2: pop ebx
        /* fs */ // 7c0ce3: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x838, 32)) | 0; // 7c0cea: add esp, 0x838
        return R.ret(1); // 7c0cf0: ret 4
      default: throw new Error(`f_7bfd50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
