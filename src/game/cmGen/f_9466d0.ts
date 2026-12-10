// 0x9466d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9466d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9466d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9466d0:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9466d0: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 9466d4: push edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9466d5: test ecx, ecx
        if (R.zf) { pc = 0x946753; continue; } // 9466d7: je 0x946753
        pc = 0x9466d9; continue;
      case 0x9466d9:
        R.push((R.esi >>> 0)); // 9466d9: push esi
        R.push((R.ebx >>> 0)); // 9466da: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 9466db: mov ebx, ecx
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9466dd: mov esi, dword ptr [esp + 0x14]
        R.logic((R.esi >>> 0) & 0x3, 32); // 9466e1: test esi, 3
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9466e7: mov edi, dword ptr [esp + 0x10]
        if (!R.zf) { pc = 0x9466f4; continue; } // 9466eb: jne 0x9466f4
        pc = 0x9466ed; continue;
      case 0x9466ed:
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 9466ed: shr ecx, 2
        if (!R.zf) { pc = 0x946761; continue; } // 9466f0: jne 0x946761
        pc = 0x9466f2; continue;
      case 0x9466f2:
        pc = 0x946715; continue; // 9466f2: jmp 0x946715
      case 0x9466f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9466f4: mov al, byte ptr [esi]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 9466f6: inc esi
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9466f7: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 9466f9: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9466fa: dec ecx
        if (R.zf) { pc = 0x946722; continue; } // 9466fb: je 0x946722
        pc = 0x9466fd; continue;
      case 0x9466fd:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9466fd: test al, al
        if (R.zf) { pc = 0x94672a; continue; } // 9466ff: je 0x94672a
        pc = 0x946701; continue;
      case 0x946701:
        R.logic((R.esi >>> 0) & 0x3, 32); // 946701: test esi, 3
        if (!R.zf) { pc = 0x9466f4; continue; } // 946707: jne 0x9466f4
        pc = 0x946709; continue;
      case 0x946709:
        R.ebx = ((R.ecx >>> 0)) | 0; // 946709: mov ebx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 94670b: shr ecx, 2
        if (!R.zf) { pc = 0x946761; continue; } // 94670e: jne 0x946761
        pc = 0x946710; continue;
      case 0x946710:
        R.ebx = (R.logic((R.ebx >>> 0) & 0x3, 32)) | 0; // 946710: and ebx, 3
        if (R.zf) { pc = 0x946722; continue; } // 946713: je 0x946722
        pc = 0x946715; continue;
      case 0x946715:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 946715: mov al, byte ptr [esi]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 946717: inc esi
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 946718: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94671a: inc edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 94671b: test al, al
        if (R.zf) { pc = 0x94674e; continue; } // 94671d: je 0x94674e
        pc = 0x94671f; continue;
      case 0x94671f:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 94671f: dec ebx
        if (!R.zf) { pc = 0x946715; continue; } // 946720: jne 0x946715
        pc = 0x946722; continue;
      case 0x946722:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 946722: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.pop()) | 0; // 946726: pop ebx
        R.esi = (R.pop()) | 0; // 946727: pop esi
        R.edi = (R.pop()) | 0; // 946728: pop edi
        return R.ret(0); // 946729: ret 
      case 0x94672a:
        R.logic((R.edi >>> 0) & 0x3, 32); // 94672a: test edi, 3
        if (R.zf) { pc = 0x946744; continue; } // 946730: je 0x946744
        pc = 0x946732; continue;
      case 0x946732:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 946732: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 946734: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 946735: dec ecx
        if (R.zf) { pc = 0x9467c6; continue; } // 946736: je 0x9467c6
        pc = 0x94673c; continue;
      case 0x94673c:
        R.logic((R.edi >>> 0) & 0x3, 32); // 94673c: test edi, 3
        if (!R.zf) { pc = 0x946732; continue; } // 946742: jne 0x946732
        pc = 0x946744; continue;
      case 0x946744:
        R.ebx = ((R.ecx >>> 0)) | 0; // 946744: mov ebx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 946746: shr ecx, 2
        if (!R.zf) { pc = 0x9467b7; continue; } // 946749: jne 0x9467b7
        pc = 0x94674b; continue;
      case 0x94674b:
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94674b: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94674d: inc edi
        pc = 0x94674e; continue;
      case 0x94674e:
        R.ebx = (R.incdec((R.ebx >>> 0), -1, 32)) | 0; // 94674e: dec ebx
        if (!R.zf) { pc = 0x94674b; continue; } // 94674f: jne 0x94674b
        pc = 0x946751; continue;
      case 0x946751:
        R.ebx = (R.pop()) | 0; // 946751: pop ebx
        R.esi = (R.pop()) | 0; // 946752: pop esi
        pc = 0x946753; continue;
      case 0x946753:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 946753: mov eax, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 946757: pop edi
        return R.ret(0); // 946758: ret 
      case 0x946759:
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 946759: mov dword ptr [edi], edx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 94675b: add edi, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 94675e: dec ecx
        if (R.zf) { pc = 0x946710; continue; } // 94675f: je 0x946710
        pc = 0x946761; continue;
      case 0x946761:
        R.edx = (0x7efefeff) | 0; // 946761: mov edx, 0x7efefeff
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 946766: mov eax, dword ptr [esi]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 946768: add edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ 0xffffffff, 32)) | 0; // 94676a: xor eax, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94676d: xor eax, edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94676f: mov edx, dword ptr [esi]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 946771: add esi, 4
        R.logic((R.eax >>> 0) & 0x81010100, 32); // 946774: test eax, 0x81010100
        if (R.zf) { pc = 0x946759; continue; } // 946779: je 0x946759
        pc = 0x94677b; continue;
      case 0x94677b:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 94677b: test dl, dl
        if (R.zf) { pc = 0x9467ab; continue; } // 94677d: je 0x9467ab
        pc = 0x94677f; continue;
      case 0x94677f:
        R.logic(((R.edx >>> 8) & 0xff) & ((R.edx >>> 8) & 0xff), 8); // 94677f: test dh, dh
        if (R.zf) { pc = 0x9467a1; continue; } // 946781: je 0x9467a1
        pc = 0x946783; continue;
      case 0x946783:
        R.logic((R.edx >>> 0) & 0xff0000, 32); // 946783: test edx, 0xff0000
        if (R.zf) { pc = 0x946797; continue; } // 946789: je 0x946797
        pc = 0x94678b; continue;
      case 0x94678b:
        R.logic((R.edx >>> 0) & 0xff000000, 32); // 94678b: test edx, 0xff000000
        if (!R.zf) { pc = 0x946759; continue; } // 946791: jne 0x946759
        pc = 0x946793; continue;
      case 0x946793:
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 946793: mov dword ptr [edi], edx
        pc = 0x9467af; continue; // 946795: jmp 0x9467af
      case 0x946797:
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 946797: and edx, 0xffff
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 94679d: mov dword ptr [edi], edx
        pc = 0x9467af; continue; // 94679f: jmp 0x9467af
      case 0x9467a1:
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 9467a1: and edx, 0xff
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 9467a7: mov dword ptr [edi], edx
        pc = 0x9467af; continue; // 9467a9: jmp 0x9467af
      case 0x9467ab:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9467ab: xor edx, edx
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 9467ad: mov dword ptr [edi], edx
        pc = 0x9467af; continue;
      case 0x9467af:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 9467af: add edi, 4
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9467b2: xor eax, eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9467b4: dec ecx
        if (R.zf) { pc = 0x9467c1; continue; } // 9467b5: je 0x9467c1
        pc = 0x9467b7; continue;
      case 0x9467b7:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9467b7: xor eax, eax
        pc = 0x9467b9; continue;
      case 0x9467b9:
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 9467b9: mov dword ptr [edi], eax
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 9467bb: add edi, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 9467be: dec ecx
        if (!R.zf) { pc = 0x9467b9; continue; } // 9467bf: jne 0x9467b9
        pc = 0x9467c1; continue;
      case 0x9467c1:
        R.ebx = (R.logic((R.ebx >>> 0) & 0x3, 32)) | 0; // 9467c1: and ebx, 3
        if (!R.zf) { pc = 0x94674b; continue; } // 9467c4: jne 0x94674b
        pc = 0x9467c6; continue;
      case 0x9467c6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9467c6: mov eax, dword ptr [esp + 0x10]
        R.ebx = (R.pop()) | 0; // 9467ca: pop ebx
        R.esi = (R.pop()) | 0; // 9467cb: pop esi
        R.edi = (R.pop()) | 0; // 9467cc: pop edi
        return R.ret(0); // 9467cd: ret 
      default: throw new Error(`f_9466d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
