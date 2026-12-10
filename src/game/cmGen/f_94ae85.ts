// 0x94ae85 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b2a0=0, 94fd73=0, 94fded=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94ae85(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94ae85;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94ae85:
        R.push((R.ebx >>> 0)); // 94ae85: push ebx
        R.push((R.ebp >>> 0)); // 94ae86: push ebp
        R.push((R.esi >>> 0)); // 94ae87: push esi
        R.push((R.edi >>> 0)); // 94ae88: push edi
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 94ae89: mov edi, dword ptr [esp + 0x14]
        R.sub((R.edi >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94ae8d: cmp edi, dword ptr [0xde43e0]
        if (!R.cf) { pc = 0x94af1f; continue; } // 94ae93: jae 0x94af1f
        pc = 0x94ae99; continue;
      case 0x94ae99:
        R.eax = ((R.edi >>> 0)) | 0; // 94ae99: mov eax, edi
        R.esi = ((R.edi >>> 0)) | 0; // 94ae9b: mov esi, edi
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 94ae9d: sar eax, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 94aea0: and esi, 0x1f
        R.ebx = (((R.eax * 4 + 0xde42e0) | 0)) | 0; // 94aea3: lea ebx, [eax*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94aeaa: shl esi, 3
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94aead: mov eax, dword ptr [ebx]
        R.logic(R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0) & 0x1, 8); // 94aeaf: test byte ptr [eax + esi + 4], 1
        if (R.zf) { pc = 0x94af1f; continue; } // 94aeb4: je 0x94af1f
        pc = 0x94aeb6; continue;
      case 0x94aeb6:
        R.push((R.edi >>> 0)); // 94aeb6: push edi
        R.call(0x94fded, { n: 0, thisEcx: false, calleeClean: false }); // 94aeb7: call 0x94fded
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 94aebc: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 94aebf: pop ecx
        if (R.zf) { pc = 0x94aefe; continue; } // 94aec0: je 0x94aefe
        pc = 0x94aec2; continue;
      case 0x94aec2:
        R.sub((R.edi >>> 0), 0x1, 32); // 94aec2: cmp edi, 1
        if (R.zf) { pc = 0x94aecc; continue; } // 94aec5: je 0x94aecc
        pc = 0x94aec7; continue;
      case 0x94aec7:
        R.sub((R.edi >>> 0), 0x2, 32); // 94aec7: cmp edi, 2
        if (!R.zf) { pc = 0x94aee2; continue; } // 94aeca: jne 0x94aee2
        pc = 0x94aecc; continue;
      case 0x94aecc:
        R.push(0x2); // 94aecc: push 2
        R.call(0x94fded, { n: 0, thisEcx: false, calleeClean: false }); // 94aece: call 0x94fded
        R.push(0x1); // 94aed3: push 1
        R.ebp = ((R.eax >>> 0)) | 0; // 94aed5: mov ebp, eax
        R.call(0x94fded, { n: 0, thisEcx: false, calleeClean: false }); // 94aed7: call 0x94fded
        R.ecx = (R.pop()) | 0; // 94aedc: pop ecx
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 94aedd: cmp eax, ebp
        R.ecx = (R.pop()) | 0; // 94aedf: pop ecx
        if (R.zf) { pc = 0x94aefe; continue; } // 94aee0: je 0x94aefe
        pc = 0x94aee2; continue;
      case 0x94aee2:
        R.push((R.edi >>> 0)); // 94aee2: push edi
        R.call(0x94fded, { n: 0, thisEcx: false, calleeClean: false }); // 94aee3: call 0x94fded
        R.ecx = (R.pop()) | 0; // 94aee8: pop ecx
        R.push((R.eax >>> 0)); // 94aee9: push eax
        R.api('kernel32.dll!CloseHandle'); // 94aeea: call dword ptr [0x9670ec]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94aef0: test eax, eax
        if (!R.zf) { pc = 0x94aefe; continue; } // 94aef2: jne 0x94aefe
        pc = 0x94aef4; continue;
      case 0x94aef4:
        R.api('kernel32.dll!GetLastError'); // 94aef4: call dword ptr [0x9670e8]
        R.ebp = ((R.eax >>> 0)) | 0; // 94aefa: mov ebp, eax
        pc = 0x94af00; continue; // 94aefc: jmp 0x94af00
      case 0x94aefe:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 94aefe: xor ebp, ebp
        pc = 0x94af00; continue;
      case 0x94af00:
        R.push((R.edi >>> 0)); // 94af00: push edi
        R.call(0x94fd73, { n: 0, thisEcx: false, calleeClean: false }); // 94af01: call 0x94fd73
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94af06: mov eax, dword ptr [ebx]
        R.ecx = (R.pop()) | 0; // 94af08: pop ecx
        R.m.w8(((R.eax + R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0) & 0x0, 8)); // 94af09: and byte ptr [eax + esi + 4], 0
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 94af0e: test ebp, ebp
        if (R.zf) { pc = 0x94af1b; continue; } // 94af10: je 0x94af1b
        pc = 0x94af12; continue;
      case 0x94af12:
        R.push((R.ebp >>> 0)); // 94af12: push ebp
        R.call(0x94b2a0, { n: 0, thisEcx: false, calleeClean: false }); // 94af13: call 0x94b2a0
        R.ecx = (R.pop()) | 0; // 94af18: pop ecx
        pc = 0x94af30; continue; // 94af19: jmp 0x94af30
      case 0x94af1b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94af1b: xor eax, eax
        pc = 0x94af33; continue; // 94af1d: jmp 0x94af33
      case 0x94af1f:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94af1f: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94af26: mov dword ptr [0xde2f8c], 9
        pc = 0x94af30; continue;
      case 0x94af30:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94af30: or eax, 0xffffffff
        pc = 0x94af33; continue;
      case 0x94af33:
        R.edi = (R.pop()) | 0; // 94af33: pop edi
        R.esi = (R.pop()) | 0; // 94af34: pop esi
        R.ebp = (R.pop()) | 0; // 94af35: pop ebp
        R.ebx = (R.pop()) | 0; // 94af36: pop ebx
        return R.ret(0); // 94af37: ret 
      default: throw new Error(`f_94ae85: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
