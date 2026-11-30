// 0x547af0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x547af0, 0x547b03, 0x547b0b, 0x547b16, 0x547b1e, 0x547b29, 0x547b34, 0x547b3f, 0x547b44, 0x547b4f, 0x547b54, 0x547b5f, 0x547b64, 0x547b6f, 0x547b73, 0x547b7a, 0x547b7e, 0x547b85, 0x547b89, 0x547b90, 0x547b98, 0x547ba7, 0x547baa, 0x547bad, 0x547bb7, 0x547bc1, 0x547bc7]);
const CH = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2]);
function f_547af0_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 547af0
        R.push((R.ebx >>> 0)); // 547af0: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 547af1: mov ebx, dword ptr [esp + 8]
        R.push((R.esi >>> 0)); // 547af5: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 547af6: mov esi, dword ptr [esp + 0x10]
        R.sub((R.ebx >>> 0), (R.esi >>> 0), 32); // 547afa: cmp ebx, esi
        R.push((R.edi >>> 0)); // 547afc: push edi
        if (R.zf) { pc = 26; continue; } // 547afd: je 0x547bc7
        pc = 1; continue;
      case 1: // 547b03
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 547b03: test ebx, ebx
        if (R.zf) { pc = 26; continue; } // 547b05: je 0x547bc7
        pc = 2; continue;
      case 2: // 547b0b
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 547b0b: mov eax, dword ptr [ebx + 0x65]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547b0e: test eax, eax
        if (R.zf) { pc = 26; continue; } // 547b10: je 0x547bc7
        pc = 3; continue;
      case 3: // 547b16
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 547b16: test esi, esi
        if (R.zf) { pc = 26; continue; } // 547b18: je 0x547bc7
        pc = 4; continue;
      case 4: // 547b1e
        R.edi = (R.m.u32(((R.eax + 0x28) | 0) >>> 0)) | 0; // 547b1e: mov edi, dword ptr [eax + 0x28]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 547b21: cmp edi, esi
        if (R.zf) { pc = 26; continue; } // 547b23: je 0x547bc7
        pc = 5; continue;
      case 5: // 547b29
        R.edx = (R.m.u32(((R.eax + 0x2c) | 0) >>> 0)) | 0; // 547b29: mov edx, dword ptr [eax + 0x2c]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 547b2c: cmp edx, esi
        if (R.zf) { pc = 26; continue; } // 547b2e: je 0x547bc7
        pc = 6; continue;
      case 6: // 547b34
        R.ecx = (R.m.u32(((R.eax + 0x30) | 0) >>> 0)) | 0; // 547b34: mov ecx, dword ptr [eax + 0x30]
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 547b37: cmp ecx, esi
        if (R.zf) { pc = 26; continue; } // 547b39: je 0x547bc7
        pc = 7; continue;
      case 7: // 547b3f
        R.sub(R.m.u32(((R.eax + 0x1c) | 0) >>> 0), (R.esi >>> 0), 32); // 547b3f: cmp dword ptr [eax + 0x1c], esi
        if (!R.zf) { pc = 9; continue; } // 547b42: jne 0x547b4f
        pc = 8; continue;
      case 8: // 547b44
        R.edi = (R.pop()) | 0; // 547b44: pop edi
        R.esi = (R.pop()) | 0; // 547b45: pop esi
        R.m.w32(((R.eax + 0x1c) | 0) >>> 0, 0x0); // 547b46: mov dword ptr [eax + 0x1c], 0
        R.ebx = (R.pop()) | 0; // 547b4d: pop ebx
        R.rv = R.ret(0); return -1; // 547b4e: ret 
      case 9: // 547b4f
        R.sub(R.m.u32(((R.eax + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 547b4f: cmp dword ptr [eax + 0x20], esi
        if (!R.zf) { pc = 11; continue; } // 547b52: jne 0x547b5f
        pc = 10; continue;
      case 10: // 547b54
        R.edi = (R.pop()) | 0; // 547b54: pop edi
        R.esi = (R.pop()) | 0; // 547b55: pop esi
        R.m.w32(((R.eax + 0x20) | 0) >>> 0, 0x0); // 547b56: mov dword ptr [eax + 0x20], 0
        R.ebx = (R.pop()) | 0; // 547b5d: pop ebx
        R.rv = R.ret(0); return -1; // 547b5e: ret 
      default: return pc;
    }
  }
}
function f_547af0_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 11: // 547b5f
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.esi >>> 0), 32); // 547b5f: cmp dword ptr [eax + 0x24], esi
        if (!R.zf) { pc = 13; continue; } // 547b62: jne 0x547b6f
        pc = 12; continue;
      case 12: // 547b64
        R.edi = (R.pop()) | 0; // 547b64: pop edi
        R.esi = (R.pop()) | 0; // 547b65: pop esi
        R.m.w32(((R.eax + 0x24) | 0) >>> 0, 0x0); // 547b66: mov dword ptr [eax + 0x24], 0
        R.ebx = (R.pop()) | 0; // 547b6d: pop ebx
        R.rv = R.ret(0); return -1; // 547b6e: ret 
      case 13: // 547b6f
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 547b6f: test edi, edi
        if (!R.zf) { pc = 15; continue; } // 547b71: jne 0x547b7a
        pc = 14; continue;
      case 14: // 547b73
        R.m.w32(((R.eax + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 547b73: mov dword ptr [eax + 0x28], esi
        R.edi = (R.pop()) | 0; // 547b76: pop edi
        R.esi = (R.pop()) | 0; // 547b77: pop esi
        R.ebx = (R.pop()) | 0; // 547b78: pop ebx
        R.rv = R.ret(0); return -1; // 547b79: ret 
      case 15: // 547b7a
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 547b7a: test edx, edx
        if (!R.zf) { pc = 17; continue; } // 547b7c: jne 0x547b85
        pc = 16; continue;
      case 16: // 547b7e
        R.m.w32(((R.eax + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 547b7e: mov dword ptr [eax + 0x2c], esi
        R.edi = (R.pop()) | 0; // 547b81: pop edi
        R.esi = (R.pop()) | 0; // 547b82: pop esi
        R.ebx = (R.pop()) | 0; // 547b83: pop ebx
        R.rv = R.ret(0); return -1; // 547b84: ret 
      case 17: // 547b85
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 547b85: test ecx, ecx
        if (!R.zf) { pc = 19; continue; } // 547b87: jne 0x547b90
        pc = 18; continue;
      case 18: // 547b89
        R.m.w32(((R.eax + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 547b89: mov dword ptr [eax + 0x30], esi
        R.edi = (R.pop()) | 0; // 547b8c: pop edi
        R.esi = (R.pop()) | 0; // 547b8d: pop esi
        R.ebx = (R.pop()) | 0; // 547b8e: pop ebx
        R.rv = R.ret(0); return -1; // 547b8f: ret 
      case 19: // 547b90
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 547b90: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 547b94: test eax, eax
        if (R.zf) { pc = 26; continue; } // 547b96: je 0x547bc7
        pc = 20; continue;
      case 20: // 547b98
        R.push(0x3); // 547b98: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 547b9a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 547b9f: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 547ba2: sub eax, 0
        if (R.zf) { pc = 25; continue; } // 547ba5: je 0x547bc1
        pc = 21; continue;
      case 21: // 547ba7
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 547ba7: dec eax
        if (R.zf) { pc = 24; continue; } // 547ba8: je 0x547bb7
        pc = 22; continue;
      case 22: // 547baa
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 547baa: dec eax
        if (!R.zf) { pc = 26; continue; } // 547bab: jne 0x547bc7
        pc = 23; continue;
      default: return pc;
    }
  }
}
function f_547af0_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 23: // 547bad
        R.eax = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 547bad: mov eax, dword ptr [ebx + 0x65]
        R.edi = (R.pop()) | 0; // 547bb0: pop edi
        R.m.w32(((R.eax + 0x30) | 0) >>> 0, (R.esi >>> 0)); // 547bb1: mov dword ptr [eax + 0x30], esi
        R.esi = (R.pop()) | 0; // 547bb4: pop esi
        R.ebx = (R.pop()) | 0; // 547bb5: pop ebx
        R.rv = R.ret(0); return -1; // 547bb6: ret 
      case 24: // 547bb7
        R.ecx = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 547bb7: mov ecx, dword ptr [ebx + 0x65]
        R.edi = (R.pop()) | 0; // 547bba: pop edi
        R.m.w32(((R.ecx + 0x2c) | 0) >>> 0, (R.esi >>> 0)); // 547bbb: mov dword ptr [ecx + 0x2c], esi
        R.esi = (R.pop()) | 0; // 547bbe: pop esi
        R.ebx = (R.pop()) | 0; // 547bbf: pop ebx
        R.rv = R.ret(0); return -1; // 547bc0: ret 
      case 25: // 547bc1
        R.edx = (R.m.u32(((R.ebx + 0x65) | 0) >>> 0)) | 0; // 547bc1: mov edx, dword ptr [ebx + 0x65]
        R.m.w32(((R.edx + 0x28) | 0) >>> 0, (R.esi >>> 0)); // 547bc4: mov dword ptr [edx + 0x28], esi
        pc = 26; continue;
      case 26: // 547bc7
        R.edi = (R.pop()) | 0; // 547bc7: pop edi
        R.esi = (R.pop()) | 0; // 547bc8: pop esi
        R.ebx = (R.pop()) | 0; // 547bc9: pop ebx
        R.rv = R.ret(0); return -1; // 547bca: ret 
      default: return pc;
    }
  }
}
export function f_547af0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 27) throw new Error(`f_547af0: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_547af0_0(R, pc); break;
      case 1: np = f_547af0_1(R, pc); break;
      case 2: np = f_547af0_2(R, pc); break;
      default: throw new Error(`f_547af0: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_547af0: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_547af0.shared = true;
