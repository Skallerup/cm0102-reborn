// 0x90d6b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d1b0=0t, 68d1f0=1tc, 896c60=4tc, 90e760=5c, 90e9a0=3c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90d6b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90d6b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x90d6b0:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 90d6b0: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 90d6b3: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90d6b4: mov ebx, dword ptr [esp + 0x14]
        R.push((R.ebp >>> 0)); // 90d6b8: push ebp
        R.push((R.esi >>> 0)); // 90d6b9: push esi
        R.push((R.edi >>> 0)); // 90d6ba: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 90d6bb: mov ebp, ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 90d6bd: xor edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 90d6bf: mov dword ptr [esp + 0x14], edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 90d6c3: mov dword ptr [esp + 0x18], edi
        R.esi = (((R.ebp + 0x18) | 0)) | 0; // 90d6c7: lea esi, [ebp + 0x18]
        pc = 0x90d6ca; continue;
      case 0x90d6ca:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90d6ca: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d6ce: test eax, eax
        if (!R.zf) { pc = 0x90d70f; continue; } // 90d6d0: jne 0x90d70f
        pc = 0x90d6d2; continue;
      case 0x90d6d2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d6d2: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 90d6d4: mov ecx, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90d6d7: cmp eax, ecx
        if (!R.zf) { pc = 0x90d70f; continue; } // 90d6d9: jne 0x90d70f
        pc = 0x90d6db; continue;
      case 0x90d6db:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 90d6db: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90d6df: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 90d6e3: push ecx
        R.push((R.edx >>> 0)); // 90d6e4: push edx
        R.push(0x0); // 90d6e5: push 0
        R.push(0x0); // 90d6e7: push 0
        R.push((R.edi >>> 0)); // 90d6e9: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d6ea: mov ecx, ebp
        R.call(0x90e760, { n: 5, thisEcx: false, calleeClean: true }); // 90d6ec: call 0x90e760
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90d6f1: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 90d6f5: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d6f9: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 90d6fb: push eax
        R.push((R.ecx >>> 0)); // 90d6fc: push ecx
        R.push((R.edx >>> 0)); // 90d6fd: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d6fe: mov ecx, ebp
        R.call(0x90e9a0, { n: 3, thisEcx: false, calleeClean: true }); // 90d700: call 0x90e9a0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 90d705: mov dword ptr [esp + 0x14], 1
        pc = 0x90d752; continue; // 90d70d: jmp 0x90d752
      case 0x90d70f:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90d70f: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d713: test eax, eax
        if (!R.zf) { pc = 0x90d752; continue; } // 90d715: jne 0x90d752
        pc = 0x90d717; continue;
      case 0x90d717:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d717: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 90d719: mov ecx, dword ptr [ebx + 0x20]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 90d71c: cmp eax, ecx
        if (!R.zf) { pc = 0x90d752; continue; } // 90d71e: jne 0x90d752
        pc = 0x90d720; continue;
      case 0x90d720:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 90d720: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 90d724: lea edx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 90d728: push ecx
        R.push((R.edx >>> 0)); // 90d729: push edx
        R.push(0x0); // 90d72a: push 0
        R.push(0x0); // 90d72c: push 0
        R.push((R.edi >>> 0)); // 90d72e: push edi
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d72f: mov ecx, ebp
        R.call(0x90e760, { n: 5, thisEcx: false, calleeClean: true }); // 90d731: call 0x90e760
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 90d736: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 90d73a: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d73e: mov edx, dword ptr [esi]
        R.push((R.eax >>> 0)); // 90d740: push eax
        R.push((R.ecx >>> 0)); // 90d741: push ecx
        R.push((R.edx >>> 0)); // 90d742: push edx
        R.ecx = ((R.ebp >>> 0)) | 0; // 90d743: mov ecx, ebp
        R.call(0x90e9a0, { n: 3, thisEcx: false, calleeClean: true }); // 90d745: call 0x90e9a0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 90d74a: mov dword ptr [esp + 0x18], 1
        pc = 0x90d752; continue;
      case 0x90d752:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 90d752: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 90d753: add esi, 4
        R.sub(((R.edi >>> 0) & 0xffff), 0x11, 16); // 90d756: cmp di, 0x11
        if (R.cL) { pc = 0x90d6ca; continue; } // 90d75a: jl 0x90d6ca
        pc = 0x90d760; continue;
      case 0x90d760:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 90d760: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d764: test eax, eax
        if (!R.zf) { pc = 0x90d7be; continue; } // 90d766: jne 0x90d7be
        pc = 0x90d768; continue;
      case 0x90d768:
        R.esi = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 90d768: mov esi, dword ptr [ebx + 0x1c]
        R.edi = (0x32) | 0; // 90d76b: mov edi, 0x32
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 90d770: add esi, 0xd7
        pc = 0x90d776; continue;
      case 0x90d776:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d776: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d778: test eax, eax
        if (R.zf) { pc = 0x90d7b8; continue; } // 90d77a: je 0x90d7b8
        pc = 0x90d77c; continue;
      case 0x90d77c:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90d77c: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90d782: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 90d784: cmp edx, ecx
        if (R.cL) { pc = 0x90d7b8; continue; } // 90d786: jl 0x90d7b8
        pc = 0x90d788; continue;
      case 0x90d788:
        R.edx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 90d788: mov edx, dword ptr [ebx + 0x1c]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d78b: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90d791: push 1
        R.push(0x1); // 90d793: push 1
        R.push((R.eax >>> 0)); // 90d795: push eax
        R.push((R.edx >>> 0)); // 90d796: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d797: call 0x896c60
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d79c: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 90d79e: mov ecx, dword ptr [ebx + 0x1c]
        R.push(0x1); // 90d7a1: push 1
        R.push(0x0); // 90d7a3: push 0
        R.push((R.eax >>> 0)); // 90d7a5: push eax
        R.push((R.ecx >>> 0)); // 90d7a6: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d7a7: mov ecx, dword ptr [0xde1d08]
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d7ad: call 0x896c60
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 90d7b2: mov dword ptr [esi], 0
        pc = 0x90d7b8; continue;
      case 0x90d7b8:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 90d7b8: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90d7bb: dec edi
        if (!R.zf) { pc = 0x90d776; continue; } // 90d7bc: jne 0x90d776
        pc = 0x90d7be; continue;
      case 0x90d7be:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 90d7be: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d7c2: test eax, eax
        if (!R.zf) { pc = 0x90d81c; continue; } // 90d7c4: jne 0x90d81c
        pc = 0x90d7c6; continue;
      case 0x90d7c6:
        R.esi = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 90d7c6: mov esi, dword ptr [ebx + 0x20]
        R.edi = (0x32) | 0; // 90d7c9: mov edi, 0x32
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 90d7ce: add esi, 0xd7
        pc = 0x90d7d4; continue;
      case 0x90d7d4:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d7d4: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d7d6: test eax, eax
        if (R.zf) { pc = 0x90d816; continue; } // 90d7d8: je 0x90d816
        pc = 0x90d7da; continue;
      case 0x90d7da:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 90d7da: mov edx, dword ptr [0xae2364]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 90d7e0: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 90d7e2: cmp ecx, edx
        if (R.cL) { pc = 0x90d816; continue; } // 90d7e4: jl 0x90d816
        pc = 0x90d7e6; continue;
      case 0x90d7e6:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d7e6: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 90d7ec: push 1
        R.push(0x1); // 90d7ee: push 1
        R.push((R.eax >>> 0)); // 90d7f0: push eax
        R.eax = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 90d7f1: mov eax, dword ptr [ebx + 0x20]
        R.push((R.eax >>> 0)); // 90d7f4: push eax
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d7f5: call 0x896c60
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 90d7fa: mov ecx, dword ptr [esi]
        R.edx = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 90d7fc: mov edx, dword ptr [ebx + 0x20]
        R.push(0x1); // 90d7ff: push 1
        R.push(0x0); // 90d801: push 0
        R.push((R.ecx >>> 0)); // 90d803: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 90d804: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 90d80a: push edx
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 90d80b: call 0x896c60
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 90d810: mov dword ptr [esi], 0
        pc = 0x90d816; continue;
      case 0x90d816:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 90d816: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 90d819: dec edi
        if (!R.zf) { pc = 0x90d7d4; continue; } // 90d81a: jne 0x90d7d4
        pc = 0x90d81c; continue;
      case 0x90d81c:
        R.eax = (R.m.u32(((R.ebp + 0x5e) | 0) >>> 0)) | 0; // 90d81c: mov eax, dword ptr [ebp + 0x5e]
        R.esi = (((R.ebp + 0x5c) | 0)) | 0; // 90d81f: lea esi, [ebp + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 90d822: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 90d824: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 90d827: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d82c: test eax, eax
        if (R.zf) { pc = 0x90d851; continue; } // 90d82e: je 0x90d851
        pc = 0x90d830; continue;
      case 0x90d830:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebx >>> 0), 32); // 90d830: cmp dword ptr [eax], ebx
        if (R.zf) { pc = 0x90d849; continue; } // 90d832: je 0x90d849
        pc = 0x90d834; continue;
      case 0x90d834:
        R.ecx = ((R.esi >>> 0)) | 0; // 90d834: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 90d836: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90d83b: test eax, eax
        if (!R.zf) { pc = 0x90d830; continue; } // 90d83d: jne 0x90d830
        pc = 0x90d83f; continue;
      case 0x90d83f:
        R.edi = (R.pop()) | 0; // 90d83f: pop edi
        R.esi = (R.pop()) | 0; // 90d840: pop esi
        R.ebp = (R.pop()) | 0; // 90d841: pop ebp
        R.ebx = (R.pop()) | 0; // 90d842: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90d843: add esp, 0xc
        return R.ret(1); // 90d846: ret 4
      case 0x90d849:
        R.push((R.eax >>> 0)); // 90d849: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 90d84a: mov ecx, esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 90d84c: call 0x68d1f0
        pc = 0x90d851; continue;
      case 0x90d851:
        R.edi = (R.pop()) | 0; // 90d851: pop edi
        R.esi = (R.pop()) | 0; // 90d852: pop esi
        R.ebp = (R.pop()) | 0; // 90d853: pop ebp
        R.ebx = (R.pop()) | 0; // 90d854: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 90d855: add esp, 0xc
        return R.ret(1); // 90d858: ret 4
      default: throw new Error(`f_90d6b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
