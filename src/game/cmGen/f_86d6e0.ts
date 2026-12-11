// 0x86d6e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5ef330=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86d6e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86d6e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86d6e0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 86d6e0: mov edx, dword ptr [esp + 4]
        R.push((R.ebx >>> 0)); // 86d6e4: push ebx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 86d6e5: xor ebx, ebx
        R.push((R.ebp >>> 0)); // 86d6e7: push ebp
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 86d6e8: mov eax, dword ptr [edx + 4]
        R.push((R.esi >>> 0)); // 86d6eb: push esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86d6ec: cmp eax, ebx
        R.push((R.edi >>> 0)); // 86d6ee: push edi
        if (R.zf) { pc = 0x86d6fd; continue; } // 86d6ef: je 0x86d6fd
        pc = 0x86d6f1; continue;
      case 0x86d6f1:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d6f1: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 86d6f3: mov esi, dword ptr [0x9cfa10]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 86d6f9: cmp eax, esi
        if (R.zf) { pc = 0x86d705; continue; } // 86d6fb: je 0x86d705
        pc = 0x86d6fd; continue;
      case 0x86d6fd:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.ebx >>> 0), 32); // 86d6fd: cmp dword ptr [edx], ebx
        if (R.zf) { pc = 0x86d7ed; continue; } // 86d6ff: je 0x86d7ed
        pc = 0x86d705; continue;
      case 0x86d705:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d705: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86d707: cmp eax, ebx
        if (R.zf) { pc = 0x86d70f; continue; } // 86d709: je 0x86d70f
        pc = 0x86d70b; continue;
      case 0x86d70b:
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86d70b: mov edi, dword ptr [eax]
        pc = 0x86d712; continue; // 86d70d: jmp 0x86d712
      case 0x86d70f:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 86d70f: or edi, 0xffffffff
        pc = 0x86d712; continue;
      case 0x86d712:
        R.eax = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 86d712: mov eax, dword ptr [ecx + 8]
        R.ecx = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86d715: mov ecx, dword ptr [0xae2368]
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 86d71b: add ecx, 0x10
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 86d71e: xor ebp, ebp
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86d720: test ecx, ecx
        if (R.cLE) { pc = 0x86d7ed; continue; } // 86d722: jle 0x86d7ed
        pc = 0x86d728; continue;
      case 0x86d728:
        R.esi = (((R.eax + 0xba) | 0)) | 0; // 86d728: lea esi, [eax + 0xba]
        pc = 0x86d72e; continue;
      case 0x86d72e:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 86d72e: mov eax, dword ptr [esi + 8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86d731: cmp eax, edi
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 86d733: mov eax, dword ptr [esi + 0xc]
        if (!R.zf) { pc = 0x86d791; continue; } // 86d736: jne 0x86d791
        pc = 0x86d738; continue;
      case 0x86d738:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86d738: cmp eax, edi
        if (!R.zf) { pc = 0x86d74f; continue; } // 86d73a: jne 0x86d74f
        pc = 0x86d73c; continue;
      case 0x86d73c:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 86d73c: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d73f: mov ecx, dword ptr [esi]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 86d741: add ecx, eax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0xffffffff); // 86d743: mov dword ptr [esi + 0xc], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 86d74a: mov dword ptr [esi], ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 86d74c: mov dword ptr [esi + 4], ebx
        pc = 0x86d74f; continue;
      case 0x86d74f:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d74f: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86d751: cmp eax, ebx
        if (R.zf) { pc = 0x86d786; continue; } // 86d753: je 0x86d786
        pc = 0x86d755; continue;
      case 0x86d755:
        R.sub(R.m.u8(((R.eax + 0x11c) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 86d755: cmp byte ptr [eax + 0x11c], bl
        if (R.zf) { pc = 0x86d786; continue; } // 86d75b: je 0x86d786
        pc = 0x86d75d; continue;
      case 0x86d75d:
        R.eax = (R.m.u32(((R.esi + -0x34) | 0) >>> 0)) | 0; // 86d75d: mov eax, dword ptr [esi - 0x34]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86d760: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 86d762: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86d763: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d769: lea edx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 86d76c: push edi
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 86d76d: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 86d770: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 86d773: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((0xb5ded8) | 0) >>> 0)) | 0; // 86d776: mov ecx, dword ptr [0xb5ded8]
        R.push((R.edx >>> 0)); // 86d77c: push edx
        R.call(0x5ef330, { n: 3, thisEcx: false, calleeClean: true }); // 86d77d: call 0x5ef330
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d782: mov edx, dword ptr [esp + 0x14]
        pc = 0x86d786; continue;
      case 0x86d786:
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 86d786: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0xffffffff); // 86d788: mov dword ptr [esi + 8], 0xffffffff
        pc = 0x86d7d6; continue; // 86d78f: jmp 0x86d7d6
      case 0x86d791:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86d791: cmp eax, edi
        if (!R.zf) { pc = 0x86d7d6; continue; } // 86d793: jne 0x86d7d6
        pc = 0x86d795; continue;
      case 0x86d795:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 86d795: mov eax, dword ptr [edx]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 86d797: cmp eax, ebx
        if (R.zf) { pc = 0x86d7cc; continue; } // 86d799: je 0x86d7cc
        pc = 0x86d79b; continue;
      case 0x86d79b:
        R.sub(R.m.u8(((R.eax + 0x11c) | 0) >>> 0), ((R.ebx >>> 0) & 0xff), 8); // 86d79b: cmp byte ptr [eax + 0x11c], bl
        if (R.zf) { pc = 0x86d7cc; continue; } // 86d7a1: je 0x86d7cc
        pc = 0x86d7a3; continue;
      case 0x86d7a3:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 86d7a3: mov eax, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 86d7a6: push eax
        R.eax = (R.m.u32(((R.esi + -0x34) | 0) >>> 0)) | 0; // 86d7a7: mov eax, dword ptr [esi - 0x34]
        R.push((R.edi >>> 0)); // 86d7aa: push edi
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d7ab: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 86d7ae: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 86d7b1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 86d7b4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 86d7b9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 86d7bc: push ecx
        R.ecx = (R.m.u32(((0xb5ded8) | 0) >>> 0)) | 0; // 86d7bd: mov ecx, dword ptr [0xb5ded8]
        R.call(0x5ef330, { n: 3, thisEcx: false, calleeClean: true }); // 86d7c3: call 0x5ef330
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 86d7c8: mov edx, dword ptr [esp + 0x14]
        pc = 0x86d7cc; continue;
      case 0x86d7cc:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 86d7cc: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0xffffffff); // 86d7cf: mov dword ptr [esi + 0xc], 0xffffffff
        pc = 0x86d7d6; continue;
      case 0x86d7d6:
        R.eax = (R.m.u32(((0xae2368) | 0) >>> 0)) | 0; // 86d7d6: mov eax, dword ptr [0xae2368]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 86d7db: inc ebp
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 86d7dc: add eax, 0x10
        R.esi = (R.add((R.esi >>> 0), 0xd2, 32)) | 0; // 86d7df: add esi, 0xd2
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 86d7e5: cmp ebp, eax
        if (R.cL) { pc = 0x86d72e; continue; } // 86d7e7: jl 0x86d72e
        pc = 0x86d7ed; continue;
      case 0x86d7ed:
        R.edi = (R.pop()) | 0; // 86d7ed: pop edi
        R.esi = (R.pop()) | 0; // 86d7ee: pop esi
        R.ebp = (R.pop()) | 0; // 86d7ef: pop ebp
        R.ebx = (R.pop()) | 0; // 86d7f0: pop ebx
        return R.ret(1); // 86d7f1: ret 4
      default: throw new Error(`f_86d6e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
