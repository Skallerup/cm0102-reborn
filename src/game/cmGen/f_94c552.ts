// 0x94c552 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b2a0=0, 94fded=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94c552(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94c552;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94c552:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 94c552: mov eax, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 94c556: push ebx
        R.sub((R.eax >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94c557: cmp eax, dword ptr [0xde43e0]
        R.push((R.esi >>> 0)); // 94c55d: push esi
        R.push((R.edi >>> 0)); // 94c55e: push edi
        if (!R.cf) { pc = 0x94c5d4; continue; } // 94c55f: jae 0x94c5d4
        pc = 0x94c561; continue;
      case 0x94c561:
        R.ecx = ((R.eax >>> 0)) | 0; // 94c561: mov ecx, eax
        R.esi = ((R.eax >>> 0)) | 0; // 94c563: mov esi, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x5, 32)) | 0; // 94c565: sar ecx, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 94c568: and esi, 0x1f
        R.edi = (((R.ecx * 4 + 0xde42e0) | 0)) | 0; // 94c56b: lea edi, [ecx*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94c572: shl esi, 3
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94c575: mov ecx, dword ptr [edi]
        R.logic(R.m.u8(((R.ecx + R.esi + 0x4) | 0) >>> 0) & 0x1, 8); // 94c577: test byte ptr [ecx + esi + 4], 1
        if (R.zf) { pc = 0x94c5d4; continue; } // 94c57c: je 0x94c5d4
        pc = 0x94c57e; continue;
      case 0x94c57e:
        R.push((R.eax >>> 0)); // 94c57e: push eax
        R.call(0x94fded, { n: 0, thisEcx: false, calleeClean: false }); // 94c57f: call 0x94fded
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 94c584: cmp eax, -1
        R.ecx = (R.pop()) | 0; // 94c587: pop ecx
        if (!R.zf) { pc = 0x94c596; continue; } // 94c588: jne 0x94c596
        pc = 0x94c58a; continue;
      case 0x94c58a:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94c58a: mov dword ptr [0xde2f8c], 9
        pc = 0x94c5e5; continue; // 94c594: jmp 0x94c5e5
      case 0x94c596:
        R.push(R.m.u32(((R.esp + 0x18) | 0) >>> 0)); // 94c596: push dword ptr [esp + 0x18]
        R.push(0x0); // 94c59a: push 0
        R.push(R.m.u32(((R.esp + 0x1c) | 0) >>> 0)); // 94c59c: push dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 94c5a0: push eax
        R.api('kernel32.dll!SetFilePointer'); // 94c5a1: call dword ptr [0x9670a0]
        R.ebx = ((R.eax >>> 0)) | 0; // 94c5a7: mov ebx, eax
        R.sub((R.ebx >>> 0), 0xffffffff, 32); // 94c5a9: cmp ebx, -1
        if (!R.zf) { pc = 0x94c5b6; continue; } // 94c5ac: jne 0x94c5b6
        pc = 0x94c5ae; continue;
      case 0x94c5ae:
        R.api('kernel32.dll!GetLastError'); // 94c5ae: call dword ptr [0x9670e8]
        pc = 0x94c5b8; continue; // 94c5b4: jmp 0x94c5b8
      case 0x94c5b6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94c5b6: xor eax, eax
        pc = 0x94c5b8; continue;
      case 0x94c5b8:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94c5b8: test eax, eax
        if (R.zf) { pc = 0x94c5c5; continue; } // 94c5ba: je 0x94c5c5
        pc = 0x94c5bc; continue;
      case 0x94c5bc:
        R.push((R.eax >>> 0)); // 94c5bc: push eax
        R.call(0x94b2a0, { n: 0, thisEcx: false, calleeClean: false }); // 94c5bd: call 0x94b2a0
        R.ecx = (R.pop()) | 0; // 94c5c2: pop ecx
        pc = 0x94c5e5; continue; // 94c5c3: jmp 0x94c5e5
      case 0x94c5c5:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94c5c5: mov eax, dword ptr [edi]
        R.m.w8(((R.eax + R.esi + 0x4) | 0) >>> 0, R.logic(R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0) & 0xfd, 8)); // 94c5c7: and byte ptr [eax + esi + 4], 0xfd
        R.eax = (((R.eax + R.esi + 0x4) | 0)) | 0; // 94c5cc: lea eax, [eax + esi + 4]
        R.eax = ((R.ebx >>> 0)) | 0; // 94c5d0: mov eax, ebx
        pc = 0x94c5e8; continue; // 94c5d2: jmp 0x94c5e8
      case 0x94c5d4:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94c5d4: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94c5db: mov dword ptr [0xde2f8c], 9
        pc = 0x94c5e5; continue;
      case 0x94c5e5:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94c5e5: or eax, 0xffffffff
        pc = 0x94c5e8; continue;
      case 0x94c5e8:
        R.edi = (R.pop()) | 0; // 94c5e8: pop edi
        R.esi = (R.pop()) | 0; // 94c5e9: pop esi
        R.ebx = (R.pop()) | 0; // 94c5ea: pop ebx
        return R.ret(0); // 94c5eb: ret 
      default: throw new Error(`f_94c552: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
