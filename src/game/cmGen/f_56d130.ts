// 0x56d130 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56d130(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56d130;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56d130:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56d130: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56d136: push ebx
        R.push((R.esi >>> 0)); // 56d137: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56d138: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56d13a: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56d13c: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 56d142: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d145: cmp eax, ebx
        if (R.zf) { pc = 0x56d158; continue; } // 56d147: je 0x56d158
        pc = 0x56d149; continue;
      case 0x56d149:
        R.push((R.eax >>> 0)); // 56d149: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56d14a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d14f: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 56d152: mov dword ptr [esi + 0xa7], ebx
        pc = 0x56d158; continue;
      case 0x56d158:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 56d158: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d15e: cmp eax, ebx
        if (R.zf) { pc = 0x56d171; continue; } // 56d160: je 0x56d171
        pc = 0x56d162; continue;
      case 0x56d162:
        R.push((R.eax >>> 0)); // 56d162: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56d163: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d168: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 56d16b: mov dword ptr [esi + 0xa3], ebx
        pc = 0x56d171; continue;
      case 0x56d171:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 56d171: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x56d1c0; continue; } // 56d177: je 0x56d1c0
        pc = 0x56d179; continue;
      case 0x56d179:
        R.push((R.edi >>> 0)); // 56d179: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56d17a: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 56d17c: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x56d1aa; continue; } // 56d180: jle 0x56d1aa
        pc = 0x56d182; continue;
      case 0x56d182:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56d182: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 56d188: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d18b: cmp eax, ebx
        if (R.zf) { pc = 0x56d1a1; continue; } // 56d18d: je 0x56d1a1
        pc = 0x56d18f; continue;
      case 0x56d18f:
        R.push((R.eax >>> 0)); // 56d18f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56d190: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56d195: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d19b: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 56d19e: mov dword ptr [ecx + edi*4], ebx
        pc = 0x56d1a1; continue;
      case 0x56d1a1:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d1a1: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56d1a5: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 56d1a6: cmp edi, edx
        if (R.cL) { pc = 0x56d182; continue; } // 56d1a8: jl 0x56d182
        pc = 0x56d1aa; continue;
      case 0x56d1aa:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56d1aa: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 56d1b0: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56d1b1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56d1b6: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 56d1b9: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 56d1bf: pop edi
        pc = 0x56d1c0; continue;
      case 0x56d1c0:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56d1c0: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56d1c3: cmp ecx, ebx
        if (R.zf) { pc = 0x56d1ce; continue; } // 56d1c5: je 0x56d1ce
        pc = 0x56d1c7; continue;
      case 0x56d1c7:
        R.push(0x1); // 56d1c7: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 56d1c9: call 0x4a1c50
        pc = 0x56d1ce; continue;
      case 0x56d1ce:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 56d1ce: movsx ecx, word ptr [esi + 0x3e]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 56d1d2: inc word ptr [esi + 0x40]
        R.push(0x6); // 56d1d6: push 6
        R.push((R.ecx >>> 0)); // 56d1d8: push ecx
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d1d9: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56d1df: mov byte ptr [esi + 0xb1], bl
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 56d1e5: mov dword ptr [esi + 0x45], ebx
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 56d1e8: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 56d1ed: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56d1f0: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 56d1f2: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x56d22a; continue; } // 56d1f8: jne 0x56d22a
        pc = 0x56d1fa; continue;
      case 0x56d1fa:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56d1fa: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56d1fe: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 56d205: push edx
        R.push((R.eax >>> 0)); // 56d206: push eax
        R.push((R.ebx >>> 0)); // 56d207: push ebx
        R.push((R.ebx >>> 0)); // 56d208: push ebx
        R.push(0x9c4224); // 56d209: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d20e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d213: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56d216: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56d21a: lea edx, [esp + 0x108]
        R.push(0x2ad); // 56d221: push 0x2ad
        R.push((R.ecx >>> 0)); // 56d226: push ecx
        R.push((R.edx >>> 0)); // 56d227: push edx
        pc = 0x56d2a4; continue; // 56d228: jmp 0x56d2a4
      case 0x56d22a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56d22a: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56d22c: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 56d22e: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56d234: test eax, eax
        if (!R.cL) { pc = 0x56d268; continue; } // 56d236: jge 0x56d268
        pc = 0x56d238; continue;
      case 0x56d238:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56d238: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56d23f: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 56d243: push ecx
        R.push((R.edx >>> 0)); // 56d244: push edx
        R.push((R.ebx >>> 0)); // 56d245: push ebx
        R.push((R.ebx >>> 0)); // 56d246: push ebx
        R.push(0x9c4224); // 56d247: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d24c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d251: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56d254: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56d25b: lea ecx, [esp + 8]
        R.push(0x2b4); // 56d25f: push 0x2b4
        R.push((R.eax >>> 0)); // 56d264: push eax
        R.push((R.ecx >>> 0)); // 56d265: push ecx
        pc = 0x56d2a4; continue; // 56d266: jmp 0x56d2a4
      case 0x56d268:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56d268: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56d26a: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 56d26c: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56d272: test eax, eax
        if (!R.cL) { pc = 0x56d2d2; continue; } // 56d274: jge 0x56d2d2
        pc = 0x56d276; continue;
      case 0x56d276:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56d276: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56d27d: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56d281: push eax
        R.push((R.ecx >>> 0)); // 56d282: push ecx
        R.push((R.ebx >>> 0)); // 56d283: push ebx
        R.push((R.ebx >>> 0)); // 56d284: push ebx
        R.push(0x9c4224); // 56d285: push 0x9c4224
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56d28a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56d28f: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56d292: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56d299: lea eax, [esp + 8]
        R.push(0x2bb); // 56d29d: push 0x2bb
        R.push((R.edx >>> 0)); // 56d2a2: push edx
        R.push((R.eax >>> 0)); // 56d2a3: push eax
        pc = 0x56d2a4; continue;
      case 0x56d2a4:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56d2a4: call 0x90d130
        R.push((R.eax >>> 0)); // 56d2a9: push eax
        R.push(0x9870e8); // 56d2aa: push 0x9870e8
        R.push(0xae24d0); // 56d2af: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56d2b4: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56d2b9: push ebx
        R.push(0xae24d0); // 56d2ba: push 0xae24d0
        R.push(0x9870e0); // 56d2bf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56d2c4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56d2c9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56d2cc: mov dword ptr [0xb67a34], ebx
        pc = 0x56d2d2; continue;
      case 0x56d2d2:
        R.esi = (R.pop()) | 0; // 56d2d2: pop esi
        R.ebx = (R.pop()) | 0; // 56d2d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56d2d4: add esp, 0x200
        return R.ret(0); // 56d2da: ret 
      default: throw new Error(`f_56d130: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
