// 0x94b5d6 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 94b2a0=0, 94c552=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94b5d6(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94b5d6;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94b5d6:
        R.push((R.ebp >>> 0)); // 94b5d6: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94b5d7: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x414, 32)) | 0; // 94b5d9: sub esp, 0x414
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94b5df: mov ecx, dword ptr [ebp + 8]
        R.push((R.ebx >>> 0)); // 94b5e2: push ebx
        R.sub((R.ecx >>> 0), R.m.u32(((0xde43e0) | 0) >>> 0), 32); // 94b5e3: cmp ecx, dword ptr [0xde43e0]
        R.push((R.esi >>> 0)); // 94b5e9: push esi
        R.push((R.edi >>> 0)); // 94b5ea: push edi
        if (!R.cf) { pc = 0x94b76a; continue; } // 94b5eb: jae 0x94b76a
        pc = 0x94b5f1; continue;
      case 0x94b5f1:
        R.eax = ((R.ecx >>> 0)) | 0; // 94b5f1: mov eax, ecx
        R.esi = ((R.ecx >>> 0)) | 0; // 94b5f3: mov esi, ecx
        R.eax = (R.sar((R.eax >>> 0), 0x5, 32)) | 0; // 94b5f5: sar eax, 5
        R.esi = (R.logic((R.esi >>> 0) & 0x1f, 32)) | 0; // 94b5f8: and esi, 0x1f
        R.ebx = (((R.eax * 4 + 0xde42e0) | 0)) | 0; // 94b5fb: lea ebx, [eax*4 + 0xde42e0]
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94b602: shl esi, 3
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b605: mov eax, dword ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b607: mov al, byte ptr [eax + esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 94b60b: test al, 1
        if (R.zf) { pc = 0x94b76a; continue; } // 94b60d: je 0x94b76a
        pc = 0x94b613; continue;
      case 0x94b613:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 94b613: xor edi, edi
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.edi >>> 0), 32); // 94b615: cmp dword ptr [ebp + 0x10], edi
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.edi >>> 0)); // 94b618: mov dword ptr [ebp - 8], edi
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, (R.edi >>> 0)); // 94b61b: mov dword ptr [ebp - 0x10], edi
        if (!R.zf) { pc = 0x94b627; continue; } // 94b61e: jne 0x94b627
        pc = 0x94b620; continue;
      case 0x94b620:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94b620: xor eax, eax
        pc = 0x94b77e; continue; // 94b622: jmp 0x94b77e
      case 0x94b627:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 94b627: test al, 0x20
        if (R.zf) { pc = 0x94b637; continue; } // 94b629: je 0x94b637
        pc = 0x94b62b; continue;
      case 0x94b62b:
        R.push(0x2); // 94b62b: push 2
        R.push((R.edi >>> 0)); // 94b62d: push edi
        R.push((R.ecx >>> 0)); // 94b62e: push ecx
        R.call(0x94c552, { n: 3, thisEcx: false, calleeClean: false }); // 94b62f: call 0x94c552
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94b634: add esp, 0xc
        pc = 0x94b637; continue;
      case 0x94b637:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b637: mov eax, dword ptr [ebx]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 94b639: add eax, esi
        R.logic(R.m.u8(((R.eax + 0x4) | 0) >>> 0) & 0x80, 8); // 94b63b: test byte ptr [eax + 4], 0x80
        if (R.zf) { pc = 0x94b706; continue; } // 94b63f: je 0x94b706
        pc = 0x94b645; continue;
      case 0x94b645:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94b645: mov eax, dword ptr [ebp + 0xc]
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), (R.edi >>> 0), 32); // 94b648: cmp dword ptr [ebp + 0x10], edi
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 94b64b: mov dword ptr [ebp - 4], eax
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 94b64e: mov dword ptr [ebp + 8], edi
        if (R.cBE) { pc = 0x94b73e; continue; } // 94b651: jbe 0x94b73e
        pc = 0x94b657; continue;
      case 0x94b657:
        R.eax = (((R.ebp + -0x414) | 0)) | 0; // 94b657: lea eax, [ebp - 0x414]
        pc = 0x94b65d; continue;
      case 0x94b65d:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 94b65d: mov ecx, dword ptr [ebp - 4]
        R.ecx = (R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32)) | 0; // 94b660: sub ecx, dword ptr [ebp + 0xc]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 32); // 94b663: cmp ecx, dword ptr [ebp + 0x10]
        if (!R.cf) { pc = 0x94b691; continue; } // 94b666: jae 0x94b691
        pc = 0x94b668; continue;
      case 0x94b668:
        R.ecx = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 94b668: mov ecx, dword ptr [ebp - 4]
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 1, 32)); // 94b66b: inc dword ptr [ebp - 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94b66e: mov cl, byte ptr [ecx]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 94b670: cmp cl, 0xa
        if (!R.zf) { pc = 0x94b67c; continue; } // 94b673: jne 0x94b67c
        pc = 0x94b675; continue;
      case 0x94b675:
        R.m.w32(((R.ebp + -0x10) | 0) >>> 0, R.incdec(R.m.u32(((R.ebp + -0x10) | 0) >>> 0), 1, 32)); // 94b675: inc dword ptr [ebp - 0x10]
        R.m.w8(((R.eax) | 0) >>> 0, 0xd); // 94b678: mov byte ptr [eax], 0xd
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94b67b: inc eax
        pc = 0x94b67c; continue;
      case 0x94b67c:
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94b67c: mov byte ptr [eax], cl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94b67e: inc eax
        R.ecx = ((R.eax >>> 0)) | 0; // 94b67f: mov ecx, eax
        R.edx = (((R.ebp + -0x414) | 0)) | 0; // 94b681: lea edx, [ebp - 0x414]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 94b687: sub ecx, edx
        R.sub((R.ecx >>> 0), 0x400, 32); // 94b689: cmp ecx, 0x400
        if (R.cL) { pc = 0x94b65d; continue; } // 94b68f: jl 0x94b65d
        pc = 0x94b691; continue;
      case 0x94b691:
        R.edi = ((R.eax >>> 0)) | 0; // 94b691: mov edi, eax
        R.eax = (((R.ebp + -0x414) | 0)) | 0; // 94b693: lea eax, [ebp - 0x414]
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 94b699: sub edi, eax
        R.eax = (((R.ebp + -0xc) | 0)) | 0; // 94b69b: lea eax, [ebp - 0xc]
        R.push(0x0); // 94b69e: push 0
        R.push((R.eax >>> 0)); // 94b6a0: push eax
        R.eax = (((R.ebp + -0x414) | 0)) | 0; // 94b6a1: lea eax, [ebp - 0x414]
        R.push((R.edi >>> 0)); // 94b6a7: push edi
        R.push((R.eax >>> 0)); // 94b6a8: push eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b6a9: mov eax, dword ptr [ebx]
        R.push(R.m.u32(((R.eax + R.esi) | 0) >>> 0)); // 94b6ab: push dword ptr [eax + esi]
        R.api('kernel32.dll!WriteFile'); // 94b6ae: call dword ptr [0x9670e0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b6b4: test eax, eax
        if (R.zf) { pc = 0x94b6fb; continue; } // 94b6b6: je 0x94b6fb
        pc = 0x94b6b8; continue;
      case 0x94b6b8:
        R.eax = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 94b6b8: mov eax, dword ptr [ebp - 0xc]
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, R.add(R.m.u32(((R.ebp + -0x8) | 0) >>> 0), (R.eax >>> 0), 32)); // 94b6bb: add dword ptr [ebp - 8], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 94b6be: cmp eax, edi
        if (R.cL) { pc = 0x94b6cd; continue; } // 94b6c0: jl 0x94b6cd
        pc = 0x94b6c2; continue;
      case 0x94b6c2:
        R.eax = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 94b6c2: mov eax, dword ptr [ebp - 4]
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0xc) | 0) >>> 0), 32)) | 0; // 94b6c5: sub eax, dword ptr [ebp + 0xc]
        R.sub((R.eax >>> 0), R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 32); // 94b6c8: cmp eax, dword ptr [ebp + 0x10]
        if (R.cf) { pc = 0x94b657; continue; } // 94b6cb: jb 0x94b657
        pc = 0x94b6cd; continue;
      case 0x94b6cd:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 94b6cd: xor edi, edi
        pc = 0x94b6cf; continue;
      case 0x94b6cf:
        R.eax = (R.m.u32(((R.ebp + -0x8) | 0) >>> 0)) | 0; // 94b6cf: mov eax, dword ptr [ebp - 8]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 94b6d2: cmp eax, edi
        if (!R.zf) { pc = 0x94b765; continue; } // 94b6d4: jne 0x94b765
        pc = 0x94b6da; continue;
      case 0x94b6da:
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 94b6da: cmp dword ptr [ebp + 8], edi
        if (R.zf) { pc = 0x94b73e; continue; } // 94b6dd: je 0x94b73e
        pc = 0x94b6df; continue;
      case 0x94b6df:
        R.push(0x5); // 94b6df: push 5
        R.eax = (R.pop()) | 0; // 94b6e1: pop eax
        R.sub(R.m.u32(((R.ebp + 0x8) | 0) >>> 0), (R.eax >>> 0), 32); // 94b6e2: cmp dword ptr [ebp + 8], eax
        if (!R.zf) { pc = 0x94b733; continue; } // 94b6e5: jne 0x94b733
        pc = 0x94b6e7; continue;
      case 0x94b6e7:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94b6e7: mov dword ptr [0xde2f8c], 9
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.eax >>> 0)); // 94b6f1: mov dword ptr [0xde2f90], eax
        pc = 0x94b77b; continue; // 94b6f6: jmp 0x94b77b
      case 0x94b6fb:
        R.api('kernel32.dll!GetLastError'); // 94b6fb: call dword ptr [0x9670e8]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 94b701: mov dword ptr [ebp + 8], eax
        pc = 0x94b6cd; continue; // 94b704: jmp 0x94b6cd
      case 0x94b706:
        R.ecx = (((R.ebp + -0xc) | 0)) | 0; // 94b706: lea ecx, [ebp - 0xc]
        R.push((R.edi >>> 0)); // 94b709: push edi
        R.push((R.ecx >>> 0)); // 94b70a: push ecx
        R.push(R.m.u32(((R.ebp + 0x10) | 0) >>> 0)); // 94b70b: push dword ptr [ebp + 0x10]
        R.push(R.m.u32(((R.ebp + 0xc) | 0) >>> 0)); // 94b70e: push dword ptr [ebp + 0xc]
        R.push(R.m.u32(((R.eax) | 0) >>> 0)); // 94b711: push dword ptr [eax]
        R.api('kernel32.dll!WriteFile'); // 94b713: call dword ptr [0x9670e0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94b719: test eax, eax
        if (R.zf) { pc = 0x94b728; continue; } // 94b71b: je 0x94b728
        pc = 0x94b71d; continue;
      case 0x94b71d:
        R.eax = (R.m.u32(((R.ebp + -0xc) | 0) >>> 0)) | 0; // 94b71d: mov eax, dword ptr [ebp - 0xc]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.edi >>> 0)); // 94b720: mov dword ptr [ebp + 8], edi
        R.m.w32(((R.ebp + -0x8) | 0) >>> 0, (R.eax >>> 0)); // 94b723: mov dword ptr [ebp - 8], eax
        pc = 0x94b6cf; continue; // 94b726: jmp 0x94b6cf
      case 0x94b728:
        R.api('kernel32.dll!GetLastError'); // 94b728: call dword ptr [0x9670e8]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 94b72e: mov dword ptr [ebp + 8], eax
        pc = 0x94b6cf; continue; // 94b731: jmp 0x94b6cf
      case 0x94b733:
        R.push(R.m.u32(((R.ebp + 0x8) | 0) >>> 0)); // 94b733: push dword ptr [ebp + 8]
        R.call(0x94b2a0, { n: 0, thisEcx: false, calleeClean: false }); // 94b736: call 0x94b2a0
        R.ecx = (R.pop()) | 0; // 94b73b: pop ecx
        pc = 0x94b77b; continue; // 94b73c: jmp 0x94b77b
      case 0x94b73e:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 94b73e: mov eax, dword ptr [ebx]
        R.logic(R.m.u8(((R.eax + R.esi + 0x4) | 0) >>> 0) & 0x40, 8); // 94b740: test byte ptr [eax + esi + 4], 0x40
        if (R.zf) { pc = 0x94b753; continue; } // 94b745: je 0x94b753
        pc = 0x94b747; continue;
      case 0x94b747:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 94b747: mov eax, dword ptr [ebp + 0xc]
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x1a, 8); // 94b74a: cmp byte ptr [eax], 0x1a
        if (R.zf) { pc = 0x94b620; continue; } // 94b74d: je 0x94b620
        pc = 0x94b753; continue;
      case 0x94b753:
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x1c); // 94b753: mov dword ptr [0xde2f8c], 0x1c
        R.m.w32(((0xde2f90) | 0) >>> 0, (R.edi >>> 0)); // 94b75d: mov dword ptr [0xde2f90], edi
        pc = 0x94b77b; continue; // 94b763: jmp 0x94b77b
      case 0x94b765:
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x10) | 0) >>> 0), 32)) | 0; // 94b765: sub eax, dword ptr [ebp - 0x10]
        pc = 0x94b77e; continue; // 94b768: jmp 0x94b77e
      case 0x94b76a:
        R.m.w32(((0xde2f90) | 0) >>> 0, R.logic(R.m.u32(((0xde2f90) | 0) >>> 0) & 0x0, 32)); // 94b76a: and dword ptr [0xde2f90], 0
        R.m.w32(((0xde2f8c) | 0) >>> 0, 0x9); // 94b771: mov dword ptr [0xde2f8c], 9
        pc = 0x94b77b; continue;
      case 0x94b77b:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 94b77b: or eax, 0xffffffff
        pc = 0x94b77e; continue;
      case 0x94b77e:
        R.edi = (R.pop()) | 0; // 94b77e: pop edi
        R.esi = (R.pop()) | 0; // 94b77f: pop esi
        R.ebx = (R.pop()) | 0; // 94b780: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 94b781: leave 
        return R.ret(0); // 94b782: ret 
      default: throw new Error(`f_94b5d6: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
