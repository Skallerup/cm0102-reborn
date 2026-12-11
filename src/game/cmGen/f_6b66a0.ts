// 0x6b66a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 53b900=1, 540a50=3, 5c2990=1tc, 600a50=5, 7f9720=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b66a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b66a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6b66a0:
        R.eax = (R.m.u32(((0xa15704) | 0) >>> 0)) | 0; // 6b66a0: mov eax, dword ptr [0xa15704]
        R.push((R.ebx >>> 0)); // 6b66a5: push ebx
        R.push((R.esi >>> 0)); // 6b66a6: push esi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b66a7: test eax, eax
        R.push((R.edi >>> 0)); // 6b66a9: push edi
        R.ebx = (0x1) | 0; // 6b66aa: mov ebx, 1
        if (R.zf) { pc = 0x6b66e9; continue; } // 6b66af: je 0x6b66e9
        pc = 0x6b66b1; continue;
      case 0x6b66b1:
        R.ecx = (0xb63d60) | 0; // 6b66b1: mov ecx, 0xb63d60
        pc = 0x6b66b6; continue;
      case 0x6b66b6:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b66b6: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b66b8: test eax, eax
        if (R.zf) { pc = 0x6b66d4; continue; } // 6b66ba: je 0x6b66d4
        pc = 0x6b66bc; continue;
      case 0x6b66bc:
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x2, 8); // 6b66bc: test byte ptr [eax + 0x11c], 2
        if (R.zf) { pc = 0x6b66d4; continue; } // 6b66c3: je 0x6b66d4
        pc = 0x6b66c5; continue;
      case 0x6b66c5:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 6b66c5: mov eax, dword ptr [eax + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b66c8: test eax, eax
        if (R.zf) { pc = 0x6b66d4; continue; } // 6b66ca: je 0x6b66d4
        pc = 0x6b66cc; continue;
      case 0x6b66cc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b66cc: mov eax, dword ptr [eax]
        R.m.w8(((R.eax + 0xb67a58) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b66ce: mov byte ptr [eax + 0xb67a58], bl
        pc = 0x6b66d4; continue;
      case 0x6b66d4:
        R.ecx = (R.add((R.ecx >>> 0), 0x48, 32)) | 0; // 6b66d4: add ecx, 0x48
        R.sub((R.ecx >>> 0), 0xb64738, 32); // 6b66d7: cmp ecx, 0xb64738
        if (R.cL) { pc = 0x6b66b6; continue; } // 6b66dd: jl 0x6b66b6
        pc = 0x6b66df; continue;
      case 0x6b66df:
        R.m.w32(((0xa15704) | 0) >>> 0, 0x0); // 6b66df: mov dword ptr [0xa15704], 0
        pc = 0x6b66e9; continue;
      case 0x6b66e9:
        R.eax = (R.m.u32(((0xdd7118) | 0) >>> 0)) | 0; // 6b66e9: mov eax, dword ptr [0xdd7118]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b66ee: test eax, eax
        if (!R.zf) { pc = 0x6b66f8; continue; } // 6b66f0: jne 0x6b66f8
        pc = 0x6b66f2; continue;
      case 0x6b66f2:
        R.edi = (R.pop()) | 0; // 6b66f2: pop edi
        R.esi = (R.pop()) | 0; // 6b66f3: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 6b66f4: mov eax, ebx
        R.ebx = (R.pop()) | 0; // 6b66f6: pop ebx
        return R.ret(0); // 6b66f7: ret 
      case 0x6b66f8:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b66f8: mov esi, dword ptr [esp + 0x10]
        R.push(0x0); // 6b66fc: push 0
        R.push(0x0); // 6b66fe: push 0
        R.push((R.ebx >>> 0)); // 6b6700: push ebx
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6b6701: mov ecx, dword ptr [esi + 0x1c]
        R.push((R.ebx >>> 0)); // 6b6704: push ebx
        R.push((R.ecx >>> 0)); // 6b6705: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b6706: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b670b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b670e: test eax, eax
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b6710: jne 0x6b6962
        pc = 0x6b6716; continue;
      case 0x6b6716:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b6716: mov edx, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 6b6719: push eax
        R.push((R.eax >>> 0)); // 6b671a: push eax
        R.push((R.ebx >>> 0)); // 6b671b: push ebx
        R.push((R.ebx >>> 0)); // 6b671c: push ebx
        R.push((R.edx >>> 0)); // 6b671d: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b671e: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b6723: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6726: test eax, eax
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b6728: jne 0x6b6962
        pc = 0x6b672e; continue;
      case 0x6b672e:
        R.push((R.ebx >>> 0)); // 6b672e: push ebx
        R.push((R.eax >>> 0)); // 6b672f: push eax
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6b6730: mov eax, dword ptr [esi + 0x1c]
        R.push((R.eax >>> 0)); // 6b6733: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 6b6734: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b6739: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b673c: test eax, eax
        if (R.zf) { pc = 0x6b6766; continue; } // 6b673e: je 0x6b6766
        pc = 0x6b6740; continue;
      case 0x6b6740:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6b6740: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x0); // 6b6743: push 0
        R.push(0x0); // 6b6745: push 0
        R.push((R.ebx >>> 0)); // 6b6747: push ebx
        R.push((R.ebx >>> 0)); // 6b6748: push ebx
        R.push((R.ebx >>> 0)); // 6b6749: push ebx
        R.push(0x0); // 6b674a: push 0
        R.push((R.ecx >>> 0)); // 6b674c: push ecx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 6b674d: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b6752: add esp, 0xc
        R.push((R.eax >>> 0)); // 6b6755: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b6756: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b675b: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b675e: test eax, eax
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b6760: jne 0x6b6962
        pc = 0x6b6766; continue;
      case 0x6b6766:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b6766: mov edx, dword ptr [esi + 0x20]
        R.push((R.ebx >>> 0)); // 6b6769: push ebx
        R.push(0x0); // 6b676a: push 0
        R.push((R.edx >>> 0)); // 6b676c: push edx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 6b676d: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b6772: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6775: test eax, eax
        if (R.zf) { pc = 0x6b679f; continue; } // 6b6777: je 0x6b679f
        pc = 0x6b6779; continue;
      case 0x6b6779:
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b6779: mov eax, dword ptr [esi + 0x20]
        R.push(0x0); // 6b677c: push 0
        R.push(0x0); // 6b677e: push 0
        R.push((R.ebx >>> 0)); // 6b6780: push ebx
        R.push((R.ebx >>> 0)); // 6b6781: push ebx
        R.push((R.ebx >>> 0)); // 6b6782: push ebx
        R.push(0x0); // 6b6783: push 0
        R.push((R.eax >>> 0)); // 6b6785: push eax
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 6b6786: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6b678b: add esp, 0xc
        R.push((R.eax >>> 0)); // 6b678e: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b678f: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b6794: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6797: test eax, eax
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b6799: jne 0x6b6962
        pc = 0x6b679f; continue;
      case 0x6b679f:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b679f: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf7bc) | 0) >>> 0)) | 0; // 6b67a1: mov eax, dword ptr [0x9cf7bc]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6b67a6: cmp edx, eax
        if (R.zf) { pc = 0x6b6962; continue; } // 6b67a8: je 0x6b6962
        pc = 0x6b67ae; continue;
      case 0x6b67ae:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf6e4) | 0) >>> 0), 32); // 6b67ae: cmp edx, dword ptr [0x9cf6e4]
        if (R.zf) { pc = 0x6b6962; continue; } // 6b67b4: je 0x6b6962
        pc = 0x6b67ba; continue;
      case 0x6b67ba:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf958) | 0) >>> 0), 32); // 6b67ba: cmp edx, dword ptr [0x9cf958]
        if (!R.zf) { pc = 0x6b67fe; continue; } // 6b67c0: jne 0x6b67fe
        pc = 0x6b67c2; continue;
      case 0x6b67c2:
        R.eax = (R.m.u32(((0x9cf2e4) | 0) >>> 0)) | 0; // 6b67c2: mov eax, dword ptr [0x9cf2e4]
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 6b67c7: mov ecx, dword ptr [0xae23a8]
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 6b67cd: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 6b67d0: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6b67d3: add edi, eax
        R.logic(R.m.u8(((R.ecx + R.edi * 2 + 0x11c) | 0) >>> 0) & 0x2, 8); // 6b67d5: test byte ptr [ecx + edi*2 + 0x11c], 2
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b67dd: jne 0x6b6962
        pc = 0x6b67e3; continue;
      case 0x6b67e3:
        R.eax = (R.m.u32(((0x9cf510) | 0) >>> 0)) | 0; // 6b67e3: mov eax, dword ptr [0x9cf510]
        R.edi = (((R.eax + R.eax * 8) | 0)) | 0; // 6b67e8: lea edi, [eax + eax*8]
        R.edi = (R.shl((R.edi >>> 0), 0x4, 32)) | 0; // 6b67eb: shl edi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6b67ee: add edi, eax
        R.logic(R.m.u8(((R.ecx + R.edi * 2 + 0x11c) | 0) >>> 0) & 0x2, 8); // 6b67f0: test byte ptr [ecx + edi*2 + 0x11c], 2
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b67f8: jne 0x6b6962
        pc = 0x6b67fe; continue;
      case 0x6b67fe:
        R.sub((R.edx >>> 0), R.m.u32(((0x9cf684) | 0) >>> 0), 32); // 6b67fe: cmp edx, dword ptr [0x9cf684]
        if (!R.zf) { pc = 0x6b6834; continue; } // 6b6804: jne 0x6b6834
        pc = 0x6b6806; continue;
      case 0x6b6806:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6b6806: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x0); // 6b6809: push 0
        R.push(0x0); // 6b680b: push 0
        R.push((R.ebx >>> 0)); // 6b680d: push ebx
        R.push((R.ebx >>> 0)); // 6b680e: push ebx
        R.push((R.ecx >>> 0)); // 6b680f: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b6810: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b6815: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6818: test eax, eax
        if (!R.zf) { pc = 0x6b6834; continue; } // 6b681a: jne 0x6b6834
        pc = 0x6b681c; continue;
      case 0x6b681c:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b681c: mov edx, dword ptr [esi + 0x20]
        R.push((R.eax >>> 0)); // 6b681f: push eax
        R.push((R.eax >>> 0)); // 6b6820: push eax
        R.push((R.ebx >>> 0)); // 6b6821: push ebx
        R.push((R.ebx >>> 0)); // 6b6822: push ebx
        R.push((R.edx >>> 0)); // 6b6823: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 6b6824: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6b6829: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b682c: test eax, eax
        if (R.zf) { pc = 0x6b694d; continue; } // 6b682e: je 0x6b694d
        pc = 0x6b6834; continue;
      case 0x6b6834:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 6b6834: mov eax, dword ptr [0xae2364]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b6839: xor edx, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6b683b: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6b683e: lea eax, [eax + ecx*2]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6b6841: mov ecx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6b6847: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2 + -0x35) | 0)) | 0; // 6b684a: lea eax, [ecx + eax*2 - 0x35]
        pc = 0x6b684e; continue;
      case 0x6b684e:
        R.ecx = (((R.eax + -0x39) | 0)) | 0; // 6b684e: lea ecx, [eax - 0x39]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b6851: test ecx, ecx
        if (R.zf) { pc = 0x6b687b; continue; } // 6b6853: je 0x6b687b
        pc = 0x6b6855; continue;
      case 0x6b6855:
        R.sub(R.m.u8(((R.eax + 0x26) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 6b6855: cmp byte ptr [eax + 0x26], bl
        if (!R.zf) { pc = 0x6b687b; continue; } // 6b6858: jne 0x6b687b
        pc = 0x6b685a; continue;
      case 0x6b685a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6b685a: mov ecx, dword ptr [eax]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b685c: test ecx, ecx
        if (R.zf) { pc = 0x6b687b; continue; } // 6b685e: je 0x6b687b
        pc = 0x6b6860; continue;
      case 0x6b6860:
        R.edi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6b6860: mov edi, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 6b6863: mov ecx, dword ptr [ecx + 0x57]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x57) | 0) >>> 0), 32); // 6b6866: cmp ecx, dword ptr [edi + 0x57]
        if (R.zf) { pc = 0x6b6962; continue; } // 6b6869: je 0x6b6962
        pc = 0x6b686f; continue;
      case 0x6b686f:
        R.edi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b686f: mov edi, dword ptr [esi + 0x20]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0x57) | 0) >>> 0), 32); // 6b6872: cmp ecx, dword ptr [edi + 0x57]
        if (R.zf) { pc = 0x6b6962; continue; } // 6b6875: je 0x6b6962
        pc = 0x6b687b; continue;
      case 0x6b687b:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6b687b: inc edx
        R.eax = (R.sub((R.eax >>> 0), 0x6e, 32)) | 0; // 6b687c: sub eax, 0x6e
        R.sub((R.edx >>> 0), 0x10, 32); // 6b687f: cmp edx, 0x10
        if (R.cL) { pc = 0x6b684e; continue; } // 6b6882: jl 0x6b684e
        pc = 0x6b6884; continue;
      case 0x6b6884:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b6884: mov edx, dword ptr [esi + 0x20]
        R.push((R.edx >>> 0)); // 6b6887: push edx
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 6b6888: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b688d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6890: test eax, eax
        if (!R.zf) { pc = 0x6b68a7; continue; } // 6b6892: jne 0x6b68a7
        pc = 0x6b6894; continue;
      case 0x6b6894:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6b6894: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 6b6897: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 6b689d: push eax
        R.call(0x5c2990, { n: 1, thisEcx: true, calleeClean: true }); // 6b689e: call 0x5c2990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b68a3: test eax, eax
        if (!R.zf) { pc = 0x6b68b2; continue; } // 6b68a5: jne 0x6b68b2
        pc = 0x6b68a7; continue;
      case 0x6b68a7:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6b68a7: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 6b68a9: mov eax, dword ptr [0x9cf6f8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 6b68ae: cmp ecx, eax
        if (!R.zf) { pc = 0x6b68d5; continue; } // 6b68b0: jne 0x6b68d5
        pc = 0x6b68b2; continue;
      case 0x6b68b2:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 6b68b2: mov edx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 6b68b5: mov ecx, dword ptr [esi + 0x1c]
        R.eax = (((R.m.u16(((R.edx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b68b8: movsx eax, word ptr [edx + 0x80]
        R.edx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 6b68bf: movsx edx, word ptr [ecx + 0x80]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 6b68c6: add eax, edx
        R.sub((R.eax >>> 0), 0x2ee0, 32); // 6b68c8: cmp eax, 0x2ee0
        if (!R.cLE) { pc = 0x6b6962; continue; } // 6b68cd: jg 0x6b6962
        pc = 0x6b68d3; continue;
      case 0x6b68d3:
        pc = 0x6b694d; continue; // 6b68d3: jmp 0x6b694d
      case 0x6b68d5:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6b68d5: mov eax, dword ptr [esi + 0x14]
        R.push((R.esi >>> 0)); // 6b68d8: push esi
        R.push((R.eax >>> 0)); // 6b68d9: push eax
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 6b68da: call 0x48dd70
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6b68df: add esp, 8
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6b68e2: xor edx, edx
        R.ecx = (0xb63d74) | 0; // 6b68e4: mov ecx, 0xb63d74
        pc = 0x6b68e9; continue;
      case 0x6b68e9:
        R.sub(R.m.u8(((R.ecx) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 6b68e9: cmp byte ptr [ecx], al
        if (R.zf) { pc = 0x6b68fb; continue; } // 6b68eb: je 0x6b68fb
        pc = 0x6b68ed; continue;
      case 0x6b68ed:
        R.ecx = (R.add((R.ecx >>> 0), 0x48, 32)) | 0; // 6b68ed: add ecx, 0x48
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 6b68f0: inc edx
        R.sub((R.ecx >>> 0), 0xb6474c, 32); // 6b68f1: cmp ecx, 0xb6474c
        if (R.cL) { pc = 0x6b68e9; continue; } // 6b68f7: jl 0x6b68e9
        pc = 0x6b68f9; continue;
      case 0x6b68f9:
        pc = 0x6b68fd; continue; // 6b68f9: jmp 0x6b68fd
      case 0x6b68fb:
        R.eax = ((R.eax & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6b68fb: mov al, dl
        pc = 0x6b68fd; continue;
      case 0x6b68fd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6b68fd: test al, al
        if (R.zf) { pc = 0x6b6962; continue; } // 6b68ff: je 0x6b6962
        pc = 0x6b6901; continue;
      case 0x6b6901:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6b6901: cmp al, bl
        if (R.zf) { pc = 0x6b6962; continue; } // 6b6903: je 0x6b6962
        pc = 0x6b6905; continue;
      case 0x6b6905:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 6b6905: cmp al, 3
        if (R.zf) { pc = 0x6b6919; continue; } // 6b6907: je 0x6b6919
        pc = 0x6b6909; continue;
      case 0x6b6909:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 6b6909: cmp al, 4
        if (R.zf) { pc = 0x6b6919; continue; } // 6b690b: je 0x6b6919
        pc = 0x6b690d; continue;
      case 0x6b690d:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 6b690d: cmp al, 5
        if (R.zf) { pc = 0x6b6919; continue; } // 6b690f: je 0x6b6919
        pc = 0x6b6911; continue;
      case 0x6b6911:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 6b6911: cmp al, 7
        if (R.zf) { pc = 0x6b6919; continue; } // 6b6913: je 0x6b6919
        pc = 0x6b6915; continue;
      case 0x6b6915:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 6b6915: cmp al, 6
        if (!R.zf) { pc = 0x6b692f; continue; } // 6b6917: jne 0x6b692f
        pc = 0x6b6919; continue;
      case 0x6b6919:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 6b6919: mov ecx, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.ecx + 0x59) | 0) >>> 0)) | 0; // 6b691c: mov ecx, dword ptr [ecx + 0x59]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6b691f: test ecx, ecx
        if (R.zf) { pc = 0x6b692f; continue; } // 6b6921: je 0x6b692f
        pc = 0x6b6923; continue;
      case 0x6b6923:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6b6923: mov edx, dword ptr [ecx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + 0xb67a58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b6925: mov cl, byte ptr [edx + 0xb67a58]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6b692b: test cl, cl
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b692d: jne 0x6b6962
        pc = 0x6b692f; continue;
      case 0x6b692f:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6b692f: cmp al, 0xff
        if (R.cLE) { pc = 0x6b694d; continue; } // 6b6931: jle 0x6b694d
        pc = 0x6b6933; continue;
      case 0x6b6933:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6b6933: movsx eax, al
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 6b6936: lea eax, [eax + eax*8]
        R.eax = (R.m.u32(((R.eax * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 6b6939: mov eax, dword ptr [eax*8 + 0xb63d60]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6b6940: test eax, eax
        if (R.zf) { pc = 0x6b694d; continue; } // 6b6942: je 0x6b694d
        pc = 0x6b6944; continue;
      case 0x6b6944:
        R.logic(R.m.u8(((R.eax + 0x11c) | 0) >>> 0) & 0x2, 8); // 6b6944: test byte ptr [eax + 0x11c], 2
        if (!R.zf) { pc = 0x6b6962; continue; } // 6b694b: jne 0x6b6962
        pc = 0x6b694d; continue;
      case 0x6b694d:
        R.ecx = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 6b694d: mov ecx, dword ptr [0xb74448]
        R.push((R.esi >>> 0)); // 6b6953: push esi
        R.call(0x7f9720, { n: 1, thisEcx: true, calleeClean: true }); // 6b6954: call 0x7f9720
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 6b6959: neg eax
        R.edi = (R.pop()) | 0; // 6b695b: pop edi
        R.esi = (R.pop()) | 0; // 6b695c: pop esi
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 6b695d: sbb eax, eax
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6b695f: inc eax
        R.ebx = (R.pop()) | 0; // 6b6960: pop ebx
        return R.ret(0); // 6b6961: ret 
      case 0x6b6962:
        R.edi = (R.pop()) | 0; // 6b6962: pop edi
        R.esi = (R.pop()) | 0; // 6b6963: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6b6964: xor eax, eax
        R.ebx = (R.pop()) | 0; // 6b6966: pop ebx
        return R.ret(0); // 6b6967: ret 
      default: throw new Error(`f_6b66a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
