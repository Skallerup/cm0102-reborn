// 0x540080 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 90c1d0=4t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540080(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540080;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x540080:
        R.esp = (R.sub((R.esp >>> 0), 0xfa0, 32)) | 0; // 540080: sub esp, 0xfa0
        R.eax = (R.m.u32(((R.esp + 0xfa4) | 0) >>> 0)) | 0; // 540086: mov eax, dword ptr [esp + 0xfa4]
        R.ecx = (R.m.u32(((R.esp + 0xfa8) | 0) >>> 0)) | 0; // 54008d: mov ecx, dword ptr [esp + 0xfa8]
        R.push((R.esi >>> 0)); // 540094: push esi
        R.push((R.edi >>> 0)); // 540095: push edi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 540096: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 540098: mov edx, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54009a: test eax, eax
        R.m.w8(((R.esp + 0x7d8) | 0) >>> 0, 0x0); // 54009c: mov byte ptr [esp + 0x7d8], 0
        if (R.zf) { pc = 0x5400d3; continue; } // 5400a4: je 0x5400d3
        pc = 0x5400a6; continue;
      case 0x5400a6:
        R.edi = (((R.eax + 0x38) | 0)) | 0; // 5400a6: lea edi, [eax + 0x38]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5400a9: test edi, edi
        if (R.zf) { pc = 0x5400d3; continue; } // 5400ab: je 0x5400d3
        pc = 0x5400ad; continue;
      case 0x5400ad:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5400ad: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5400b0: xor eax, eax
        R.str('repne scasb'); // 5400b2: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5400b4: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5400b6: sub edi, ecx
        R.push((R.ebp >>> 0)); // 5400b8: push ebp
        R.ebp = (((R.esp + 0x7dc) | 0)) | 0; // 5400b9: lea ebp, [esp + 0x7dc]
        R.eax = ((R.ecx >>> 0)) | 0; // 5400c0: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5400c2: mov esi, edi
        R.edi = ((R.ebp >>> 0)) | 0; // 5400c4: mov edi, ebp
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5400c6: shr ecx, 2
        R.str('rep movsd'); // 5400c9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5400cb: mov ecx, eax
        R.ebp = (R.pop()) | 0; // 5400cd: pop ebp
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5400ce: and ecx, 3
        R.str('rep movsb'); // 5400d1: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x5400d3; continue;
      case 0x5400d3:
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5400d3: test edx, edx
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, 0x0); // 5400d5: mov byte ptr [esp + 8], 0
        if (R.zf) { pc = 0x540104; continue; } // 5400da: je 0x540104
        pc = 0x5400dc; continue;
      case 0x5400dc:
        R.edi = (((R.edx + 0x38) | 0)) | 0; // 5400dc: lea edi, [edx + 0x38]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5400df: test edi, edi
        if (R.zf) { pc = 0x540104; continue; } // 5400e1: je 0x540104
        pc = 0x5400e3; continue;
      case 0x5400e3:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5400e3: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5400e6: xor eax, eax
        R.str('repne scasb'); // 5400e8: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5400ea: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5400ec: sub edi, ecx
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5400ee: lea edx, [esp + 8]
        R.eax = ((R.ecx >>> 0)) | 0; // 5400f2: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5400f4: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5400f6: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5400f8: shr ecx, 2
        R.str('rep movsd'); // 5400fb: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5400fd: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5400ff: and ecx, 3
        R.str('rep movsb'); // 540102: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x540104; continue;
      case 0x540104:
        R.push(0x0); // 540104: push 0
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 540106: lea ecx, [esp + 0xc]
        R.push(0x1); // 54010a: push 1
        R.edx = (((R.esp + 0x7e0) | 0)) | 0; // 54010c: lea edx, [esp + 0x7e0]
        R.push((R.ecx >>> 0)); // 540113: push ecx
        R.push((R.edx >>> 0)); // 540114: push edx
        R.call(0x90c1d0, { n: 4, thisEcx: true, calleeClean: false }); // 540115: call 0x90c1d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 54011a: add esp, 0x10
        R.edi = (R.pop()) | 0; // 54011d: pop edi
        R.esi = (R.pop()) | 0; // 54011e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xfa0, 32)) | 0; // 54011f: add esp, 0xfa0
        return R.ret(0); // 540125: ret 
      default: throw new Error(`f_540080: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
