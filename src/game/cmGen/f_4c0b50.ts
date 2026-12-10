// 0x4c0b50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9466d0=3, 946898=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4c0b50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4c0b50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4c0b50:
        R.esp = (R.sub((R.esp >>> 0), 0x118, 32)) | 0; // 4c0b50: sub esp, 0x118
        R.push((R.esi >>> 0)); // 4c0b56: push esi
        R.esi = (R.m.u32(((R.esp + 0x120) | 0) >>> 0)) | 0; // 4c0b57: mov esi, dword ptr [esp + 0x120]
        R.push((R.edi >>> 0)); // 4c0b5e: push edi
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0xffffffff, 32); // 4c0b5f: cmp dword ptr [esi], -1
        if (R.zf) { pc = 0x4c0c01; continue; } // 4c0b62: je 0x4c0c01
        pc = 0x4c0b68; continue;
      case 0x4c0b68:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 4c0b68: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 4c0b6b: mov ecx, dword ptr [esi + 8]
        R.edi = (((R.esi + 0x10) | 0)) | 0; // 4c0b6e: lea edi, [esi + 0x10]
        R.push(0x100); // 4c0b71: push 0x100
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4c0b76: lea edx, [esp + 0x20]
        R.push((R.edi >>> 0)); // 4c0b7a: push edi
        R.push((R.edx >>> 0)); // 4c0b7b: push edx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 4c0b7c: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4c0b80: mov dword ptr [esp + 0x14], ecx
        R.call(0x9466d0, { n: 0, thisEcx: false, calleeClean: false }); // 4c0b84: call 0x9466d0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c0b89: mov ecx, dword ptr [esi]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 4c0b8b: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 4c0b8f: push eax
        R.push((R.ecx >>> 0)); // 4c0b90: push ecx
        R.call(0x946898, { n: 5, thisEcx: false, calleeClean: false }); // 4c0b91: call 0x946898
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4c0b96: add esp, 0x14
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4c0b99: cmp eax, -1
        if (R.zf) { pc = 0x4c0c01; continue; } // 4c0b9c: je 0x4c0c01
        pc = 0x4c0b9e; continue;
      case 0x4c0b9e:
        R.eax = (R.m.u32(((R.esi + 0x110) | 0) >>> 0)) | 0; // 4c0b9e: mov eax, dword ptr [esi + 0x110]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 4c0ba4: mov ecx, dword ptr [esp + 8]
        R.sub((R.eax >>> 0), 0x10, 32); // 4c0ba8: cmp eax, 0x10
        if (!R.zf) { pc = 0x4c0bb2; continue; } // 4c0bab: jne 0x4c0bb2
        pc = 0x4c0bad; continue;
      case 0x4c0bad:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 4c0bad: test cl, 0x10
        if (!R.zf) { pc = 0x4c0bd2; continue; } // 4c0bb0: jne 0x4c0bd2
        pc = 0x4c0bb2; continue;
      case 0x4c0bb2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4c0bb2: test eax, eax
        if (!R.zf) { pc = 0x4c0bbb; continue; } // 4c0bb4: jne 0x4c0bbb
        pc = 0x4c0bb6; continue;
      case 0x4c0bb6:
        R.logic(((R.ecx >>> 0) & 0xff) & 0x10, 8); // 4c0bb6: test cl, 0x10
        if (R.zf) { pc = 0x4c0bd2; continue; } // 4c0bb9: je 0x4c0bd2
        pc = 0x4c0bbb; continue;
      case 0x4c0bbb:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4c0bbb: mov eax, dword ptr [esi]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 4c0bbd: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 4c0bc1: push edx
        R.push((R.eax >>> 0)); // 4c0bc2: push eax
        R.call(0x946898, { n: 2, thisEcx: false, calleeClean: false }); // 4c0bc3: call 0x946898
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4c0bc8: add esp, 8
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4c0bcb: cmp eax, -1
        if (R.zf) { pc = 0x4c0c01; continue; } // 4c0bce: je 0x4c0c01
        pc = 0x4c0bd0; continue;
      case 0x4c0bd0:
        pc = 0x4c0b9e; continue; // 4c0bd0: jmp 0x4c0b9e
      case 0x4c0bd2:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4c0bd2: mov edx, dword ptr [esp + 0x18]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4c0bd6: lea eax, [esp + 0x1c]
        R.push(0xff); // 4c0bda: push 0xff
        R.push((R.eax >>> 0)); // 4c0bdf: push eax
        R.push((R.edi >>> 0)); // 4c0be0: push edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 4c0be1: mov dword ptr [esi + 4], edx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4c0be4: mov dword ptr [esi + 8], ecx
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 4c0be7: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4c0bec: add esp, 0xc
        R.m.w8(((R.esi + 0x10f) | 0) >>> 0, 0x0); // 4c0bef: mov byte ptr [esi + 0x10f], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4c0bf6: xor eax, eax
        R.edi = (R.pop()) | 0; // 4c0bf8: pop edi
        R.esi = (R.pop()) | 0; // 4c0bf9: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x118, 32)) | 0; // 4c0bfa: add esp, 0x118
        return R.ret(0); // 4c0c00: ret 
      case 0x4c0c01:
        R.edi = (R.pop()) | 0; // 4c0c01: pop edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 4c0c02: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 4c0c05: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x118, 32)) | 0; // 4c0c06: add esp, 0x118
        return R.ret(0); // 4c0c0c: ret 
      default: throw new Error(`f_4c0b50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
