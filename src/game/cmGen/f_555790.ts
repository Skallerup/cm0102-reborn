// 0x555790 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e330=0t, 68d040=4t, 7e7860=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_555790(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x555790;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x555790:
        R.push(0xffffffff); // 555790: push -1
        R.push(0x957cab); // 555792: push 0x957cab
        R.eax = (0) | 0; // 555797: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 55579d: push eax
        /* fs */ // 55579e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 5557a5: push ecx
        R.push((R.ebx >>> 0)); // 5557a6: push ebx
        R.push((R.ebp >>> 0)); // 5557a7: push ebp
        R.push((R.esi >>> 0)); // 5557a8: push esi
        R.push((R.edi >>> 0)); // 5557a9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5557aa: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 5557ac: mov dword ptr [esp + 0x10], edi
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5557b0: mov eax, dword ptr [edi + 4]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5557b3: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5557b5: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 5557b7: mov dword ptr [esp + 0x1c], ebx
        if (R.zf) { pc = 0x5557c6; continue; } // 5557bb: je 0x5557c6
        pc = 0x5557bd; continue;
      case 0x5557bd:
        R.push((R.eax >>> 0)); // 5557bd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5557be: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5557c3: add esp, 4
        pc = 0x5557c6; continue;
      case 0x5557c6:
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 5557c6: mov eax, dword ptr [edi + 0xc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5557c9: cmp eax, ebx
        if (R.zf) { pc = 0x5557d6; continue; } // 5557cb: je 0x5557d6
        pc = 0x5557cd; continue;
      case 0x5557cd:
        R.push((R.eax >>> 0)); // 5557cd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5557ce: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5557d3: add esp, 4
        pc = 0x5557d6; continue;
      case 0x5557d6:
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5557d6: mov eax, dword ptr [edi + 0x14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5557d9: cmp eax, ebx
        if (R.zf) { pc = 0x5557e6; continue; } // 5557db: je 0x5557e6
        pc = 0x5557dd; continue;
      case 0x5557dd:
        R.push((R.eax >>> 0)); // 5557dd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5557de: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5557e3: add esp, 4
        pc = 0x5557e6; continue;
      case 0x5557e6:
        R.ebp = (0x2b) | 0; // 5557e6: mov ebp, 0x2b
        pc = 0x5557eb; continue;
      case 0x5557eb:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5557eb: mov eax, dword ptr [edi]
        R.esi = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 5557ed: mov esi, dword ptr [ebx + eax]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5557f0: test esi, esi
        if (R.zf) { pc = 0x555804; continue; } // 5557f2: je 0x555804
        pc = 0x5557f4; continue;
      case 0x5557f4:
        R.ecx = ((R.esi >>> 0)) | 0; // 5557f4: mov ecx, esi
        R.call(0x7e7860, { n: 0, thisEcx: true, calleeClean: false }); // 5557f6: call 0x7e7860
        R.push((R.esi >>> 0)); // 5557fb: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5557fc: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 555801: add esp, 4
        pc = 0x555804; continue;
      case 0x555804:
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 555804: add ebx, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 555807: dec ebp
        if (!R.zf) { pc = 0x5557eb; continue; } // 555808: jne 0x5557eb
        pc = 0x55580a; continue;
      case 0x55580a:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55580a: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55580c: test eax, eax
        if (R.zf) { pc = 0x555819; continue; } // 55580e: je 0x555819
        pc = 0x555810; continue;
      case 0x555810:
        R.push((R.eax >>> 0)); // 555810: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 555811: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 555816: add esp, 4
        pc = 0x555819; continue;
      case 0x555819:
        R.esi = (R.m.u32(((R.edi + 0x18) | 0) >>> 0)) | 0; // 555819: mov esi, dword ptr [edi + 0x18]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 55581c: test esi, esi
        if (R.zf) { pc = 0x555830; continue; } // 55581e: je 0x555830
        pc = 0x555820; continue;
      case 0x555820:
        R.ecx = ((R.esi >>> 0)) | 0; // 555820: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 555822: call 0x58e330
        R.push((R.esi >>> 0)); // 555827: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 555828: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 55582d: add esp, 4
        pc = 0x555830; continue;
      case 0x555830:
        R.ecx = (((R.edi + 0x1c) | 0)) | 0; // 555830: lea ecx, [edi + 0x1c]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 555833: mov dword ptr [esp + 0x1c], 0xffffffff
        R.call(0x68d040, { n: 4, thisEcx: true, calleeClean: false }); // 55583b: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 555840: mov ecx, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 555844: pop edi
        R.esi = (R.pop()) | 0; // 555845: pop esi
        R.ebp = (R.pop()) | 0; // 555846: pop ebp
        R.ebx = (R.pop()) | 0; // 555847: pop ebx
        /* fs */ // 555848: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 55584f: add esp, 0x10
        return R.ret(0); // 555852: ret 
      default: throw new Error(`f_555790: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
