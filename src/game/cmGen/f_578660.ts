// 0x578660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4850=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_578660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x578660;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x578660:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 578660: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 578664: mov ecx, dword ptr [ecx + 8]
        R.push((R.ebx >>> 0)); // 578667: push ebx
        R.push((R.esi >>> 0)); // 578668: push esi
        R.push((R.eax >>> 0)); // 578669: push eax
        R.call(0x4a4850, { n: 1, thisEcx: true, calleeClean: true }); // 57866a: call 0x4a4850
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57866f: mov cl, byte ptr [esp + 0x10]
        R.esi = ((R.eax >>> 0)) | 0; // 578673: mov esi, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 578675: cmp cl, 0xff
        if (!R.zf) { pc = 0x5786b4; continue; } // 578678: jne 0x5786b4
        pc = 0x57867a; continue;
      case 0x57867a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57867a: mov bl, byte ptr [esp + 0x18]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 57867e: cmp bl, 4
        if (R.cf) { pc = 0x57868a; continue; } // 578681: jb 0x57868a
        pc = 0x578683; continue;
      case 0x578683:
        R.sub(((R.ebx >>> 0) & 0xff), 0x7, 8); // 578683: cmp bl, 7
        if (!R.cBE) { pc = 0x57868a; continue; } // 578686: ja 0x57868a
        pc = 0x578688; continue;
      case 0x578688:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 578688: mov bl, 4
        pc = 0x57868a; continue;
      case 0x57868a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57868a: mov cl, byte ptr [esp + 0x1c]
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 57868e: cmp cl, 4
        if (R.cf) { pc = 0x578762; continue; } // 578691: jb 0x578762
        pc = 0x578697; continue;
      case 0x578697:
        R.sub(((R.ecx >>> 0) & 0xff), 0x7, 8); // 578697: cmp cl, 7
        if (!R.cBE) { pc = 0x578762; continue; } // 57869a: ja 0x578762
        pc = 0x5786a0; continue;
      case 0x5786a0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5786a0: mov dl, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 5786a4: mov cl, 7
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5786a6: mov byte ptr [esi + 0x73], dl
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5786a9: mov byte ptr [esi + 0x74], bl
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5786ac: mov byte ptr [esi + 0x75], cl
        R.esi = (R.pop()) | 0; // 5786af: pop esi
        R.ebx = (R.pop()) | 0; // 5786b0: pop ebx
        return R.ret(5); // 5786b1: ret 0x14
      case 0x5786b4:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5786b4: test cl, cl
        if (!R.zf) { pc = 0x57875a; continue; } // 5786b6: jne 0x57875a
        pc = 0x5786bc; continue;
      case 0x5786bc:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5786bc: mov ecx, dword ptr [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5786c0: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5786c6: dec ecx
        if (R.zf) { pc = 0x5786d7; continue; } // 5786c7: je 0x5786d7
        pc = 0x5786c9; continue;
      case 0x5786c9:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5786c9: dec ecx
        if (R.zf) { pc = 0x5786d3; continue; } // 5786ca: je 0x5786d3
        pc = 0x5786cc; continue;
      case 0x5786cc:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5786cc: dec ecx
        if (!R.zf) { pc = 0x5786db; continue; } // 5786cd: jne 0x5786db
        pc = 0x5786cf; continue;
      case 0x5786cf:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 5786cf: mov bl, 6
        pc = 0x5786df; continue; // 5786d1: jmp 0x5786df
      case 0x5786d3:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5786d3: mov bl, 5
        pc = 0x5786df; continue; // 5786d5: jmp 0x5786df
      case 0x5786d7:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5786d7: mov bl, 4
        pc = 0x5786df; continue; // 5786d9: jmp 0x5786df
      case 0x5786db:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5786db: mov bl, byte ptr [esp + 0x18]
        pc = 0x5786df; continue;
      case 0x5786df:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5786df: mov ecx, dword ptr [esp + 0x1c]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 5786e3: and ecx, 0xff
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5786e9: dec ecx
        if (R.zf) { pc = 0x5786fa; continue; } // 5786ea: je 0x5786fa
        pc = 0x5786ec; continue;
      case 0x5786ec:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5786ec: dec ecx
        if (R.zf) { pc = 0x5786f6; continue; } // 5786ed: je 0x5786f6
        pc = 0x5786ef; continue;
      case 0x5786ef:
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5786ef: dec ecx
        if (!R.zf) { pc = 0x5786fe; continue; } // 5786f0: jne 0x5786fe
        pc = 0x5786f2; continue;
      case 0x5786f2:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 5786f2: mov cl, 6
        pc = 0x578702; continue; // 5786f4: jmp 0x578702
      case 0x5786f6:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 5786f6: mov cl, 5
        pc = 0x578702; continue; // 5786f8: jmp 0x578702
      case 0x5786fa:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5786fa: mov cl, 4
        pc = 0x578702; continue; // 5786fc: jmp 0x578702
      case 0x5786fe:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5786fe: mov cl, byte ptr [esp + 0x1c]
        pc = 0x578702; continue;
      case 0x578702:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 578702: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 578706: and edx, 0xff
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 57870c: dec edx
        if (R.zf) { pc = 0x578743; continue; } // 57870d: je 0x578743
        pc = 0x57870f; continue;
      case 0x57870f:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 57870f: dec edx
        if (R.zf) { pc = 0x57872c; continue; } // 578710: je 0x57872c
        pc = 0x578712; continue;
      case 0x578712:
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 578712: dec edx
        if (!R.zf) { pc = 0x578762; continue; } // 578713: jne 0x578762
        pc = 0x578715; continue;
      case 0x578715:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x6); // 578715: mov byte ptr [esp + 0x14], 6
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57871a: mov byte ptr [esi + 0x74], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57871d: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 578721: mov byte ptr [esi + 0x75], cl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 578724: mov byte ptr [esi + 0x73], dl
        R.esi = (R.pop()) | 0; // 578727: pop esi
        R.ebx = (R.pop()) | 0; // 578728: pop ebx
        return R.ret(5); // 578729: ret 0x14
      case 0x57872c:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x5); // 57872c: mov byte ptr [esp + 0x14], 5
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 578731: mov byte ptr [esi + 0x74], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 578734: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 578738: mov byte ptr [esi + 0x75], cl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 57873b: mov byte ptr [esi + 0x73], dl
        R.esi = (R.pop()) | 0; // 57873e: pop esi
        R.ebx = (R.pop()) | 0; // 57873f: pop ebx
        return R.ret(5); // 578740: ret 0x14
      case 0x578743:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x4); // 578743: mov byte ptr [esp + 0x14], 4
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 578748: mov byte ptr [esi + 0x74], bl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57874b: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57874f: mov byte ptr [esi + 0x75], cl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 578752: mov byte ptr [esi + 0x73], dl
        R.esi = (R.pop()) | 0; // 578755: pop esi
        R.ebx = (R.pop()) | 0; // 578756: pop ebx
        return R.ret(5); // 578757: ret 0x14
      case 0x57875a:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57875a: mov bl, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57875e: mov cl, byte ptr [esp + 0x1c]
        pc = 0x578762; continue;
      case 0x578762:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 578762: mov dl, byte ptr [esp + 0x14]
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 578766: mov byte ptr [esi + 0x74], bl
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 578769: mov byte ptr [esi + 0x73], dl
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 57876c: mov byte ptr [esi + 0x75], cl
        R.esi = (R.pop()) | 0; // 57876f: pop esi
        R.ebx = (R.pop()) | 0; // 578770: pop ebx
        return R.ret(5); // 578771: ret 0x14
      default: throw new Error(`f_578660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
