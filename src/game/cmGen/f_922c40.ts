// 0x922c40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 90cba0=2, 922d20=2c, 946fd8=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_922c40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x922c40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x922c40:
        R.esp = (R.sub((R.esp >>> 0), 0x7d0, 32)) | 0; // 922c40: sub esp, 0x7d0
        R.eax = (((R.esp) | 0)) | 0; // 922c46: lea eax, [esp]
        R.push((R.ebx >>> 0)); // 922c4a: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x7d8) | 0) >>> 0)) | 0; // 922c4b: mov ebx, dword ptr [esp + 0x7d8]
        R.push((R.esi >>> 0)); // 922c52: push esi
        R.push((R.edi >>> 0)); // 922c53: push edi
        R.push((R.eax >>> 0)); // 922c54: push eax
        R.edi = ((R.ecx >>> 0)) | 0; // 922c55: mov edi, ecx
        R.push((R.ebx >>> 0)); // 922c57: push ebx
        R.call(0x90cba0, { n: 2, thisEcx: false, calleeClean: false }); // 922c58: call 0x90cba0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 922c5d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922c60: test eax, eax
        if (!R.zf) { pc = 0x922c72; continue; } // 922c62: jne 0x922c72
        pc = 0x922c64; continue;
      case 0x922c64:
        R.edi = (R.pop()) | 0; // 922c64: pop edi
        R.esi = (R.pop()) | 0; // 922c65: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 922c66: xor al, al
        R.ebx = (R.pop()) | 0; // 922c68: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7d0, 32)) | 0; // 922c69: add esp, 0x7d0
        return R.ret(2); // 922c6f: ret 8
      case 0x922c72:
        R.esi = (R.m.u32(((R.esp + 0x7e4) | 0) >>> 0)) | 0; // 922c72: mov esi, dword ptr [esp + 0x7e4]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 922c79: lea edx, [esp + 0xc]
        R.ecx = (((R.esi + 0x4) | 0)) | 0; // 922c7d: lea ecx, [esi + 4]
        R.push((R.ecx >>> 0)); // 922c80: push ecx
        R.push((R.esi >>> 0)); // 922c81: push esi
        R.push(0xad4e24); // 922c82: push 0xad4e24
        R.push((R.edx >>> 0)); // 922c87: push edx
        R.call(0x946fd8, { n: 4, thisEcx: false, calleeClean: false }); // 922c88: call 0x946fd8
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 922c8d: add esp, 0x10
        R.sub((R.eax >>> 0), 0x2, 32); // 922c90: cmp eax, 2
        if (R.zf) { pc = 0x922ca3; continue; } // 922c93: je 0x922ca3
        pc = 0x922c95; continue;
      case 0x922c95:
        R.edi = (R.pop()) | 0; // 922c95: pop edi
        R.esi = (R.pop()) | 0; // 922c96: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 922c97: xor al, al
        R.ebx = (R.pop()) | 0; // 922c99: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7d0, 32)) | 0; // 922c9a: add esp, 0x7d0
        return R.ret(2); // 922ca0: ret 8
      case 0x922ca3:
        R.eax = (((R.esi + 0x1e) | 0)) | 0; // 922ca3: lea eax, [esi + 0x1e]
        R.ecx = ((R.edi >>> 0)) | 0; // 922ca6: mov ecx, edi
        R.push((R.eax >>> 0)); // 922ca8: push eax
        R.push((R.ebx >>> 0)); // 922ca9: push ebx
        R.call(0x922d20, { n: 2, thisEcx: false, calleeClean: true }); // 922caa: call 0x922d20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 922caf: test al, al
        if (!R.zf) { pc = 0x922cbf; continue; } // 922cb1: jne 0x922cbf
        pc = 0x922cb3; continue;
      case 0x922cb3:
        R.edi = (R.pop()) | 0; // 922cb3: pop edi
        R.esi = (R.pop()) | 0; // 922cb4: pop esi
        R.ebx = (R.pop()) | 0; // 922cb5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7d0, 32)) | 0; // 922cb6: add esp, 0x7d0
        return R.ret(2); // 922cbc: ret 8
      case 0x922cbf:
        R.ecx = (((R.esi + 0x31) | 0)) | 0; // 922cbf: lea ecx, [esi + 0x31]
        R.push((R.ecx >>> 0)); // 922cc2: push ecx
        R.push((R.ebx >>> 0)); // 922cc3: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 922cc4: mov ecx, edi
        R.call(0x922d20, { n: 2, thisEcx: false, calleeClean: true }); // 922cc6: call 0x922d20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 922ccb: test al, al
        if (!R.zf) { pc = 0x922cdb; continue; } // 922ccd: jne 0x922cdb
        pc = 0x922ccf; continue;
      case 0x922ccf:
        R.edi = (R.pop()) | 0; // 922ccf: pop edi
        R.esi = (R.pop()) | 0; // 922cd0: pop esi
        R.ebx = (R.pop()) | 0; // 922cd1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7d0, 32)) | 0; // 922cd2: add esp, 0x7d0
        return R.ret(2); // 922cd8: ret 8
      case 0x922cdb:
        R.edx = (((R.esi + 0x44) | 0)) | 0; // 922cdb: lea edx, [esi + 0x44]
        R.ecx = ((R.edi >>> 0)) | 0; // 922cde: mov ecx, edi
        R.push((R.edx >>> 0)); // 922ce0: push edx
        R.push((R.ebx >>> 0)); // 922ce1: push ebx
        R.call(0x922d20, { n: 2, thisEcx: false, calleeClean: true }); // 922ce2: call 0x922d20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 922ce7: test al, al
        if (!R.zf) { pc = 0x922cf7; continue; } // 922ce9: jne 0x922cf7
        pc = 0x922ceb; continue;
      case 0x922ceb:
        R.edi = (R.pop()) | 0; // 922ceb: pop edi
        R.esi = (R.pop()) | 0; // 922cec: pop esi
        R.ebx = (R.pop()) | 0; // 922ced: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7d0, 32)) | 0; // 922cee: add esp, 0x7d0
        return R.ret(2); // 922cf4: ret 8
      case 0x922cf7:
        R.esi = (R.add((R.esi >>> 0), 0x57, 32)) | 0; // 922cf7: add esi, 0x57
        R.ecx = ((R.edi >>> 0)) | 0; // 922cfa: mov ecx, edi
        R.push((R.esi >>> 0)); // 922cfc: push esi
        R.push((R.ebx >>> 0)); // 922cfd: push ebx
        R.call(0x922d20, { n: 2, thisEcx: false, calleeClean: true }); // 922cfe: call 0x922d20
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 922d03: test al, al
        R.edi = (R.pop()) | 0; // 922d05: pop edi
        R.esi = (R.pop()) | 0; // 922d06: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 922d07: setne al
        R.ebx = (R.pop()) | 0; // 922d0a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x7d0, 32)) | 0; // 922d0b: add esp, 0x7d0
        return R.ret(2); // 922d11: ret 8
      default: throw new Error(`f_922c40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
