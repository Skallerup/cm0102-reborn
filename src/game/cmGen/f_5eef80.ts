// 0x5eef80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e4800=4, 5e49f0=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5eef80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5eef80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5eef80:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5eef80: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x24, 32)) | 0; // 5eef84: sub esp, 0x24
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5eef87: test eax, eax
        R.push((R.ebp >>> 0)); // 5eef89: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5eef8a: mov ebp, ecx
        if (R.zf) { pc = 0x5eefa0; continue; } // 5eef8c: je 0x5eefa0
        pc = 0x5eef8e; continue;
      case 0x5eef8e:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0xf800); // 5eef8e: mov dword ptr [esp + 0x18], 0xf800
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x7e0); // 5eef96: mov dword ptr [esp + 0x1c], 0x7e0
        pc = 0x5eefb0; continue; // 5eef9e: jmp 0x5eefb0
      case 0x5eefa0:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x7c00); // 5eefa0: mov dword ptr [esp + 0x18], 0x7c00
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x3e0); // 5eefa8: mov dword ptr [esp + 0x1c], 0x3e0
        pc = 0x5eefb0; continue;
      case 0x5eefb0:
        R.push((R.ebx >>> 0)); // 5eefb0: push ebx
        R.push((R.esi >>> 0)); // 5eefb1: push esi
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5eefb2: mov esi, dword ptr [esp + 0x38]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x1f); // 5eefb6: mov dword ptr [esp + 0x28], 0x1f
        R.ebx = ((R.esi >>> 0)) | 0; // 5eefbe: mov ebx, esi
        R.push((R.edi >>> 0)); // 5eefc0: push edi
        R.ebx = (R.logic((R.ebx >>> 0) & 0x1, 32)) | 0; // 5eefc1: and ebx, 1
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5eefc4: test bx, bx
        if (R.zf) { pc = 0x5eefea; continue; } // 5eefc7: je 0x5eefea
        pc = 0x5eefc9; continue;
      case 0x5eefc9:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 5eefc9: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 5eefcd: lea ecx, [esp + 0x38]
        R.push((R.eax >>> 0)); // 5eefd1: push eax
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 5eefd2: lea edx, [esp + 0x40]
        R.push((R.ecx >>> 0)); // 5eefd6: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eefd7: mov cx, word ptr [ebp + 0x72]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5eefdb: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 5eefdf: push edx
        R.push((R.eax >>> 0)); // 5eefe0: push eax
        R.push((R.ecx >>> 0)); // 5eefe1: push ecx
        R.call(0x5e49f0, { n: 5, thisEcx: false, calleeClean: false }); // 5eefe2: call 0x5e49f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5eefe7: add esp, 0x14
        pc = 0x5eefea; continue;
      case 0x5eefea:
        R.edi = ((R.esi >>> 0)) | 0; // 5eefea: mov edi, esi
        R.edi = (R.logic((R.edi >>> 0) & 0x2, 32)) | 0; // 5eefec: and edi, 2
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5eefef: test di, di
        if (R.zf) { pc = 0x5ef015; continue; } // 5eeff2: je 0x5ef015
        pc = 0x5eeff4; continue;
      case 0x5eeff4:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 5eeff4: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5eeff8: lea eax, [esp + 0x38]
        R.push((R.edx >>> 0)); // 5eeffc: push edx
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 5eeffd: lea ecx, [esp + 0x40]
        R.push((R.eax >>> 0)); // 5ef001: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x74) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ef002: mov ax, word ptr [ebp + 0x74]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5ef006: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5ef00a: push ecx
        R.push((R.edx >>> 0)); // 5ef00b: push edx
        R.push((R.eax >>> 0)); // 5ef00c: push eax
        R.call(0x5e49f0, { n: 5, thisEcx: false, calleeClean: false }); // 5ef00d: call 0x5e49f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ef012: add esp, 0x14
        pc = 0x5ef015; continue;
      case 0x5ef015:
        R.esi = (R.logic((R.esi >>> 0) & 0x4, 32)) | 0; // 5ef015: and esi, 4
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5ef018: test si, si
        if (R.zf) { pc = 0x5ef03e; continue; } // 5ef01b: je 0x5ef03e
        pc = 0x5ef01d; continue;
      case 0x5ef01d:
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ef01d: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5ef021: lea edx, [esp + 0x38]
        R.push((R.ecx >>> 0)); // 5ef025: push ecx
        R.eax = (((R.esp + 0x40) | 0)) | 0; // 5ef026: lea eax, [esp + 0x40]
        R.push((R.edx >>> 0)); // 5ef02a: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ef02b: mov dx, word ptr [ebp + 0x78]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ef02f: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 5ef033: push eax
        R.push((R.ecx >>> 0)); // 5ef034: push ecx
        R.push((R.edx >>> 0)); // 5ef035: push edx
        R.call(0x5e49f0, { n: 5, thisEcx: false, calleeClean: false }); // 5ef036: call 0x5e49f0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ef03b: add esp, 0x14
        pc = 0x5ef03e; continue;
      case 0x5ef03e:
        R.logic(((R.ebx >>> 0) & 0xffff) & ((R.ebx >>> 0) & 0xffff), 16); // 5ef03e: test bx, bx
        if (R.zf) { pc = 0x5ef060; continue; } // 5ef041: je 0x5ef060
        pc = 0x5ef043; continue;
      case 0x5ef043:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ef043: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ef047: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ef04b: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 5ef04f: push 0
        R.push((R.eax >>> 0)); // 5ef051: push eax
        R.push((R.ecx >>> 0)); // 5ef052: push ecx
        R.push((R.edx >>> 0)); // 5ef053: push edx
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 5ef054: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ef059: add esp, 0x10
        R.m.w16(((R.ebp + 0x72) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ef05c: mov word ptr [ebp + 0x72], ax
        pc = 0x5ef060; continue;
      case 0x5ef060:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 5ef060: test di, di
        if (R.zf) { pc = 0x5ef082; continue; } // 5ef063: je 0x5ef082
        pc = 0x5ef065; continue;
      case 0x5ef065:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 5ef065: mov eax, dword ptr [esp + 0x38]
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 5ef069: mov ecx, dword ptr [esp + 0x3c]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5ef06d: mov edx, dword ptr [esp + 0x10]
        R.push(0x0); // 5ef071: push 0
        R.push((R.eax >>> 0)); // 5ef073: push eax
        R.push((R.ecx >>> 0)); // 5ef074: push ecx
        R.push((R.edx >>> 0)); // 5ef075: push edx
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 5ef076: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ef07b: add esp, 0x10
        R.m.w16(((R.ebp + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ef07e: mov word ptr [ebp + 0x74], ax
        pc = 0x5ef082; continue;
      case 0x5ef082:
        R.edi = (R.pop()) | 0; // 5ef082: pop edi
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5ef083: test si, si
        R.esi = (R.pop()) | 0; // 5ef086: pop esi
        R.ebx = (R.pop()) | 0; // 5ef087: pop ebx
        if (R.zf) { pc = 0x5ef0a7; continue; } // 5ef088: je 0x5ef0a7
        pc = 0x5ef08a; continue;
      case 0x5ef08a:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5ef08a: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5ef08e: mov ecx, dword ptr [esp + 0x30]
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 5ef092: mov edx, dword ptr [esp + 4]
        R.push(0x0); // 5ef096: push 0
        R.push((R.eax >>> 0)); // 5ef098: push eax
        R.push((R.ecx >>> 0)); // 5ef099: push ecx
        R.push((R.edx >>> 0)); // 5ef09a: push edx
        R.call(0x5e4800, { n: 4, thisEcx: false, calleeClean: false }); // 5ef09b: call 0x5e4800
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ef0a0: add esp, 0x10
        R.m.w16(((R.ebp + 0x78) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ef0a3: mov word ptr [ebp + 0x78], ax
        pc = 0x5ef0a7; continue;
      case 0x5ef0a7:
        R.ebp = (R.pop()) | 0; // 5ef0a7: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ef0a8: add esp, 0x24
        return R.ret(2); // 5ef0ab: ret 8
      default: throw new Error(`f_5eef80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
