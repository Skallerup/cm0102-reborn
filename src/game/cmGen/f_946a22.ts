// 0x946a22 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 946aae=0, 94af9e=0, 94c552=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_946a22(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x946a22;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x946a22:
        R.push((R.esi >>> 0)); // 946a22: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 946a23: mov esi, dword ptr [esp + 8]
        R.push((R.edi >>> 0)); // 946a27: push edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 946a28: mov eax, dword ptr [esi + 0xc]
        R.logic(((R.eax >>> 0) & 0xff) & 0x83, 8); // 946a2b: test al, 0x83
        if (R.zf) { pc = 0x946a9e; continue; } // 946a2d: je 0x946a9e
        pc = 0x946a2f; continue;
      case 0x946a2f:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 946a2f: mov edi, dword ptr [esp + 0x14]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 946a33: test edi, edi
        if (R.zf) { pc = 0x946a41; continue; } // 946a35: je 0x946a41
        pc = 0x946a37; continue;
      case 0x946a37:
        R.sub((R.edi >>> 0), 0x1, 32); // 946a37: cmp edi, 1
        if (R.zf) { pc = 0x946a41; continue; } // 946a3a: je 0x946a41
        pc = 0x946a3c; continue;
      case 0x946a3c:
        R.sub((R.edi >>> 0), 0x2, 32); // 946a3c: cmp edi, 2
        if (!R.zf) { pc = 0x946a9e; continue; } // 946a3f: jne 0x946a9e
        pc = 0x946a41; continue;
      case 0x946a41:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xef, 8)) & 0xff) << 0)) | 0; // 946a41: and al, 0xef
        R.sub((R.edi >>> 0), 0x1, 32); // 946a43: cmp edi, 1
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 946a46: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x946a58; continue; } // 946a49: jne 0x946a58
        pc = 0x946a4b; continue;
      case 0x946a4b:
        R.push((R.esi >>> 0)); // 946a4b: push esi
        R.call(0x946aae, { n: 0, thisEcx: false, calleeClean: false }); // 946a4c: call 0x946aae
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, R.add(R.m.u32(((R.esp + 0x14) | 0) >>> 0), (R.eax >>> 0), 32)); // 946a51: add dword ptr [esp + 0x14], eax
        R.ecx = (R.pop()) | 0; // 946a55: pop ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 946a56: xor edi, edi
        pc = 0x946a58; continue;
      case 0x946a58:
        R.push((R.esi >>> 0)); // 946a58: push esi
        R.call(0x94af9e, { n: 0, thisEcx: false, calleeClean: false }); // 946a59: call 0x94af9e
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 946a5e: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.pop()) | 0; // 946a61: pop ecx
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 946a62: test al, 0x80
        if (R.zf) { pc = 0x946a6d; continue; } // 946a64: je 0x946a6d
        pc = 0x946a66; continue;
      case 0x946a66:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfc, 8)) & 0xff) << 0)) | 0; // 946a66: and al, 0xfc
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 946a68: mov dword ptr [esi + 0xc], eax
        pc = 0x946a81; continue; // 946a6b: jmp 0x946a81
      case 0x946a6d:
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 946a6d: test al, 1
        if (R.zf) { pc = 0x946a81; continue; } // 946a6f: je 0x946a81
        pc = 0x946a71; continue;
      case 0x946a71:
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 946a71: test al, 8
        if (R.zf) { pc = 0x946a81; continue; } // 946a73: je 0x946a81
        pc = 0x946a75; continue;
      case 0x946a75:
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 946a75: test ah, 4
        if (!R.zf) { pc = 0x946a81; continue; } // 946a78: jne 0x946a81
        pc = 0x946a7a; continue;
      case 0x946a7a:
        R.m.w32(((R.esi + 0x18) | 0) >>> 0, 0x200); // 946a7a: mov dword ptr [esi + 0x18], 0x200
        pc = 0x946a81; continue;
      case 0x946a81:
        R.push((R.edi >>> 0)); // 946a81: push edi
        R.push(R.m.u32(((R.esp + 0x14) | 0) >>> 0)); // 946a82: push dword ptr [esp + 0x14]
        R.push(R.m.u32(((R.esi + 0x10) | 0) >>> 0)); // 946a86: push dword ptr [esi + 0x10]
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 946a89: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 946a8e: add esp, 0xc
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 946a91: xor ecx, ecx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 946a93: cmp eax, -1
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 946a96: setne cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 946a99: dec ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 946a9a: mov eax, ecx
        pc = 0x946aab; continue; // 946a9c: jmp 0x946aab
      case 0x946a9e:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x16); // 946a9e: mov dword ptr [0xde2f8c], 0x16
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 946aa8: or eax, 0xffffffff
        pc = 0x946aab; continue;
      case 0x946aab:
        R.edi = (R.pop()) | 0; // 946aab: pop edi
        R.esi = (R.pop()) | 0; // 946aac: pop esi
        return R.ret(0); // 946aad: ret 
      default: throw new Error(`f_946a22: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
