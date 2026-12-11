// 0x6cd660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6cd660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6cd660;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6cd660:
        R.push((R.ebx >>> 0)); // 6cd660: push ebx
        R.push((R.ebp >>> 0)); // 6cd661: push ebp
        R.push((R.esi >>> 0)); // 6cd662: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6cd663: mov esi, ecx
        R.push((R.edi >>> 0)); // 6cd665: push edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 6cd666: mov bl, 0xc
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6cd668: or dl, 0xff
        R.eax = (((R.esi + 0x4796) | 0)) | 0; // 6cd66b: lea eax, [esi + 0x4796]
        R.edi = (0x14) | 0; // 6cd671: mov edi, 0x14
        pc = 0x6cd676; continue;
      case 0x6cd676:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd676: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd679: test cl, cl
        if (R.cL) { pc = 0x6cd6de; continue; } // 6cd67b: jl 0x6cd6de
        pc = 0x6cd67d; continue;
      case 0x6cd67d:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6cd67d: cmp cl, 0xa
        if (!R.cLE) { pc = 0x6cd698; continue; } // 6cd680: jg 0x6cd698
        pc = 0x6cd682; continue;
      case 0x6cd682:
        R.ebp = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd682: movsx ebp, byte ptr [eax + 0x27]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd686: movsx ecx, cl
        R.ebp = (R.m.u32(((R.esi + R.ebp * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cd689: mov ebp, dword ptr [esi + ebp*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebp + R.ecx * 2) | 0) >>> 0), 0x1, 16); // 6cd690: cmp word ptr [ebp + ecx*2], 1
        if (R.zf) { pc = 0x6cd6de; continue; } // 6cd696: je 0x6cd6de
        pc = 0x6cd698; continue;
      case 0x6cd698:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd698: mov cl, byte ptr [eax + 0x103]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cd69e: cmp bl, cl
        if (R.cLE) { pc = 0x6cd6aa; continue; } // 6cd6a0: jle 0x6cd6aa
        pc = 0x6cd6a2; continue;
      case 0x6cd6a2:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cd6a2: mov bl, cl
        R.m.w32(((R.esi + 0xf58e) | 0) >>> 0, (R.eax >>> 0)); // 6cd6a4: mov dword ptr [esi + 0xf58e], eax
        pc = 0x6cd6aa; continue;
      case 0x6cd6aa:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd6aa: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd6ad: test cl, cl
        if (R.cL) { pc = 0x6cd6de; continue; } // 6cd6af: jl 0x6cd6de
        pc = 0x6cd6b1; continue;
      case 0x6cd6b1:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6cd6b1: cmp cl, 0xa
        if (!R.cLE) { pc = 0x6cd6cc; continue; } // 6cd6b4: jg 0x6cd6cc
        pc = 0x6cd6b6; continue;
      case 0x6cd6b6:
        R.ebp = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd6b6: movsx ebp, byte ptr [eax + 0x27]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd6ba: movsx ecx, cl
        R.ebp = (R.m.u32(((R.esi + R.ebp * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cd6bd: mov ebp, dword ptr [esi + ebp*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebp + R.ecx * 2) | 0) >>> 0), 0x1, 16); // 6cd6c4: cmp word ptr [ebp + ecx*2], 1
        if (R.zf) { pc = 0x6cd6de; continue; } // 6cd6ca: je 0x6cd6de
        pc = 0x6cd6cc; continue;
      case 0x6cd6cc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd6cc: mov cl, byte ptr [eax + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cd6d2: cmp dl, cl
        if (!R.cL) { pc = 0x6cd6de; continue; } // 6cd6d4: jge 0x6cd6de
        pc = 0x6cd6d6; continue;
      case 0x6cd6d6:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cd6d6: mov dl, cl
        R.m.w32(((R.esi + 0xf596) | 0) >>> 0, (R.eax >>> 0)); // 6cd6d8: mov dword ptr [esi + 0xf596], eax
        pc = 0x6cd6de; continue;
      case 0x6cd6de:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6cd6de: add eax, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6cd6e3: dec edi
        if (!R.zf) { pc = 0x6cd676; continue; } // 6cd6e4: jne 0x6cd676
        pc = 0x6cd6e6; continue;
      case 0x6cd6e6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 6cd6e6: or bl, 0xff
        R.edx = ((R.edx & 0xffffff00) | (((0xc) & 0xff) << 0)) | 0; // 6cd6e9: mov dl, 0xc
        R.eax = (((R.esi + 0x6a6e) | 0)) | 0; // 6cd6eb: lea eax, [esi + 0x6a6e]
        R.edi = (0x14) | 0; // 6cd6f1: mov edi, 0x14
        pc = 0x6cd6f6; continue;
      case 0x6cd6f6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd6f6: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd6f9: test cl, cl
        if (R.cL) { pc = 0x6cd75e; continue; } // 6cd6fb: jl 0x6cd75e
        pc = 0x6cd6fd; continue;
      case 0x6cd6fd:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6cd6fd: cmp cl, 0xa
        if (!R.cLE) { pc = 0x6cd718; continue; } // 6cd700: jg 0x6cd718
        pc = 0x6cd702; continue;
      case 0x6cd702:
        R.ebp = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd702: movsx ebp, byte ptr [eax + 0x27]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd706: movsx ecx, cl
        R.ebp = (R.m.u32(((R.esi + R.ebp * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cd709: mov ebp, dword ptr [esi + ebp*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebp + R.ecx * 2) | 0) >>> 0), 0x1, 16); // 6cd710: cmp word ptr [ebp + ecx*2], 1
        if (R.zf) { pc = 0x6cd75e; continue; } // 6cd716: je 0x6cd75e
        pc = 0x6cd718; continue;
      case 0x6cd718:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd718: mov cl, byte ptr [eax + 0x103]
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cd71e: cmp bl, cl
        if (!R.cL) { pc = 0x6cd72a; continue; } // 6cd720: jge 0x6cd72a
        pc = 0x6cd722; continue;
      case 0x6cd722:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cd722: mov bl, cl
        R.m.w32(((R.esi + 0xf592) | 0) >>> 0, (R.eax >>> 0)); // 6cd724: mov dword ptr [esi + 0xf592], eax
        pc = 0x6cd72a; continue;
      case 0x6cd72a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd72a: mov cl, byte ptr [eax + 0x19]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6cd72d: test cl, cl
        if (R.cL) { pc = 0x6cd75e; continue; } // 6cd72f: jl 0x6cd75e
        pc = 0x6cd731; continue;
      case 0x6cd731:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 6cd731: cmp cl, 0xa
        if (!R.cLE) { pc = 0x6cd74c; continue; } // 6cd734: jg 0x6cd74c
        pc = 0x6cd736; continue;
      case 0x6cd736:
        R.ebp = (((R.m.u8(((R.eax + 0x27) | 0) >>> 0)) << 24 >> 24)) | 0; // 6cd736: movsx ebp, byte ptr [eax + 0x27]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6cd73a: movsx ecx, cl
        R.ebp = (R.m.u32(((R.esi + R.ebp * 4 + 0x8ebc) | 0) >>> 0)) | 0; // 6cd73d: mov ebp, dword ptr [esi + ebp*4 + 0x8ebc]
        R.sub(R.m.u16(((R.ebp + R.ecx * 2) | 0) >>> 0), 0x1, 16); // 6cd744: cmp word ptr [ebp + ecx*2], 1
        if (R.zf) { pc = 0x6cd75e; continue; } // 6cd74a: je 0x6cd75e
        pc = 0x6cd74c; continue;
      case 0x6cd74c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6cd74c: mov cl, byte ptr [eax + 0x103]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6cd752: cmp dl, cl
        if (R.cLE) { pc = 0x6cd75e; continue; } // 6cd754: jle 0x6cd75e
        pc = 0x6cd756; continue;
      case 0x6cd756:
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 6cd756: mov dl, cl
        R.m.w32(((R.esi + 0xf59a) | 0) >>> 0, (R.eax >>> 0)); // 6cd758: mov dword ptr [esi + 0xf59a], eax
        pc = 0x6cd75e; continue;
      case 0x6cd75e:
        R.eax = (R.add((R.eax >>> 0), 0x1be, 32)) | 0; // 6cd75e: add eax, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6cd763: dec edi
        if (!R.zf) { pc = 0x6cd6f6; continue; } // 6cd764: jne 0x6cd6f6
        pc = 0x6cd766; continue;
      case 0x6cd766:
        R.edi = (R.pop()) | 0; // 6cd766: pop edi
        R.esi = (R.pop()) | 0; // 6cd767: pop esi
        R.ebp = (R.pop()) | 0; // 6cd768: pop ebp
        R.ebx = (R.pop()) | 0; // 6cd769: pop ebx
        return R.ret(0); // 6cd76a: ret 
      default: throw new Error(`f_6cd660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
