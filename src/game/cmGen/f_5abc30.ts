// 0x5abc30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48dd70=2, 5a9cf0=3tc, 5aa2d0=1tc, 5e8290=9, 68d1f0=1tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5abc30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5abc30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5abc30:
        R.eax = (0) | 0; // 5abc30: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5abc36: push -1
        R.push(0x95975e); // 5abc38: push 0x95975e
        R.push((R.eax >>> 0)); // 5abc3d: push eax
        /* fs */ // 5abc3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 5abc45: sub esp, 0x204
        R.push((R.esi >>> 0)); // 5abc4b: push esi
        R.push((R.edi >>> 0)); // 5abc4c: push edi
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5abc4d: mov edi, dword ptr [esp + 0x21c]
        R.esi = ((R.ecx >>> 0)) | 0; // 5abc54: mov esi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abc56: mov ax, word ptr [edi + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5abc5a: cmp ax, word ptr [esi + 0x1130]
        if (R.zf) { pc = 0x5abcdd; continue; } // 5abc61: je 0x5abcdd
        pc = 0x5abc63; continue;
      case 0x5abc63:
        R.ecx = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5abc63: mov ecx, dword ptr [esi + 0x112c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5abc69: test ecx, ecx
        if (R.zf) { pc = 0x5abc82; continue; } // 5abc6b: je 0x5abc82
        pc = 0x5abc6d; continue;
      case 0x5abc6d:
        R.sub(R.m.u16(((R.ecx + 0x1130) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5abc6d: cmp word ptr [ecx + 0x1130], ax
        if (R.zf) { pc = 0x5abcca; continue; } // 5abc74: je 0x5abcca
        pc = 0x5abc76; continue;
      case 0x5abc76:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5abc76: test ecx, ecx
        if (R.zf) { pc = 0x5abc82; continue; } // 5abc78: je 0x5abc82
        pc = 0x5abc7a; continue;
      case 0x5abc7a:
        R.push((R.eax >>> 0)); // 5abc7a: push eax
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5abc7b: call 0x5aa2d0
        pc = 0x5abcca; continue; // 5abc80: jmp 0x5abcca
      case 0x5abc82:
        R.push(0x1184); // 5abc82: push 0x1184
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5abc87: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5abc8c: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5abc8f: mov dword ptr [esp + 8], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abc93: test eax, eax
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0x0); // 5abc95: mov dword ptr [esp + 0x214], 0
        if (R.zf) { pc = 0x5abcb3; continue; } // 5abca0: je 0x5abcb3
        pc = 0x5abca2; continue;
      case 0x5abca2:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abca2: mov cx, word ptr [edi + 0x28]
        R.push(0x0); // 5abca6: push 0
        R.push((R.esi >>> 0)); // 5abca8: push esi
        R.push((R.ecx >>> 0)); // 5abca9: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5abcaa: mov ecx, eax
        R.call(0x5a9cf0, { n: 3, thisEcx: true, calleeClean: true }); // 5abcac: call 0x5a9cf0
        pc = 0x5abcb5; continue; // 5abcb1: jmp 0x5abcb5
      case 0x5abcb3:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5abcb3: xor eax, eax
        pc = 0x5abcb5; continue;
      case 0x5abcb5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abcb5: test eax, eax
        R.m.w32(((R.esp + 0x214) | 0) >>> 0, 0xffffffff); // 5abcb7: mov dword ptr [esp + 0x214], 0xffffffff
        R.m.w32(((R.esi + 0x112c) | 0) >>> 0, (R.eax >>> 0)); // 5abcc2: mov dword ptr [esi + 0x112c], eax
        if (R.zf) { pc = 0x5abd11; continue; } // 5abcc8: je 0x5abd11
        pc = 0x5abcca; continue;
      case 0x5abcca:
        R.esi = (R.m.u32(((R.esi + 0x112c) | 0) >>> 0)) | 0; // 5abcca: mov esi, dword ptr [esi + 0x112c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abcd0: mov ax, word ptr [edi + 0x28]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x1130) | 0) >>> 0), 16); // 5abcd4: cmp ax, word ptr [esi + 0x1130]
        if (!R.zf) { pc = 0x5abc63; continue; } // 5abcdb: jne 0x5abc63
        pc = 0x5abcdd; continue;
      case 0x5abcdd:
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5abcdd: mov edx, dword ptr [edi + 0x14]
        R.push((R.edi >>> 0)); // 5abce0: push edi
        R.push((R.edi >>> 0)); // 5abce1: push edi
        R.push((R.edx >>> 0)); // 5abce2: push edx
        R.call(0x48dd70, { n: 2, thisEcx: false, calleeClean: false }); // 5abce3: call 0x48dd70
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5abce8: movsx ecx, al
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5abceb: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5abced: add esp, 8
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abcf0: mov ax, word ptr [edi + 0x2a]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5abcf4: lea edx, [eax + eax*2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5abcf7: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x3f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5abcf9: mov al, byte ptr [edi + 0x3f]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5abcfc: add edx, eax
        R.edx = (R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0)) | 0; // 5abcfe: mov edx, dword ptr [esi + edx*4]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 5abd01: mov ecx, dword ptr [edx + ecx*4]
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5abd04: call 0x68d1f0
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5abd09: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5abd0b: sbb eax, eax
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5abd0d: neg eax
        pc = 0x5abd76; continue; // 5abd0f: jmp 0x5abd76
      case 0x5abd11:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 5abd11: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 5abd15: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 5abd1c: push eax
        R.push((R.ecx >>> 0)); // 5abd1d: push ecx
        R.push(0x0); // 5abd1e: push 0
        R.push(0x0); // 5abd20: push 0
        R.push(0x9cc208); // 5abd22: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5abd27: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5abd2c: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 5abd2f: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 5abd33: lea eax, [esp + 0x10c]
        R.push(0x5ef); // 5abd3a: push 0x5ef
        R.push((R.edx >>> 0)); // 5abd3f: push edx
        R.push((R.eax >>> 0)); // 5abd40: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5abd41: call 0x90d130
        R.push((R.eax >>> 0)); // 5abd46: push eax
        R.push(0x9870e8); // 5abd47: push 0x9870e8
        R.push(0xae24d0); // 5abd4c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5abd51: call 0x944c9f
        R.push(0x0); // 5abd56: push 0
        R.push(0xae24d0); // 5abd58: push 0xae24d0
        R.push(0x9870e0); // 5abd5d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5abd62: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5abd67: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5abd6a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5abd74: xor eax, eax
        pc = 0x5abd76; continue;
      case 0x5abd76:
        R.ecx = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5abd76: mov ecx, dword ptr [esp + 0x20c]
        R.edi = (R.pop()) | 0; // 5abd7d: pop edi
        R.esi = (R.pop()) | 0; // 5abd7e: pop esi
        /* fs */ // 5abd7f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5abd86: add esp, 0x210
        return R.ret(1); // 5abd8c: ret 4
      default: throw new Error(`f_5abc30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
