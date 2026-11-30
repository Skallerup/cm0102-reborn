// 0x62e700 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58e340=3tc, 5e8290=9, 600a50=5, 630ee0=5tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62e700(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62e700;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x62e700:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 62e700: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 62e706: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 62e707: mov ebx, dword ptr [esp + 0x208]
        R.push((R.edi >>> 0)); // 62e70e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 62e70f: mov edi, ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 62e711: test ebx, ebx
        if (!R.zf) { pc = 0x62e77c; continue; } // 62e713: jne 0x62e77c
        pc = 0x62e715; continue;
      case 0x62e715:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 62e715: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 62e719: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 62e720: push eax
        R.push((R.ecx >>> 0)); // 62e721: push ecx
        R.push((R.ebx >>> 0)); // 62e722: push ebx
        R.push((R.ebx >>> 0)); // 62e723: push ebx
        R.push(0x9e7f28); // 62e724: push 0x9e7f28
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 62e729: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62e72e: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 62e731: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 62e735: lea eax, [esp + 0x108]
        R.push(0xc87); // 62e73c: push 0xc87
        R.push((R.edx >>> 0)); // 62e741: push edx
        R.push((R.eax >>> 0)); // 62e742: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 62e743: call 0x90d130
        R.push((R.eax >>> 0)); // 62e748: push eax
        R.push(0x9870e8); // 62e749: push 0x9870e8
        R.push(0xae24d0); // 62e74e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 62e753: call 0x944c9f
        R.push((R.ebx >>> 0)); // 62e758: push ebx
        R.push(0xae24d0); // 62e759: push 0xae24d0
        R.push(0x9870e0); // 62e75e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 62e763: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 62e768: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 62e76b: mov dword ptr [0xb67a34], ebx
        R.edi = (R.pop()) | 0; // 62e771: pop edi
        R.ebx = (R.pop()) | 0; // 62e772: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 62e773: add esp, 0x200
        return R.ret(2); // 62e779: ret 8
      case 0x62e77c:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62e77c: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62e77e: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62e784: cmp eax, ecx
        if (!R.cL) { pc = 0x62e811; continue; } // 62e786: jge 0x62e811
        pc = 0x62e78c; continue;
      case 0x62e78c:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62e78c: mov edx, dword ptr [edi]
        R.ecx = ((R.eax >>> 0)) | 0; // 62e78e: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 62e790: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e793: sub ecx, eax
        R.eax = (R.m.u32(((R.ecx + R.edx + 0xe) | 0) >>> 0)) | 0; // 62e795: mov eax, dword ptr [ecx + edx + 0xe]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 62e799: add ecx, edx
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 62e79b: cmp eax, -1
        if (R.zf) { pc = 0x62e811; continue; } // 62e79e: je 0x62e811
        pc = 0x62e7a0; continue;
      case 0x62e7a0:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 62e7a0: mov edx, dword ptr [edi + 4]
        R.push((R.esi >>> 0)); // 62e7a3: push esi
        R.esi = (((R.eax + R.eax * 2) | 0)) | 0; // 62e7a4: lea esi, [eax + eax*2]
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 62e7a7: shl esi, 4
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 62e7aa: add esi, edx
        R.sub(R.m.u8(((R.esi) | 0) >>> 0), 0x51, 8); // 62e7ac: cmp byte ptr [esi], 0x51
        if (R.zf) { pc = 0x62e7c2; continue; } // 62e7af: je 0x62e7c2
        pc = 0x62e7b1; continue;
      case 0x62e7b1:
        R.eax = (((R.ecx + 0x18) | 0)) | 0; // 62e7b1: lea eax, [ecx + 0x18]
        R.push((R.esi >>> 0)); // 62e7b4: push esi
        R.ecx = (R.add((R.ecx >>> 0), 0x14, 32)) | 0; // 62e7b5: add ecx, 0x14
        R.push((R.eax >>> 0)); // 62e7b8: push eax
        R.push((R.ecx >>> 0)); // 62e7b9: push ecx
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 62e7ba: mov ecx, dword ptr [edi + 0xc]
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 62e7bd: call 0x58e340
        pc = 0x62e7c2; continue;
      case 0x62e7c2:
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 62e7c2: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e7c9: test eax, eax
        if (R.zf) { pc = 0x62e7fa; continue; } // 62e7cb: je 0x62e7fa
        pc = 0x62e7cd; continue;
      case 0x62e7cd:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 62e7cd: mov eax, dword ptr [ebx + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e7d0: test eax, eax
        if (R.zf) { pc = 0x62e7fa; continue; } // 62e7d2: je 0x62e7fa
        pc = 0x62e7d4; continue;
      case 0x62e7d4:
        R.push(0x0); // 62e7d4: push 0
        R.push(0x0); // 62e7d6: push 0
        R.push(0x1); // 62e7d8: push 1
        R.push(0x0); // 62e7da: push 0
        R.push((R.eax >>> 0)); // 62e7dc: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 62e7dd: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 62e7e2: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62e7e5: test eax, eax
        if (R.zf) { pc = 0x62e7fa; continue; } // 62e7e7: je 0x62e7fa
        pc = 0x62e7e9; continue;
      case 0x62e7e9:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62e7e9: mov cl, byte ptr [esi]
        R.push(0x0); // 62e7eb: push 0
        R.push(0x0); // 62e7ed: push 0
        R.push((R.ecx >>> 0)); // 62e7ef: push ecx
        R.push(0x1); // 62e7f0: push 1
        R.push((R.ebx >>> 0)); // 62e7f2: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 62e7f3: mov ecx, edi
        R.call(0x630ee0, { n: 5, thisEcx: true, calleeClean: true }); // 62e7f5: call 0x630ee0
        pc = 0x62e7fa; continue;
      case 0x62e7fa:
        R.m.w8(((R.esi) | 0) >>> 0, 0xff); // 62e7fa: mov byte ptr [esi], 0xff
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 62e7fd: mov eax, dword ptr [ebx]
        R.edx = ((R.eax >>> 0)) | 0; // 62e7ff: mov edx, eax
        R.esi = (R.pop()) | 0; // 62e801: pop esi
        R.edx = (R.shl((R.edx >>> 0), 0x5, 32)) | 0; // 62e802: shl edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62e805: sub edx, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 62e807: mov eax, dword ptr [edi]
        R.m.w32(((R.edx + R.eax + 0xe) | 0) >>> 0, 0xffffffff); // 62e809: mov dword ptr [edx + eax + 0xe], 0xffffffff
        pc = 0x62e811; continue;
      case 0x62e811:
        R.edi = (R.pop()) | 0; // 62e811: pop edi
        R.ebx = (R.pop()) | 0; // 62e812: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 62e813: add esp, 0x200
        return R.ret(2); // 62e819: ret 8
      default: throw new Error(`f_62e700: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
