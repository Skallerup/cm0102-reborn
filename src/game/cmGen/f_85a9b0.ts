// 0x85a9b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 7875e0=1c, 85aae0=3c, 85b020=3c, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85a9b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85a9b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x85a9b0:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 85a9b0: sub esp, 0x10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 85a9b3: mov al, byte ptr [esp + 0x14]
        R.push((R.ebx >>> 0)); // 85a9b7: push ebx
        R.push((R.ebp >>> 0)); // 85a9b8: push ebp
        R.push((R.esi >>> 0)); // 85a9b9: push esi
        R.push((R.edi >>> 0)); // 85a9ba: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 85a9bb: xor edi, edi
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 85a9bd: cmp al, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 85a9bf: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 85a9c3: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x85a9fc; continue; } // 85a9c7: jne 0x85a9fc
        pc = 0x85a9c9; continue;
      case 0x85a9c9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 85a9c9: mov ax, word ptr [0xae2c92]
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 85a9cf: mov word ptr [ecx], ax
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85a9d2: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 85a9d8: mov eax, dword ptr [0xae23bc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 85a9dd: xor ecx, ecx
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 85a9df: cmp edx, edi
        if (R.cLE) { pc = 0x85a9fc; continue; } // 85a9e1: jle 0x85a9fc
        pc = 0x85a9e3; continue;
      case 0x85a9e3:
        R.eax = (R.add((R.eax >>> 0), 0x6d, 32)) | 0; // 85a9e3: add eax, 0x6d
        pc = 0x85a9e6; continue;
      case 0x85a9e6:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 85a9e6: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x85a9ee; continue; } // 85a9e9: je 0x85a9ee
        pc = 0x85a9eb; continue;
      case 0x85a9eb:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 85a9eb: mov byte ptr [eax], 0
        pc = 0x85a9ee; continue;
      case 0x85a9ee:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 85a9ee: mov edx, dword ptr [0xae2364]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 85a9f4: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x6e, 32)) | 0; // 85a9f5: add eax, 0x6e
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 85a9f8: cmp ecx, edx
        if (R.cL) { pc = 0x85a9e6; continue; } // 85a9fa: jl 0x85a9e6
        pc = 0x85a9fc; continue;
      case 0x85a9fc:
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85a9fc: mov ebx, dword ptr [esp + 0x24]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 85aa00: xor eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 85aa02: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x3); // 85aa06: mov dword ptr [esp + 0x18], 3
        pc = 0x85aa0e; continue;
      case 0x85aa0e:
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 85aa0e: sub eax, edi
        if (R.zf) { pc = 0x85aa28; continue; } // 85aa10: je 0x85aa28
        pc = 0x85aa12; continue;
      case 0x85aa12:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 85aa12: dec eax
        if (R.zf) { pc = 0x85aa20; continue; } // 85aa13: je 0x85aa20
        pc = 0x85aa15; continue;
      case 0x85aa15:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 85aa15: dec eax
        if (!R.zf) { pc = 0x85aa2e; continue; } // 85aa16: jne 0x85aa2e
        pc = 0x85aa18; continue;
      case 0x85aa18:
        R.ebx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 85aa18: mov ebx, dword ptr [0x9cf6f8]
        pc = 0x85aa2e; continue; // 85aa1e: jmp 0x85aa2e
      case 0x85aa20:
        R.ebx = (R.m.u32(((0x9cf6f0) | 0) >>> 0)) | 0; // 85aa20: mov ebx, dword ptr [0x9cf6f0]
        pc = 0x85aa2e; continue; // 85aa26: jmp 0x85aa2e
      case 0x85aa28:
        R.ebx = (R.m.u32(((0x9cf6e8) | 0) >>> 0)) | 0; // 85aa28: mov ebx, dword ptr [0x9cf6e8]
        pc = 0x85aa2e; continue;
      case 0x85aa2e:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 85aa2e: mov ecx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.ecx + R.ebx * 4) | 0) >>> 0)) | 0; // 85aa34: mov ecx, dword ptr [ecx + ebx*4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 85aa37: cmp ecx, edi
        if (R.zf) { pc = 0x85aab5; continue; } // 85aa39: je 0x85aab5
        pc = 0x85aa3b; continue;
      case 0x85aa3b:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85aa3b: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 85aa3f: mov edx, dword ptr [ecx]
        R.push((R.eax >>> 0)); // 85aa41: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85aa42: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85aa46: push eax
        R.callInd(R.m.u32(((R.edx + 0x58) | 0) >>> 0)); // 85aa47: call dword ptr [edx + 0x58]
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 85aa4a: movsx ebp, ax
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 85aa4d: cmp ebp, edi
        if (R.cLE) { pc = 0x85aa9e; continue; } // 85aa4f: jle 0x85aa9e
        pc = 0x85aa51; continue;
      case 0x85aa51:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85aa51: mov ecx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 85aa55: mov esi, dword ptr [ecx + edi*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 85aa58: test esi, esi
        if (R.zf) { pc = 0x85aa99; continue; } // 85aa5a: je 0x85aa99
        pc = 0x85aa5c; continue;
      case 0x85aa5c:
        R.sub(R.m.u32(((R.esi + 0x1db) | 0) >>> 0), (R.ebx >>> 0), 32); // 85aa5c: cmp dword ptr [esi + 0x1db], ebx
        if (!R.zf) { pc = 0x85aa99; continue; } // 85aa62: jne 0x85aa99
        pc = 0x85aa64; continue;
      case 0x85aa64:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 85aa64: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 85aa6a: push esi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 85aa6b: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85aa70: test eax, eax
        if (R.zf) { pc = 0x85aa86; continue; } // 85aa72: je 0x85aa86
        pc = 0x85aa74; continue;
      case 0x85aa74:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85aa74: mov edx, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 85aa78: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 85aa7c: push edx
        R.push((R.ebx >>> 0)); // 85aa7d: push ebx
        R.push((R.esi >>> 0)); // 85aa7e: push esi
        R.call(0x85b020, { n: 3, thisEcx: false, calleeClean: true }); // 85aa7f: call 0x85b020
        pc = 0x85aa99; continue; // 85aa84: jmp 0x85aa99
      case 0x85aa86:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 85aa86: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 85aa8a: mov ecx, dword ptr [0xdd7ef0]
        R.push(0x0); // 85aa90: push 0
        R.push((R.eax >>> 0)); // 85aa92: push eax
        R.push((R.esi >>> 0)); // 85aa93: push esi
        R.call(0x85aae0, { n: 3, thisEcx: false, calleeClean: true }); // 85aa94: call 0x85aae0
        pc = 0x85aa99; continue;
      case 0x85aa99:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 85aa99: inc edi
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 85aa9a: cmp edi, ebp
        if (R.cL) { pc = 0x85aa51; continue; } // 85aa9c: jl 0x85aa51
        pc = 0x85aa9e; continue;
      case 0x85aa9e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 85aa9e: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 85aaa2: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 85aaa4: cmp eax, edi
        if (R.zf) { pc = 0x85aab5; continue; } // 85aaa6: je 0x85aab5
        pc = 0x85aaa8; continue;
      case 0x85aaa8:
        R.push((R.eax >>> 0)); // 85aaa8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 85aaa9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85aaae: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 85aab1: mov dword ptr [esp + 0x10], edi
        pc = 0x85aab5; continue;
      case 0x85aab5:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 85aab5: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 85aab9: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 85aabd: inc eax
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 85aabe: dec ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 85aabf: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 85aac3: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x85aa0e; continue; } // 85aac7: jne 0x85aa0e
        pc = 0x85aacd; continue;
      case 0x85aacd:
        R.edi = (R.pop()) | 0; // 85aacd: pop edi
        R.esi = (R.pop()) | 0; // 85aace: pop esi
        R.ebp = (R.pop()) | 0; // 85aacf: pop ebp
        R.ebx = (R.pop()) | 0; // 85aad0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85aad1: add esp, 0x10
        return R.ret(1); // 85aad4: ret 4
      default: throw new Error(`f_85a9b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
