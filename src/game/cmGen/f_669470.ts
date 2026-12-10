// 0x669470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 669ae0=1, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_669470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x669470;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x669470:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 669470: sub esp, 0x200
        R.push((R.esi >>> 0)); // 669476: push esi
        R.esi = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 669477: mov esi, dword ptr [esp + 0x208]
        R.edx = (R.m.u32(((R.esi + 0x5d) | 0) >>> 0)) | 0; // 66947e: mov edx, dword ptr [esi + 0x5d]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 669481: test edx, edx
        if (R.zf) { pc = 0x6694b1; continue; } // 669483: je 0x6694b1
        pc = 0x669485; continue;
      case 0x669485:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 669485: xor cl, cl
        pc = 0x669487; continue;
      case 0x669487:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 669487: movsx eax, cl
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 66948a: lea eax, [eax + eax*8]
        R.sub(R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0), (R.edx >>> 0), 32); // 66948d: cmp dword ptr [eax*8 + 0xb63d60], edx
        if (R.zf) { pc = 0x6694a7; continue; } // 669494: je 0x6694a7
        pc = 0x669496; continue;
      case 0x669496:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 669496: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x23, 8); // 669498: cmp cl, 0x23
        if (R.cL) { pc = 0x669487; continue; } // 66949b: jl 0x669487
        pc = 0x66949d; continue;
      case 0x66949d:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 66949d: mov al, 4
        R.esi = (R.pop()) | 0; // 66949f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6694a0: add esp, 0x200
        return R.ret(0); // 6694a6: ret 
      case 0x6694a7:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6694a7: mov al, cl
        R.esi = (R.pop()) | 0; // 6694a9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6694aa: add esp, 0x200
        return R.ret(0); // 6694b0: ret 
      case 0x6694b1:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6694b1: test esi, esi
        if (!R.zf) { pc = 0x669528; continue; } // 6694b3: jne 0x669528
        pc = 0x6694b5; continue;
      case 0x6694b5:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 6694b5: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 6694b9: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 6694c0: push ecx
        R.push((R.edx >>> 0)); // 6694c1: push edx
        R.push((R.esi >>> 0)); // 6694c2: push esi
        R.push((R.esi >>> 0)); // 6694c3: push esi
        R.push(0x9eaff4); // 6694c4: push 0x9eaff4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6694c9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6694ce: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 6694d1: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 6694d5: lea ecx, [esp + 0x104]
        R.push(0x3d7); // 6694dc: push 0x3d7
        R.push((R.eax >>> 0)); // 6694e1: push eax
        R.push((R.ecx >>> 0)); // 6694e2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6694e3: call 0x90d130
        R.push((R.eax >>> 0)); // 6694e8: push eax
        R.push(0x9870e8); // 6694e9: push 0x9870e8
        R.push(0xae24d0); // 6694ee: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6694f3: call 0x944c9f
        R.push((R.esi >>> 0)); // 6694f8: push esi
        R.push(0xae24d0); // 6694f9: push 0xae24d0
        R.push(0x9870e0); // 6694fe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 669503: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 669508: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 66950b: mov dword ptr [0xb67a34], esi
        pc = 0x669511; continue;
      case 0x669511:
        R.push((R.esi >>> 0)); // 669511: push esi
        R.call(0x669ae0, { n: 1, thisEcx: false, calleeClean: false }); // 669512: call 0x669ae0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 669517: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 66951a: test eax, eax
        if (R.zf) { pc = 0x66956e; continue; } // 66951c: je 0x66956e
        pc = 0x66951e; continue;
      case 0x66951e:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 66951e: mov al, 1
        R.esi = (R.pop()) | 0; // 669520: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669521: add esp, 0x200
        return R.ret(0); // 669527: ret 
      case 0x669528:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 669528: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 66952a: mov ecx, dword ptr [0x9cf79c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 669530: cmp eax, ecx
        if (R.zf) { pc = 0x669564; continue; } // 669532: je 0x669564
        pc = 0x669534; continue;
      case 0x669534:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf77c) | 0) >>> 0), 32); // 669534: cmp eax, dword ptr [0x9cf77c]
        if (R.zf) { pc = 0x669564; continue; } // 66953a: je 0x669564
        pc = 0x66953c; continue;
      case 0x66953c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf774) | 0) >>> 0), 32); // 66953c: cmp eax, dword ptr [0x9cf774]
        if (R.zf) { pc = 0x669564; continue; } // 669542: je 0x669564
        pc = 0x669544; continue;
      case 0x669544:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf770) | 0) >>> 0), 32); // 669544: cmp eax, dword ptr [0x9cf770]
        if (R.zf) { pc = 0x669564; continue; } // 66954a: je 0x669564
        pc = 0x66954c; continue;
      case 0x66954c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf780) | 0) >>> 0), 32); // 66954c: cmp eax, dword ptr [0x9cf780]
        if (R.zf) { pc = 0x669564; continue; } // 669552: je 0x669564
        pc = 0x669554; continue;
      case 0x669554:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf76c) | 0) >>> 0), 32); // 669554: cmp eax, dword ptr [0x9cf76c]
        if (R.zf) { pc = 0x669564; continue; } // 66955a: je 0x669564
        pc = 0x66955c; continue;
      case 0x66955c:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf778) | 0) >>> 0), 32); // 66955c: cmp eax, dword ptr [0x9cf778]
        if (!R.zf) { pc = 0x669511; continue; } // 669562: jne 0x669511
        pc = 0x669564; continue;
      case 0x669564:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 669564: xor al, al
        R.esi = (R.pop()) | 0; // 669566: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 669567: add esp, 0x200
        return R.ret(0); // 66956d: ret 
      case 0x66956e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 66956e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9cf6e4) | 0) >>> 0)) | 0; // 669570: mov ecx, dword ptr [0x9cf6e4]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 669576: cmp eax, ecx
        if (R.zf) { pc = 0x6695b6; continue; } // 669578: je 0x6695b6
        pc = 0x66957a; continue;
      case 0x66957a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf7bc) | 0) >>> 0), 32); // 66957a: cmp eax, dword ptr [0x9cf7bc]
        if (R.zf) { pc = 0x6695b6; continue; } // 669580: je 0x6695b6
        pc = 0x669582; continue;
      case 0x669582:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 669582: xor al, al
        pc = 0x669584; continue;
      case 0x669584:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 669584: movsx ecx, al
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 669587: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 66958a: shl ecx, 3
        R.edx = (R.m.u32(((R.ecx + 0xb63d60) | 0) >>> 0)) | 0; // 66958d: mov edx, dword ptr [ecx + 0xb63d60]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 669593: test edx, edx
        if (!R.zf) { pc = 0x6695a6; continue; } // 669595: jne 0x6695a6
        pc = 0x669597; continue;
      case 0x669597:
        R.edx = (R.m.u32(((R.esi + 0x59) | 0) >>> 0)) | 0; // 669597: mov edx, dword ptr [esi + 0x59]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 66959a: test edx, edx
        if (R.zf) { pc = 0x6695a6; continue; } // 66959c: je 0x6695a6
        pc = 0x66959e; continue;
      case 0x66959e:
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx + 0xb63d64) | 0) >>> 0), 32); // 66959e: cmp edx, dword ptr [ecx + 0xb63d64]
        if (R.zf) { pc = 0x6695b8; continue; } // 6695a4: je 0x6695b8
        pc = 0x6695a6; continue;
      case 0x6695a6:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6695a6: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 6695a8: cmp al, 0x23
        if (R.cL) { pc = 0x669584; continue; } // 6695aa: jl 0x669584
        pc = 0x6695ac; continue;
      case 0x6695ac:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 6695ac: mov al, 3
        R.esi = (R.pop()) | 0; // 6695ae: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6695af: add esp, 0x200
        return R.ret(0); // 6695b5: ret 
      case 0x6695b6:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 6695b6: mov al, 2
        pc = 0x6695b8; continue;
      case 0x6695b8:
        R.esi = (R.pop()) | 0; // 6695b8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 6695b9: add esp, 0x200
        return R.ret(0); // 6695bf: ret 
      default: throw new Error(`f_669470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
