// 0x94968f – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94a640=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94968f(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94968f;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94968f:
        R.sub(R.m.u32(((0xad6d68) | 0) >>> 0), 0xffffffff, 32); // 94968f: cmp dword ptr [0xad6d68], -1
        R.push((R.ebx >>> 0)); // 949696: push ebx
        R.push((R.ebp >>> 0)); // 949697: push ebp
        R.push((R.esi >>> 0)); // 949698: push esi
        R.push((R.edi >>> 0)); // 949699: push edi
        if (!R.zf) { pc = 0x9496a3; continue; } // 94969a: jne 0x9496a3
        pc = 0x94969c; continue;
      case 0x94969c:
        R.esi = (0xad6d58) | 0; // 94969c: mov esi, 0xad6d58
        pc = 0x9496c0; continue; // 9496a1: jmp 0x9496c0
      case 0x9496a3:
        R.push(0x2020); // 9496a3: push 0x2020
        R.push(0x0); // 9496a8: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 9496aa: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapAlloc'); // 9496b0: call dword ptr [0x967154]
        R.esi = ((R.eax >>> 0)) | 0; // 9496b6: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 9496b8: test esi, esi
        if (R.zf) { pc = 0x9497cc; continue; } // 9496ba: je 0x9497cc
        pc = 0x9496c0; continue;
      case 0x9496c0:
        R.ebp = (0x585f48) | 0; // 9496c0: mov ebp, dword ptr [0x967108]
        R.push(0x4); // 9496c6: push 4
        R.push(0x2000); // 9496c8: push 0x2000
        R.push(0x400000); // 9496cd: push 0x400000
        R.push(0x0); // 9496d2: push 0
        R.callInd((R.ebp >>> 0)); // 9496d4: call ebp
        R.edi = ((R.eax >>> 0)) | 0; // 9496d6: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9496d8: test edi, edi
        if (R.zf) { pc = 0x9497b5; continue; } // 9496da: je 0x9497b5
        pc = 0x9496e0; continue;
      case 0x9496e0:
        R.push(0x4); // 9496e0: push 4
        R.ebx = (0x10000) | 0; // 9496e2: mov ebx, 0x10000
        R.push(0x1000); // 9496e7: push 0x1000
        R.push((R.ebx >>> 0)); // 9496ec: push ebx
        R.push((R.edi >>> 0)); // 9496ed: push edi
        R.callInd((R.ebp >>> 0)); // 9496ee: call ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9496f0: test eax, eax
        if (R.zf) { pc = 0x9497a7; continue; } // 9496f2: je 0x9497a7
        pc = 0x9496f8; continue;
      case 0x9496f8:
        R.eax = (0xad6d58) | 0; // 9496f8: mov eax, 0xad6d58
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 9496fd: cmp esi, eax
        if (!R.zf) { pc = 0x94971f; continue; } // 9496ff: jne 0x94971f
        pc = 0x949701; continue;
      case 0x949701:
        R.sub(R.m.u32(((0xad6d58) | 0) >>> 0), 0x0, 32); // 949701: cmp dword ptr [0xad6d58], 0
        if (!R.zf) { pc = 0x94970f; continue; } // 949708: jne 0x94970f
        pc = 0x94970a; continue;
      case 0x94970a:
        R.m.w32(((0xad6d58) | 0) >>> 0, (R.eax >>> 0)); // 94970a: mov dword ptr [0xad6d58], eax
        pc = 0x94970f; continue;
      case 0x94970f:
        R.sub(R.m.u32(((0xad6d5c) | 0) >>> 0), 0x0, 32); // 94970f: cmp dword ptr [0xad6d5c], 0
        if (!R.zf) { pc = 0x949734; continue; } // 949716: jne 0x949734
        pc = 0x949718; continue;
      case 0x949718:
        R.m.w32(((0xad6d5c) | 0) >>> 0, (R.eax >>> 0)); // 949718: mov dword ptr [0xad6d5c], eax
        pc = 0x949734; continue; // 94971d: jmp 0x949734
      case 0x94971f:
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 94971f: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((0xad6d5c) | 0) >>> 0)) | 0; // 949721: mov eax, dword ptr [0xad6d5c]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 949726: mov dword ptr [esi + 4], eax
        R.m.w32(((0xad6d5c) | 0) >>> 0, (R.esi >>> 0)); // 949729: mov dword ptr [0xad6d5c], esi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 94972f: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 949732: mov dword ptr [eax], esi
        pc = 0x949734; continue;
      case 0x949734:
        R.eax = (((R.edi + 0x400000) | 0)) | 0; // 949734: lea eax, [edi + 0x400000]
        R.ecx = (((R.esi + 0x98) | 0)) | 0; // 94973a: lea ecx, [esi + 0x98]
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 949740: mov dword ptr [esi + 0x14], eax
        R.eax = (((R.esi + 0x18) | 0)) | 0; // 949743: lea eax, [esi + 0x18]
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 949746: mov dword ptr [esi + 0xc], ecx
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 949749: mov dword ptr [esi + 0x10], edi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 94974c: mov dword ptr [esi + 8], eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 94974f: xor ebp, ebp
        R.ecx = (0xf1) | 0; // 949751: mov ecx, 0xf1
        pc = 0x949756; continue;
      case 0x949756:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 949756: xor edx, edx
        R.sub((R.ebp >>> 0), 0x10, 32); // 949758: cmp ebp, 0x10
        R.edx = ((R.edx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 94975b: setge dl
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 94975e: dec edx
        R.edx = (R.logic((R.edx >>> 0) & (R.ecx >>> 0), 32)) | 0; // 94975f: and edx, ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 949761: dec edx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 949762: inc ebp
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 949763: mov dword ptr [eax], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 949765: mov dword ptr [eax + 4], ecx
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 949768: add eax, 8
        R.sub((R.ebp >>> 0), 0x400, 32); // 94976b: cmp ebp, 0x400
        if (R.cL) { pc = 0x949756; continue; } // 949771: jl 0x949756
        pc = 0x949773; continue;
      case 0x949773:
        R.push((R.ebx >>> 0)); // 949773: push ebx
        R.push(0x0); // 949774: push 0
        R.push((R.edi >>> 0)); // 949776: push edi
        R.call(0x94a640, { n: 3, thisEcx: false, calleeClean: false }); // 949777: call 0x94a640
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94977c: add esp, 0xc
        pc = 0x94977f; continue;
      case 0x94977f:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 94977f: mov eax, dword ptr [esi + 0x10]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 949782: add eax, ebx
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 949784: cmp edi, eax
        if (!R.cf) { pc = 0x9497a3; continue; } // 949786: jae 0x9497a3
        pc = 0x949788; continue;
      case 0x949788:
        R.m.w8(((R.edi + 0xf8) | 0) >>> 0, R.logic(R.m.u8(((R.edi + 0xf8) | 0) >>> 0) | 0xff, 8)); // 949788: or byte ptr [edi + 0xf8], 0xff
        R.eax = (((R.edi + 0x8) | 0)) | 0; // 94978f: lea eax, [edi + 8]
        R.m.w32(((R.edi) | 0) >>> 0, (R.eax >>> 0)); // 949792: mov dword ptr [edi], eax
        R.m.w32(((R.edi + 0x4) | 0) >>> 0, 0xf0); // 949794: mov dword ptr [edi + 4], 0xf0
        R.edi = (R.add((R.edi >>> 0), 0x1000, 32)) | 0; // 94979b: add edi, 0x1000
        pc = 0x94977f; continue; // 9497a1: jmp 0x94977f
      case 0x9497a3:
        R.eax = ((R.esi >>> 0)) | 0; // 9497a3: mov eax, esi
        pc = 0x9497ce; continue; // 9497a5: jmp 0x9497ce
      case 0x9497a7:
        R.push(0x8000); // 9497a7: push 0x8000
        R.push(0x0); // 9497ac: push 0
        R.push((R.edi >>> 0)); // 9497ae: push edi
        R.api('kernel32.dll!VirtualFree'); // 9497af: call dword ptr [0x96710c]
        pc = 0x9497b5; continue;
      case 0x9497b5:
        R.sub((R.esi >>> 0), 0xad6d58, 32); // 9497b5: cmp esi, 0xad6d58
        if (R.zf) { pc = 0x9497cc; continue; } // 9497bb: je 0x9497cc
        pc = 0x9497bd; continue;
      case 0x9497bd:
        R.push((R.esi >>> 0)); // 9497bd: push esi
        R.push(0x0); // 9497be: push 0
        R.push(R.m.u32(((0xde4400) | 0) >>> 0)); // 9497c0: push dword ptr [0xde4400]
        R.api('kernel32.dll!HeapFree'); // 9497c6: call dword ptr [0x96715c]
        pc = 0x9497cc; continue;
      case 0x9497cc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9497cc: xor eax, eax
        pc = 0x9497ce; continue;
      case 0x9497ce:
        R.edi = (R.pop()) | 0; // 9497ce: pop edi
        R.esi = (R.pop()) | 0; // 9497cf: pop esi
        R.ebp = (R.pop()) | 0; // 9497d0: pop ebp
        R.ebx = (R.pop()) | 0; // 9497d1: pop ebx
        return R.ret(0); // 9497d2: ret 
      default: throw new Error(`f_94968f: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
