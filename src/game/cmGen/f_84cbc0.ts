// 0x84cbc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 84cd10=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_84cbc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x84cbc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x84cbc0:
        R.push((R.ebx >>> 0)); // 84cbc0: push ebx
        R.push((R.esi >>> 0)); // 84cbc1: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 84cbc2: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 84cbc4: or ebx, 0xffffffff
        R.push((R.edi >>> 0)); // 84cbc7: push edi
        R.eax = (R.m.u32(((R.esi + 0x28) | 0) >>> 0)) | 0; // 84cbc8: mov eax, dword ptr [esi + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cbcb: test eax, eax
        if (R.zf) { pc = 0x84cc6e; continue; } // 84cbcd: je 0x84cc6e
        pc = 0x84cbd3; continue;
      case 0x84cbd3:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 84cbd3: mov ecx, dword ptr [esp + 0x14]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 84cbd7: test ecx, ecx
        if (R.zf) { pc = 0x84cc6e; continue; } // 84cbd9: je 0x84cc6e
        pc = 0x84cbdf; continue;
      case 0x84cbdf:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 84cbdf: xor eax, eax
        pc = 0x84cbe1; continue;
      case 0x84cbe1:
        R.sub(((R.eax >>> 0) & 0xffff), 0xa, 16); // 84cbe1: cmp ax, 0xa
        if (!R.cL) { pc = 0x84cbfb; continue; } // 84cbe5: jge 0x84cbfb
        pc = 0x84cbe7; continue;
      case 0x84cbe7:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 84cbe7: movsx edx, ax
        R.sub(R.m.u32(((R.esi + R.edx * 4) | 0) >>> 0), 0x0, 32); // 84cbea: cmp dword ptr [esi + edx*4], 0
        if (!R.zf) { pc = 0x84cbf2; continue; } // 84cbee: jne 0x84cbf2
        pc = 0x84cbf0; continue;
      case 0x84cbf0:
        R.ebx = ((R.eax >>> 0)) | 0; // 84cbf0: mov ebx, eax
        pc = 0x84cbf2; continue;
      case 0x84cbf2:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 84cbf2: inc eax
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 84cbf3: cmp bx, -1
        if (R.zf) { pc = 0x84cbe1; continue; } // 84cbf7: je 0x84cbe1
        pc = 0x84cbf9; continue;
      case 0x84cbf9:
        pc = 0x84cc01; continue; // 84cbf9: jmp 0x84cc01
      case 0x84cbfb:
        R.sub(((R.ebx >>> 0) & 0xffff), 0xffff, 16); // 84cbfb: cmp bx, -1
        if (R.zf) { pc = 0x84cc6e; continue; } // 84cbff: je 0x84cc6e
        pc = 0x84cc01; continue;
      case 0x84cc01:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 84cc01: movsx eax, byte ptr [esp + 0x10]
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 84cc06: sub eax, 0
        if (R.zf) { pc = 0x84cc1c; continue; } // 84cc09: je 0x84cc1c
        pc = 0x84cc0b; continue;
      case 0x84cc0b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84cc0b: dec eax
        if (R.zf) { pc = 0x84cc15; continue; } // 84cc0c: je 0x84cc15
        pc = 0x84cc0e; continue;
      case 0x84cc0e:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 84cc0e: dec eax
        if (!R.zf) { pc = 0x84cc6e; continue; } // 84cc0f: jne 0x84cc6e
        pc = 0x84cc11; continue;
      case 0x84cc11:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 84cc11: xor edi, edi
        pc = 0x84cc21; continue; // 84cc13: jmp 0x84cc21
      case 0x84cc15:
        R.edi = (0x1388) | 0; // 84cc15: mov edi, 0x1388
        pc = 0x84cc21; continue; // 84cc1a: jmp 0x84cc21
      case 0x84cc1c:
        R.edi = (0xffffec78) | 0; // 84cc1c: mov edi, 0xffffec78
        pc = 0x84cc21; continue;
      case 0x84cc21:
        R.push((R.ecx >>> 0)); // 84cc21: push ecx
        R.push((R.ebx >>> 0)); // 84cc22: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 84cc23: mov ecx, esi
        R.call(0x84cd10, { n: 2, thisEcx: true, calleeClean: true }); // 84cc25: call 0x84cd10
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cc2a: test eax, eax
        if (R.zf) { pc = 0x84cc6e; continue; } // 84cc2c: je 0x84cc6e
        pc = 0x84cc2e; continue;
      case 0x84cc2e:
        R.eax = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 84cc2e: movsx eax, bx
        R.esi = (((R.esi + R.eax * 4) | 0)) | 0; // 84cc31: lea esi, [esi + eax*4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cc34: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 84cc36: test eax, eax
        if (R.zf) { pc = 0x84cc66; continue; } // 84cc38: je 0x84cc66
        pc = 0x84cc3a; continue;
      case 0x84cc3a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cc3a: mov ecx, dword ptr [eax]
        R.push((R.edi >>> 0)); // 84cc3c: push edi
        R.push((R.eax >>> 0)); // 84cc3d: push eax
        R.callInd(R.m.u32(((R.ecx + 0x40) | 0) >>> 0)); // 84cc3e: call dword ptr [ecx + 0x40]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cc41: mov eax, dword ptr [esi]
        R.push(0x2710); // 84cc43: push 0x2710
        R.push((R.eax >>> 0)); // 84cc48: push eax
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 84cc49: mov edx, dword ptr [eax]
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 84cc4b: call dword ptr [edx + 0x3c]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 84cc4e: mov edi, dword ptr [esp + 0x18]
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cc52: mov esi, dword ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 84cc54: xor ecx, ecx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 84cc56: mov eax, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 84cc58: test edi, edi
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 84cc5a: setne cl
        R.push((R.ecx >>> 0)); // 84cc5d: push ecx
        R.push(0x0); // 84cc5e: push 0
        R.push(0x0); // 84cc60: push 0
        R.push((R.esi >>> 0)); // 84cc62: push esi
        R.callInd(R.m.u32(((R.eax + 0x30) | 0) >>> 0)); // 84cc63: call dword ptr [eax + 0x30]
        pc = 0x84cc66; continue;
      case 0x84cc66:
        R.edi = (R.pop()) | 0; // 84cc66: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 84cc67: mov al, bl
        R.esi = (R.pop()) | 0; // 84cc69: pop esi
        R.ebx = (R.pop()) | 0; // 84cc6a: pop ebx
        return R.ret(3); // 84cc6b: ret 0xc
      case 0x84cc6e:
        R.edi = (R.pop()) | 0; // 84cc6e: pop edi
        R.esi = (R.pop()) | 0; // 84cc6f: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 84cc70: or al, 0xff
        R.ebx = (R.pop()) | 0; // 84cc72: pop ebx
        return R.ret(3); // 84cc73: ret 0xc
      default: throw new Error(`f_84cbc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
