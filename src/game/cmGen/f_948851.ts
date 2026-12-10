// 0x948851 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9466d0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_948851(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x948851;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x948851:
        R.push((R.ebp >>> 0)); // 948851: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 948852: mov ebp, esp
        R.sub(R.m.u32(((0xde441c) | 0) >>> 0), 0x0, 32); // 948854: cmp dword ptr [0xde441c], 0
        R.push((R.edi >>> 0)); // 94885b: push edi
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94885c: mov edi, dword ptr [ebp + 8]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 94885f: mov dword ptr [ebp + 8], edi
        if (!R.zf) { pc = 0x948875; continue; } // 948862: jne 0x948875
        pc = 0x948864; continue;
      case 0x948864:
        R.push(R.m.u32(((R.ebp + 0x10) | 0) >>> 0)); // 948864: push dword ptr [ebp + 0x10]
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 948867: push dword ptr [ebp + 0xc]
        R.push((R.edi >>> 0)); // 94886a: push edi
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 94886b: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 948870: add esp, 0xc
        pc = 0x9488d8; continue; // 948873: jmp 0x9488d8
      case 0x948875:
        R.edx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 948875: mov edx, dword ptr [ebp + 0x10]
        R.push((R.esi >>> 0)); // 948878: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 948879: test edx, edx
        if (R.zf) { pc = 0x9488ba; continue; } // 94887b: je 0x9488ba
        pc = 0x94887d; continue;
      case 0x94887d:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94887d: mov ecx, dword ptr [ebp + 0xc]
        pc = 0x948880; continue;
      case 0x948880:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 948880: mov al, byte ptr [ecx]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 948882: dec edx
        R.esi = (((R.eax >>> 0) & 0xff)) | 0; // 948883: movzx esi, al
        R.logic(R.m.u8(((R.esi + 0xde4521) | 0) >>> 0) & 0x4, 8); // 948886: test byte ptr [esi + 0xde4521], 4
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94888d: mov byte ptr [edi], al
        if (R.zf) { pc = 0x9488a4; continue; } // 94888f: je 0x9488a4
        pc = 0x948891; continue;
      case 0x948891:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 948891: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 948892: inc ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 948893: test edx, edx
        if (R.zf) { pc = 0x9488b0; continue; } // 948895: je 0x9488b0
        pc = 0x948897; continue;
      case 0x948897:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 948897: mov al, byte ptr [ecx]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 948899: dec edx
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 94889a: mov byte ptr [edi], al
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 94889c: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 94889d: inc ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 94889e: test al, al
        if (R.zf) { pc = 0x9488b6; continue; } // 9488a0: je 0x9488b6
        pc = 0x9488a2; continue;
      case 0x9488a2:
        pc = 0x9488aa; continue; // 9488a2: jmp 0x9488aa
      case 0x9488a4:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 9488a4: inc edi
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 9488a5: inc ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9488a6: test al, al
        if (R.zf) { pc = 0x9488ba; continue; } // 9488a8: je 0x9488ba
        pc = 0x9488aa; continue;
      case 0x9488aa:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 9488aa: test edx, edx
        if (!R.zf) { pc = 0x948880; continue; } // 9488ac: jne 0x948880
        pc = 0x9488ae; continue;
      case 0x9488ae:
        pc = 0x9488ba; continue; // 9488ae: jmp 0x9488ba
      case 0x9488b0:
        R.m.w8(((R.edi + -0x1) | 0) >>> 0, R.logic(R.m.u8(((R.edi + -0x1) | 0) >>> 0) & 0x0, 8)); // 9488b0: and byte ptr [edi - 1], 0
        pc = 0x9488ba; continue; // 9488b4: jmp 0x9488ba
      case 0x9488b6:
        R.m.w8(((R.edi + -0x2) | 0) >>> 0, R.logic(R.m.u8(((R.edi + -0x2) | 0) >>> 0) & 0x0, 8)); // 9488b6: and byte ptr [edi - 2], 0
        pc = 0x9488ba; continue;
      case 0x9488ba:
        R.eax = ((R.edx >>> 0)) | 0; // 9488ba: mov eax, edx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 9488bc: dec edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9488bd: test eax, eax
        R.esi = (R.pop()) | 0; // 9488bf: pop esi
        if (R.zf) { pc = 0x9488d5; continue; } // 9488c0: je 0x9488d5
        pc = 0x9488c2; continue;
      case 0x9488c2:
        R.ecx = (((R.edx + 0x1) | 0)) | 0; // 9488c2: lea ecx, [edx + 1]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9488c5: xor eax, eax
        R.edx = ((R.ecx >>> 0)) | 0; // 9488c7: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 9488c9: shr ecx, 2
        R.str('rep stosd'); // 9488cc: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.edx >>> 0)) | 0; // 9488ce: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 9488d0: and ecx, 3
        R.str('rep stosb'); // 9488d3: rep stosb byte ptr es:[edi], al
        pc = 0x9488d5; continue;
      case 0x9488d5:
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 9488d5: mov eax, dword ptr [ebp + 8]
        pc = 0x9488d8; continue;
      case 0x9488d8:
        R.edi = (R.pop()) | 0; // 9488d8: pop edi
        R.ebp = (R.pop()) | 0; // 9488d9: pop ebp
        return R.ret(0); // 9488da: ret 
      default: throw new Error(`f_948851: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
