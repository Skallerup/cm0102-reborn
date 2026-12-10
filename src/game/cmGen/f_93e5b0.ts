// 0x93e5b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9364c0=3, 9365d0=5t, 9368e0=4, 93b300=0, 93b370=4, 941760=0, 941ba0=3, 9422d0=2, 942330=1, 943d50=0, 944180=2, 9443a0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93e5b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93e5b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93e5b0:
        R.esp = (R.sub((R.esp >>> 0), 0x6c, 32)) | 0; // 93e5b0: sub esp, 0x6c
        R.push((R.ebx >>> 0)); // 93e5b3: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 93e5b4: mov ebx, dword ptr [esp + 0x74]
        R.push((R.ebp >>> 0)); // 93e5b8: push ebp
        R.push((R.esi >>> 0)); // 93e5b9: push esi
        R.eax = (R.m.u32(((R.ebx + 0x13d) | 0) >>> 0)) | 0; // 93e5ba: mov eax, dword ptr [ebx + 0x13d]
        R.ebp = (((R.ebx + 0x13d) | 0)) | 0; // 93e5c0: lea ebp, [ebx + 0x13d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e5c6: test eax, eax
        if (!R.zf) { pc = 0x93e6e7; continue; } // 93e5c8: jne 0x93e6e7
        pc = 0x93e5ce; continue;
      case 0x93e5ce:
        R.eax = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e5ce: mov eax, dword ptr [ebx + 0x139]
        R.push((R.eax >>> 0)); // 93e5d4: push eax
        R.call(0x943d50, { n: 0, thisEcx: false, calleeClean: false }); // 93e5d5: call 0x943d50
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x137) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 93e5da: mov cx, word ptr [ebx + 0x137]
        R.push((R.ebp >>> 0)); // 93e5e1: push ebp
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 93e5e2: movsx eax, ax
        R.push((R.ecx >>> 0)); // 93e5e5: push ecx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93e5e6: mov ecx, dword ptr [ebx + 4]
        R.push((R.eax >>> 0)); // 93e5e9: push eax
        R.push((R.ecx >>> 0)); // 93e5ea: push ecx
        R.call(0x9365d0, { n: 5, thisEcx: true, calleeClean: false }); // 93e5eb: call 0x9365d0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 93e5f0: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e5f3: test eax, eax
        if (R.zf) { pc = 0x93e604; continue; } // 93e5f5: je 0x93e604
        pc = 0x93e5f7; continue;
      case 0x93e5f7:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93e5f7: mov edx, dword ptr [ebx + 4]
        R.push((R.eax >>> 0)); // 93e5fa: push eax
        R.push((R.edx >>> 0)); // 93e5fb: push edx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93e5fc: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e601: add esp, 8
        pc = 0x93e604; continue;
      case 0x93e604:
        R.eax = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e604: mov eax, dword ptr [ebx + 0x139]
        R.push((R.eax >>> 0)); // 93e60a: push eax
        R.call(0x942330, { n: 1, thisEcx: false, calleeClean: false }); // 93e60b: call 0x942330
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e610: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 93e613: xor ecx, ecx
        R.sub((R.eax >>> 0), 0x3e8, 32); // 93e615: cmp eax, 0x3e8
        R.eax = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e61a: mov eax, dword ptr [ebx + 0x139]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 93e620: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 93e623: inc ecx
        R.m.w32(((R.ebx + 0x12f) | 0) >>> 0, (R.ecx >>> 0)); // 93e624: mov dword ptr [ebx + 0x12f], ecx
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 93e62a: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93e62d: test ecx, ecx
        if (!R.zf) { pc = 0x93e6b9; continue; } // 93e62f: jne 0x93e6b9
        pc = 0x93e635; continue;
      case 0x93e635:
        R.ecx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 93e635: mov ecx, dword ptr [eax + 0x3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93e638: test ecx, ecx
        if (!R.zf) { pc = 0x93e665; continue; } // 93e63a: jne 0x93e665
        pc = 0x93e63c; continue;
      case 0x93e63c:
        R.push(0x54324b47); // 93e63c: push 0x54324b47
        R.push((R.eax >>> 0)); // 93e641: push eax
        R.call(0x9422d0, { n: 2, thisEcx: false, calleeClean: false }); // 93e642: call 0x9422d0
        R.esi = ((R.eax >>> 0)) | 0; // 93e647: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e649: add esp, 8
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 93e64c: test esi, esi
        if (R.zf) { pc = 0x93e665; continue; } // 93e64e: je 0x93e665
        pc = 0x93e650; continue;
      case 0x93e650:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 93e650: lea edx, [esp + 0xc]
        R.push((R.esi >>> 0)); // 93e654: push esi
        R.push((R.edx >>> 0)); // 93e655: push edx
        R.call(0x93b300, { n: 0, thisEcx: false, calleeClean: false }); // 93e656: call 0x93b300
        R.push(0x0); // 93e65b: push 0
        R.push((R.esi >>> 0)); // 93e65d: push esi
        R.call(0x941760, { n: 0, thisEcx: false, calleeClean: false }); // 93e65e: call 0x941760
        pc = 0x93e689; continue; // 93e663: jmp 0x93e689
      case 0x93e665:
        R.edx = (R.m.u32(((R.ebx + 0x12f) | 0) >>> 0)) | 0; // 93e665: mov edx, dword ptr [ebx + 0x12f]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 93e66b: xor eax, eax
        R.sub((R.edx >>> 0), 0x2, 32); // 93e66d: cmp edx, 2
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 93e670: mov edx, dword ptr [ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 93e673: sete al
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 93e676: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 93e67a: push eax
        R.eax = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e67b: mov eax, dword ptr [ebx + 0x139]
        R.push((R.ecx >>> 0)); // 93e681: push ecx
        R.push((R.edx >>> 0)); // 93e682: push edx
        R.push((R.eax >>> 0)); // 93e683: push eax
        R.call(0x93b370, { n: 4, thisEcx: false, calleeClean: false }); // 93e684: call 0x93b370
        pc = 0x93e689; continue;
      case 0x93e689:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93e689: mov ecx, dword ptr [ebx + 4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e68c: add esp, 0x10
        R.push((R.edi >>> 0)); // 93e68f: push edi
        R.push(0x6c); // 93e690: push 0x6c
        R.push((R.ecx >>> 0)); // 93e692: push ecx
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 93e693: call 0x9443a0
        R.edx = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e698: mov edx, dword ptr [ebx + 0x139]
        R.ecx = (0x1b) | 0; // 93e69e: mov ecx, 0x1b
        R.esi = (((R.esp + 0x18) | 0)) | 0; // 93e6a3: lea esi, [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e6a7: add esp, 8
        R.m.w32(((R.edx + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 93e6aa: mov dword ptr [edx + 0x38], eax
        R.eax = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e6ad: mov eax, dword ptr [ebx + 0x139]
        R.edi = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 93e6b3: mov edi, dword ptr [eax + 0x38]
        R.str('rep movsd'); // 93e6b6: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.edi = (R.pop()) | 0; // 93e6b8: pop edi
        pc = 0x93e6b9; continue;
      case 0x93e6b9:
        R.edx = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e6b9: mov edx, dword ptr [ebx + 0x139]
        R.ecx = (R.m.u32(((R.ebx + 0x12f) | 0) >>> 0)) | 0; // 93e6bf: mov ecx, dword ptr [ebx + 0x12f]
        R.push((R.ecx >>> 0)); // 93e6c5: push ecx
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 93e6c6: mov ecx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.edx + 0x38) | 0) >>> 0)) | 0; // 93e6c9: mov eax, dword ptr [edx + 0x38]
        R.push((R.eax >>> 0)); // 93e6cc: push eax
        R.push((R.ecx >>> 0)); // 93e6cd: push ecx
        R.call(0x9364c0, { n: 3, thisEcx: false, calleeClean: false }); // 93e6ce: call 0x9364c0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93e6d3: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e6d6: test eax, eax
        if (R.zf) { pc = 0x93e6e7; continue; } // 93e6d8: je 0x93e6e7
        pc = 0x93e6da; continue;
      case 0x93e6da:
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93e6da: mov edx, dword ptr [ebx + 4]
        R.push((R.eax >>> 0)); // 93e6dd: push eax
        R.push((R.edx >>> 0)); // 93e6de: push edx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93e6df: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e6e4: add esp, 8
        pc = 0x93e6e7; continue;
      case 0x93e6e7:
        R.eax = (R.m.u32(((R.ebx + 0xe6) | 0) >>> 0)) | 0; // 93e6e7: mov eax, dword ptr [ebx + 0xe6]
        R.ecx = (R.m.u32(((R.ebx + 0x126) | 0) >>> 0)) | 0; // 93e6ed: mov ecx, dword ptr [ebx + 0x126]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 93e6f3: cmp ecx, eax
        if (!R.zf) { pc = 0x93e707; continue; } // 93e6f5: jne 0x93e707
        pc = 0x93e6f7; continue;
      case 0x93e6f7:
        R.ecx = (R.m.u32(((R.ebx + 0x12a) | 0) >>> 0)) | 0; // 93e6f7: mov ecx, dword ptr [ebx + 0x12a]
        R.edx = (R.m.u32(((R.ebx + 0xea) | 0) >>> 0)) | 0; // 93e6fd: mov edx, dword ptr [ebx + 0xea]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 93e703: cmp ecx, edx
        if (R.zf) { pc = 0x93e775; continue; } // 93e705: je 0x93e775
        pc = 0x93e707; continue;
      case 0x93e707:
        R.edx = (R.m.u32(((R.ebx + 0xea) | 0) >>> 0)) | 0; // 93e707: mov edx, dword ptr [ebx + 0xea]
        R.esi = (((R.ebx + 0x12e) | 0)) | 0; // 93e70d: lea esi, [ebx + 0x12e]
        R.push((R.esi >>> 0)); // 93e713: push esi
        R.push((R.edx >>> 0)); // 93e714: push edx
        R.push((R.eax >>> 0)); // 93e715: push eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 93e716: mov eax, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 93e719: push eax
        R.call(0x9368e0, { n: 4, thisEcx: false, calleeClean: false }); // 93e71a: call 0x9368e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 93e71f: add esp, 0x10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 93e722: test eax, eax
        if (R.zf) { pc = 0x93e733; continue; } // 93e724: je 0x93e733
        pc = 0x93e726; continue;
      case 0x93e726:
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 93e726: mov ecx, dword ptr [ebx + 4]
        R.push((R.eax >>> 0)); // 93e729: push eax
        R.push((R.ecx >>> 0)); // 93e72a: push ecx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93e72b: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e730: add esp, 8
        pc = 0x93e733; continue;
      case 0x93e733:
        R.eax = (R.m.u32(((R.ebx + 0x139) | 0) >>> 0)) | 0; // 93e733: mov eax, dword ptr [ebx + 0x139]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93e739: mov ecx, dword ptr [eax + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 93e73c: test ecx, ecx
        if (R.zf) { pc = 0x93e75d; continue; } // 93e73e: je 0x93e75d
        pc = 0x93e740; continue;
      case 0x93e740:
        R.edx = (R.m.u32(((R.ebx + 0xea) | 0) >>> 0)) | 0; // 93e740: mov edx, dword ptr [ebx + 0xea]
        R.ecx = (R.m.u32(((R.ebx + 0xe6) | 0) >>> 0)) | 0; // 93e746: mov ecx, dword ptr [ebx + 0xe6]
        R.m.w8(((R.esi) | 0) >>> 0, 0x0); // 93e74c: mov byte ptr [esi], 0
        R.push((R.edx >>> 0)); // 93e74f: push edx
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 93e750: mov edx, dword ptr [eax + 4]
        R.push((R.ecx >>> 0)); // 93e753: push ecx
        R.push((R.edx >>> 0)); // 93e754: push edx
        R.call(0x941ba0, { n: 3, thisEcx: false, calleeClean: false }); // 93e755: call 0x941ba0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 93e75a: add esp, 0xc
        pc = 0x93e75d; continue;
      case 0x93e75d:
        R.eax = (R.m.u32(((R.ebx + 0xe6) | 0) >>> 0)) | 0; // 93e75d: mov eax, dword ptr [ebx + 0xe6]
        R.ecx = (R.m.u32(((R.ebx + 0xea) | 0) >>> 0)) | 0; // 93e763: mov ecx, dword ptr [ebx + 0xea]
        R.m.w32(((R.ebx + 0x126) | 0) >>> 0, (R.eax >>> 0)); // 93e769: mov dword ptr [ebx + 0x126], eax
        R.m.w32(((R.ebx + 0x12a) | 0) >>> 0, (R.ecx >>> 0)); // 93e76f: mov dword ptr [ebx + 0x12a], ecx
        pc = 0x93e775; continue;
      case 0x93e775:
        R.esi = (R.pop()) | 0; // 93e775: pop esi
        R.ebp = (R.pop()) | 0; // 93e776: pop ebp
        R.ebx = (R.pop()) | 0; // 93e777: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x6c, 32)) | 0; // 93e778: add esp, 0x6c
        return R.ret(0); // 93e77b: ret 
      default: throw new Error(`f_93e5b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
