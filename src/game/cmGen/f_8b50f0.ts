// 0x8b50f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 66f4e0=3, 9466d0=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8b50f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8b50f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8b50f0:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 8b50f0: sub esp, 0x64
        R.push((R.esi >>> 0)); // 8b50f3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 8b50f4: mov esi, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8b50f6: mov al, byte ptr [esi + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 8b50f9: cmp al, 0xff
        if (!R.zf) { pc = 0x8b5119; continue; } // 8b50fb: jne 0x8b5119
        pc = 0x8b50fd; continue;
      case 0x8b50fd:
        R.push(0xad9c64); // 8b50fd: push 0xad9c64
        R.push(0xa8ce94); // 8b5102: push 0xa8ce94
        pc = 0x8b5107; continue;
      case 0x8b5107:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8b5107: lea eax, [esp + 0xc]
        R.push((R.eax >>> 0)); // 8b510b: push eax
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b510c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b5111: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b5114: jmp 0x8b51f4
      case 0x8b5119:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8b5119: test al, al
        if (!R.zf) { pc = 0x8b5139; continue; } // 8b511b: jne 0x8b5139
        pc = 0x8b511d; continue;
      case 0x8b511d:
        R.push(0xad9c64); // 8b511d: push 0xad9c64
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8b5122: lea ecx, [esp + 8]
        R.push(0xa8ce64); // 8b5126: push 0xa8ce64
        R.push((R.ecx >>> 0)); // 8b512b: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b512c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b5131: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b5134: jmp 0x8b51f4
      case 0x8b5139:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8b5139: cmp al, 1
        if (!R.zf) { pc = 0x8b5159; continue; } // 8b513b: jne 0x8b5159
        pc = 0x8b513d; continue;
      case 0x8b513d:
        R.push(0xad9c64); // 8b513d: push 0xad9c64
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8b5142: lea edx, [esp + 8]
        R.push(0xa8ce1c); // 8b5146: push 0xa8ce1c
        R.push((R.edx >>> 0)); // 8b514b: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b514c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b5151: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b5154: jmp 0x8b51f4
      case 0x8b5159:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8b5159: cmp al, 2
        if (!R.zf) { pc = 0x8b5169; continue; } // 8b515b: jne 0x8b5169
        pc = 0x8b515d; continue;
      case 0x8b515d:
        R.push(0xad9c64); // 8b515d: push 0xad9c64
        R.push(0xa8cdf0); // 8b5162: push 0xa8cdf0
        pc = 0x8b5107; continue; // 8b5167: jmp 0x8b5107
      case 0x8b5169:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8b5169: cmp al, 3
        if (!R.zf) { pc = 0x8b5186; continue; } // 8b516b: jne 0x8b5186
        pc = 0x8b516d; continue;
      case 0x8b516d:
        R.push(0xad9c64); // 8b516d: push 0xad9c64
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8b5172: lea ecx, [esp + 8]
        R.push(0xa8cdc4); // 8b5176: push 0xa8cdc4
        R.push((R.ecx >>> 0)); // 8b517b: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b517c: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b5181: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b5184: jmp 0x8b51f4
      case 0x8b5186:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8b5186: cmp al, 4
        if (!R.zf) { pc = 0x8b51a3; continue; } // 8b5188: jne 0x8b51a3
        pc = 0x8b518a; continue;
      case 0x8b518a:
        R.push(0xad9c64); // 8b518a: push 0xad9c64
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8b518f: lea edx, [esp + 8]
        R.push(0xa8cd9c); // 8b5193: push 0xa8cd9c
        R.push((R.edx >>> 0)); // 8b5198: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b5199: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b519e: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b51a1: jmp 0x8b51f4
      case 0x8b51a3:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8b51a3: cmp al, 5
        if (!R.zf) { pc = 0x8b51b6; continue; } // 8b51a5: jne 0x8b51b6
        pc = 0x8b51a7; continue;
      case 0x8b51a7:
        R.push(0xad9c64); // 8b51a7: push 0xad9c64
        R.push(0xa8cd70); // 8b51ac: push 0xa8cd70
        pc = 0x8b5107; continue; // 8b51b1: jmp 0x8b5107
      case 0x8b51b6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8b51b6: cmp al, 6
        if (!R.zf) { pc = 0x8b51d3; continue; } // 8b51b8: jne 0x8b51d3
        pc = 0x8b51ba; continue;
      case 0x8b51ba:
        R.push(0xad9c64); // 8b51ba: push 0xad9c64
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8b51bf: lea ecx, [esp + 8]
        R.push(0xa8cd48); // 8b51c3: push 0xa8cd48
        R.push((R.ecx >>> 0)); // 8b51c8: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b51c9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b51ce: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b51d1: jmp 0x8b51f4
      case 0x8b51d3:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 8b51d3: cmp al, 7
        if (!R.zf) { pc = 0x8b51f0; continue; } // 8b51d5: jne 0x8b51f0
        pc = 0x8b51d7; continue;
      case 0x8b51d7:
        R.push(0xad9c64); // 8b51d7: push 0xad9c64
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8b51dc: lea edx, [esp + 8]
        R.push(0xa8cd04); // 8b51e0: push 0xa8cd04
        R.push((R.edx >>> 0)); // 8b51e5: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8b51e6: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b51eb: add esp, 0xc
        pc = 0x8b51f4; continue; // 8b51ee: jmp 0x8b51f4
      case 0x8b51f0:
        R.sub(((R.eax >>> 0) & 0xff), 0x8, 8); // 8b51f0: cmp al, 8
        if (R.zf) { pc = 0x8b5213; continue; } // 8b51f2: je 0x8b5213
        pc = 0x8b51f4; continue;
      case 0x8b51f4:
        R.eax = (((R.esi + 0x9) | 0)) | 0; // 8b51f4: lea eax, [esi + 9]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8b51f7: xor ecx, ecx
        R.edx = ((R.eax >>> 0)) | 0; // 8b51f9: mov edx, eax
        R.push(0xb); // 8b51fb: push 0xb
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 8b51fd: mov dword ptr [edx], ecx
        R.m.w32(((R.edx + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 8b51ff: mov dword ptr [edx + 4], ecx
        R.m.w32(((R.edx + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 8b5202: mov dword ptr [edx + 8], ecx
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 8b5205: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 8b5209: push ecx
        R.push((R.eax >>> 0)); // 8b520a: push eax
        R.call(0x9466d0, { n: 3, thisEcx: false, calleeClean: false }); // 8b520b: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8b5210: add esp, 0xc
        pc = 0x8b5213; continue;
      case 0x8b5213:
        R.esi = (R.pop()) | 0; // 8b5213: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 8b5214: add esp, 0x64
        return R.ret(0); // 8b5217: ret 
      default: throw new Error(`f_8b50f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
