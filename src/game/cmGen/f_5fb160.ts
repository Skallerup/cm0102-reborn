// 0x5fb160 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=0, 90bde0=2, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=11t, 945a09=1, 945b00=2, 945bfe=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fb160(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fb160;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5fb160:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fb160: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 5fb166: push ebx
        R.push((R.esi >>> 0)); // 5fb167: push esi
        R.push((R.edi >>> 0)); // 5fb168: push edi
        R.push(0x98f928); // 5fb169: push 0x98f928
        R.push(0x9cf10c); // 5fb16e: push 0x9cf10c
        R.ebx = ((R.ecx >>> 0)) | 0; // 5fb173: mov ebx, ecx
        R.push(0x987da0); // 5fb175: push 0x987da0
        R.call(0x90bde0, { n: 2, thisEcx: false, calleeClean: false }); // 5fb17a: call 0x90bde0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5fb17f: add esp, 8
        R.push((R.eax >>> 0)); // 5fb182: push eax
        R.call(0x945b00, { n: 2, thisEcx: false, calleeClean: false }); // 5fb183: call 0x945b00
        R.esi = ((R.eax >>> 0)) | 0; // 5fb188: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5fb18a: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5fb18d: test esi, esi
        if (R.zf) { pc = 0x5fb261; continue; } // 5fb18f: je 0x5fb261
        pc = 0x5fb195; continue;
      case 0x5fb195:
        R.push((R.esi >>> 0)); // 5fb195: push esi
        R.edi = (((R.ebx + 0x4) | 0)) | 0; // 5fb196: lea edi, [ebx + 4]
        R.push(0x1); // 5fb199: push 1
        R.push(0x2); // 5fb19b: push 2
        R.push((R.edi >>> 0)); // 5fb19d: push edi
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5fb19e: call 0x945bfe
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5fb1a3: add esp, 0x10
        R.sub((R.eax >>> 0), 0x1, 32); // 5fb1a6: cmp eax, 1
        if (R.zf) { pc = 0x5fb1dd; continue; } // 5fb1a9: je 0x5fb1dd
        pc = 0x5fb1ab; continue;
      case 0x5fb1ab:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5fb1ab: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5fb1af: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5fb1b6: push eax
        R.push((R.ecx >>> 0)); // 5fb1b7: push ecx
        R.push(0x0); // 5fb1b8: push 0
        R.push(0x0); // 5fb1ba: push 0
        R.push(0x9cf0d8); // 5fb1bc: push 0x9cf0d8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fb1c1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fb1c6: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5fb1c9: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5fb1cd: lea eax, [esp + 0x10c]
        R.push(0x448); // 5fb1d4: push 0x448
        R.push((R.edx >>> 0)); // 5fb1d9: push edx
        R.push((R.eax >>> 0)); // 5fb1da: push eax
        pc = 0x5fb228; continue; // 5fb1db: jmp 0x5fb228
      case 0x5fb1dd:
        R.eax = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fb1dd: movsx eax, word ptr [edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5fb1e0: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5fb1e2: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5fb1e5: add ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 5fb1e7: shl ecx, 1
        R.push((R.ecx >>> 0)); // 5fb1e9: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5fb1ea: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb1ef: add esp, 4
        R.m.w32(((R.ebx) | 0) >>> 0, (R.eax >>> 0)); // 5fb1f2: mov dword ptr [ebx], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fb1f4: test eax, eax
        if (!R.zf) { pc = 0x5fb26d; continue; } // 5fb1f6: jne 0x5fb26d
        pc = 0x5fb1f8; continue;
      case 0x5fb1f8:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5fb1f8: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5fb1ff: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 5fb203: push edx
        R.push((R.eax >>> 0)); // 5fb204: push eax
        R.push(0x0); // 5fb205: push 0
        R.push(0x0); // 5fb207: push 0
        R.push(0x9cf0d8); // 5fb209: push 0x9cf0d8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fb20e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fb213: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5fb216: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5fb21d: lea edx, [esp + 0xc]
        R.push(0x452); // 5fb221: push 0x452
        R.push((R.ecx >>> 0)); // 5fb226: push ecx
        R.push((R.edx >>> 0)); // 5fb227: push edx
        pc = 0x5fb228; continue;
      case 0x5fb228:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fb228: call 0x90d130
        R.push((R.eax >>> 0)); // 5fb22d: push eax
        R.push(0x9870e8); // 5fb22e: push 0x9870e8
        R.push(0xae24d0); // 5fb233: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fb238: call 0x944c9f
        R.push(0x0); // 5fb23d: push 0
        R.push(0xae24d0); // 5fb23f: push 0xae24d0
        R.push(0x9870e0); // 5fb244: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5fb249: call 0x5e8290
        R.push((R.esi >>> 0)); // 5fb24e: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fb24f: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 10, thisEcx: false, calleeClean: false }); // 5fb259: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x28, 32)) | 0; // 5fb25e: add esp, 0x28
        pc = 0x5fb261; continue;
      case 0x5fb261:
        R.edi = (R.pop()) | 0; // 5fb261: pop edi
        R.esi = (R.pop()) | 0; // 5fb262: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fb263: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5fb265: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fb266: add esp, 0x200
        return R.ret(0); // 5fb26c: ret 
      case 0x5fb26d:
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fb26d: movsx ecx, word ptr [edi]
        R.push((R.esi >>> 0)); // 5fb270: push esi
        R.push((R.ecx >>> 0)); // 5fb271: push ecx
        R.push(0x22); // 5fb272: push 0x22
        R.push((R.eax >>> 0)); // 5fb274: push eax
        R.call(0x945bfe, { n: 4, thisEcx: true, calleeClean: false }); // 5fb275: call 0x945bfe
        R.edx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fb27a: movsx edx, word ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5fb27d: add esp, 0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5fb280: cmp eax, edx
        if (R.zf) { pc = 0x5fb301; continue; } // 5fb282: je 0x5fb301
        pc = 0x5fb284; continue;
      case 0x5fb284:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5fb284: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 5fb28b: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 5fb28f: push eax
        R.push((R.ecx >>> 0)); // 5fb290: push ecx
        R.push(0x0); // 5fb291: push 0
        R.push(0x0); // 5fb293: push 0
        R.push(0x9cf0d8); // 5fb295: push 0x9cf0d8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fb29a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fb29f: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 5fb2a2: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5fb2a9: lea eax, [esp + 0xc]
        R.push(0x45c); // 5fb2ad: push 0x45c
        R.push((R.edx >>> 0)); // 5fb2b2: push edx
        R.push((R.eax >>> 0)); // 5fb2b3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fb2b4: call 0x90d130
        R.push((R.eax >>> 0)); // 5fb2b9: push eax
        R.push(0x9870e8); // 5fb2ba: push 0x9870e8
        R.push(0xae24d0); // 5fb2bf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fb2c4: call 0x944c9f
        R.push(0x0); // 5fb2c9: push 0
        R.push(0xae24d0); // 5fb2cb: push 0xae24d0
        R.push(0x9870e0); // 5fb2d0: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 5fb2d5: call 0x5e8290
        R.push((R.esi >>> 0)); // 5fb2da: push esi
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fb2db: mov dword ptr [0xb67a34], 0
        R.call(0x945a09, { n: 0, thisEcx: false, calleeClean: false }); // 5fb2e5: call 0x945a09
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5fb2ea: mov ecx, dword ptr [ebx]
        R.push((R.ecx >>> 0)); // 5fb2ec: push ecx
        R.call(0x9452ca, { n: 11, thisEcx: true, calleeClean: false }); // 5fb2ed: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 5fb2f2: add esp, 0x2c
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5fb2f5: xor eax, eax
        R.edi = (R.pop()) | 0; // 5fb2f7: pop edi
        R.esi = (R.pop()) | 0; // 5fb2f8: pop esi
        R.ebx = (R.pop()) | 0; // 5fb2f9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fb2fa: add esp, 0x200
        return R.ret(0); // 5fb300: ret 
      case 0x5fb301:
        R.push((R.esi >>> 0)); // 5fb301: push esi
        R.call(0x945a09, { n: 1, thisEcx: false, calleeClean: false }); // 5fb302: call 0x945a09
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fb307: add esp, 4
        R.eax = (0x1) | 0; // 5fb30a: mov eax, 1
        R.edi = (R.pop()) | 0; // 5fb30f: pop edi
        R.esi = (R.pop()) | 0; // 5fb310: pop esi
        R.ebx = (R.pop()) | 0; // 5fb311: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fb312: add esp, 0x200
        return R.ret(0); // 5fb318: ret 
      default: throw new Error(`f_5fb160: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
