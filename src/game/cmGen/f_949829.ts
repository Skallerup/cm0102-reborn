// 0x949829 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9497d3=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_949829(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x949829;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x949829:
        R.push((R.ebp >>> 0)); // 949829: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94982a: mov ebp, esp
        R.push((R.ecx >>> 0)); // 94982c: push ecx
        R.push((R.ebx >>> 0)); // 94982d: push ebx
        R.push((R.esi >>> 0)); // 94982e: push esi
        R.esi = (R.m.u32(((0xad6d5c) | 0) >>> 0)) | 0; // 94982f: mov esi, dword ptr [0xad6d5c]
        R.push((R.edi >>> 0)); // 949835: push edi
        pc = 0x949836; continue;
      case 0x949836:
        R.sub(R.m.u32(((R.esi + 0x10) | 0) >>> 0), 0xffffffff, 32); // 949836: cmp dword ptr [esi + 0x10], -1
        if (R.zf) { pc = 0x9498d4; continue; } // 94983a: je 0x9498d4
        pc = 0x949840; continue;
      case 0x949840:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0x0, 32)); // 949840: and dword ptr [ebp - 4], 0
        R.edi = (((R.esi + 0x2010) | 0)) | 0; // 949844: lea edi, [esi + 0x2010]
        R.ebx = (0x3ff000) | 0; // 94984a: mov ebx, 0x3ff000
        pc = 0x94984f; continue;
      case 0x94984f:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), 0xf0, 32); // 94984f: cmp dword ptr [edi], 0xf0
        if (!R.zf) { pc = 0x949890; continue; } // 949855: jne 0x949890
        pc = 0x949857; continue;
      case 0x949857:
        R.eax = ((R.ebx >>> 0)) | 0; // 949857: mov eax, ebx
        R.push(0x4000); // 949859: push 0x4000
        R.eax = (R.add((R.eax >>> 0), R.m.u32(((R.esi + 0x10) | 0) >>> 0), 32)) | 0; // 94985e: add eax, dword ptr [esi + 0x10]
        R.push(0x1000); // 949861: push 0x1000
        R.push((R.eax >>> 0)); // 949866: push eax
        R.api('kernel32.dll!VirtualFree'); // 949867: call dword ptr [0x96710c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94986d: test eax, eax
        if (R.zf) { pc = 0x949890; continue; } // 94986f: je 0x949890
        pc = 0x949871; continue;
      case 0x949871:
        R.m.w32(((R.edi) | 0) >>> 0, R.logic(R.m.u32(((R.edi) | 0) >>> 0) | 0xffffffff, 32)); // 949871: or dword ptr [edi], 0xffffffff
        R.m.w32(((0xde3010) | 0) >>> 0, R.incdec(R.m.u32(((0xde3010) | 0) >>> 0), -1, 32)); // 949874: dec dword ptr [0xde3010]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 94987a: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94987d: test eax, eax
        if (R.zf) { pc = 0x949885; continue; } // 94987f: je 0x949885
        pc = 0x949881; continue;
      case 0x949881:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 949881: cmp eax, edi
        if (R.cBE) { pc = 0x949888; continue; } // 949883: jbe 0x949888
        pc = 0x949885; continue;
      case 0x949885:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 949885: mov dword ptr [esi + 0xc], edi
        pc = 0x949888; continue;
      case 0x949888:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 1, 32)); // 949888: inc dword ptr [ebp - 4]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), -1, 32)); // 94988b: dec dword ptr [ebp + 8]
        if (R.zf) { pc = 0x94989d; continue; } // 94988e: je 0x94989d
        pc = 0x949890; continue;
      case 0x949890:
        R.ebx = (R.sub((R.ebx >>> 0), 0x1000, 32)) | 0; // 949890: sub ebx, 0x1000
        R.edi = (R.sub((R.edi >>> 0), 0x8, 32)) | 0; // 949896: sub edi, 8
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 949899: test ebx, ebx
        if (!R.cL) { pc = 0x94984f; continue; } // 94989b: jge 0x94984f
        pc = 0x94989d; continue;
      case 0x94989d:
        R.sub(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 0x0, 32); // 94989d: cmp dword ptr [ebp - 4], 0
        R.ecx = ((R.esi >>> 0)) | 0; // 9498a1: mov ecx, esi
        R.esi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9498a3: mov esi, dword ptr [esi + 4]
        if (R.zf) { pc = 0x9498d4; continue; } // 9498a6: je 0x9498d4
        pc = 0x9498a8; continue;
      case 0x9498a8:
        R.sub(R.m.u32(((R.ecx + 0x18) | 0) >>> 0), 0xffffffff, 32); // 9498a8: cmp dword ptr [ecx + 0x18], -1
        if (!R.zf) { pc = 0x9498d4; continue; } // 9498ac: jne 0x9498d4
        pc = 0x9498ae; continue;
      case 0x9498ae:
        R.push(0x1); // 9498ae: push 1
        R.eax = (((R.ecx + 0x20) | 0)) | 0; // 9498b0: lea eax, [ecx + 0x20]
        R.edx = (R.pop()) | 0; // 9498b3: pop edx
        pc = 0x9498b4; continue;
      case 0x9498b4:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0xffffffff, 32); // 9498b4: cmp dword ptr [eax], -1
        if (!R.zf) { pc = 0x9498c5; continue; } // 9498b7: jne 0x9498c5
        pc = 0x9498b9; continue;
      case 0x9498b9:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 9498b9: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 9498ba: add eax, 8
        R.sub((R.edx >>> 0), 0x400, 32); // 9498bd: cmp edx, 0x400
        if (R.cL) { pc = 0x9498b4; continue; } // 9498c3: jl 0x9498b4
        pc = 0x9498c5; continue;
      case 0x9498c5:
        R.sub((R.edx >>> 0), 0x400, 32); // 9498c5: cmp edx, 0x400
        if (!R.zf) { pc = 0x9498d4; continue; } // 9498cb: jne 0x9498d4
        pc = 0x9498cd; continue;
      case 0x9498cd:
        R.push((R.ecx >>> 0)); // 9498cd: push ecx
        R.call(0x9497d3, { n: 0, thisEcx: false, calleeClean: false }); // 9498ce: call 0x9497d3
        R.ecx = (R.pop()) | 0; // 9498d3: pop ecx
        pc = 0x9498d4; continue;
      case 0x9498d4:
        R.sub((R.esi >>> 0), R.m.u32(((0xad6d5c) | 0) >>> 0), 32); // 9498d4: cmp esi, dword ptr [0xad6d5c]
        if (R.zf) { pc = 0x9498e6; continue; } // 9498da: je 0x9498e6
        pc = 0x9498dc; continue;
      case 0x9498dc:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 0x0, 32); // 9498dc: cmp dword ptr [ebp + 8], 0
        if (!R.cLE) { pc = 0x949836; continue; } // 9498e0: jg 0x949836
        pc = 0x9498e6; continue;
      case 0x9498e6:
        R.edi = (R.pop()) | 0; // 9498e6: pop edi
        R.esi = (R.pop()) | 0; // 9498e7: pop esi
        R.ebx = (R.pop()) | 0; // 9498e8: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 9498e9: leave 
        return R.ret(0); // 9498ea: ret 
      default: throw new Error(`f_949829: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
