// 0x94eae4 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9466d0=4, 9488e0=0, 94c3a0=0, 94c3b0=0, 951d8c=11
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_94eae4(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x94eae4;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x94eae4:
        R.push((R.ebp >>> 0)); // 94eae4: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 94eae5: mov ebp, esp
        R.esp = (R.sub((R.esp >>> 0), 0x1a4, 32)) | 0; // 94eae7: sub esp, 0x1a4
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 94eaed: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 94eaf0: xor ecx, ecx
        R.eax = (0xad95d8) | 0; // 94eaf2: mov eax, 0xad95d8
        pc = 0x94eaf7; continue;
      case 0x94eaf7:
        R.sub((R.edx >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 94eaf7: cmp edx, dword ptr [eax]
        if (R.zf) { pc = 0x94eb06; continue; } // 94eaf9: je 0x94eb06
        pc = 0x94eafb; continue;
      case 0x94eafb:
        R.eax = (R.add((R.eax >>> 0), 0x8, 32)) | 0; // 94eafb: add eax, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 94eafe: inc ecx
        R.sub((R.eax >>> 0), 0xad9668, 32); // 94eaff: cmp eax, 0xad9668
        if (R.cL) { pc = 0x94eaf7; continue; } // 94eb04: jl 0x94eaf7
        pc = 0x94eb06; continue;
      case 0x94eb06:
        R.push((R.esi >>> 0)); // 94eb06: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 94eb07: mov esi, ecx
        R.esi = (R.shl((R.esi >>> 0), 0x3, 32)) | 0; // 94eb09: shl esi, 3
        R.sub((R.edx >>> 0), R.m.u32(((R.esi + 0xad95d8) | 0) >>> 0), 32); // 94eb0c: cmp edx, dword ptr [esi + 0xad95d8]
        if (!R.zf) { pc = 0x94ec34; continue; } // 94eb12: jne 0x94ec34
        pc = 0x94eb18; continue;
      case 0x94eb18:
        R.eax = (R.m.u32(((0xde3000) | 0) >>> 0)) | 0; // 94eb18: mov eax, dword ptr [0xde3000]
        R.sub((R.eax >>> 0), 0x1, 32); // 94eb1d: cmp eax, 1
        if (R.zf) { pc = 0x94ec0e; continue; } // 94eb20: je 0x94ec0e
        pc = 0x94eb26; continue;
      case 0x94eb26:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94eb26: test eax, eax
        if (!R.zf) { pc = 0x94eb37; continue; } // 94eb28: jne 0x94eb37
        pc = 0x94eb2a; continue;
      case 0x94eb2a:
        R.sub(R.m.u32(((0xad6c44) | 0) >>> 0), 0x1, 32); // 94eb2a: cmp dword ptr [0xad6c44], 1
        if (R.zf) { pc = 0x94ec0e; continue; } // 94eb31: je 0x94ec0e
        pc = 0x94eb37; continue;
      case 0x94eb37:
        R.sub((R.edx >>> 0), 0xfc, 32); // 94eb37: cmp edx, 0xfc
        if (R.zf) { pc = 0x94ec34; continue; } // 94eb3d: je 0x94ec34
        pc = 0x94eb43; continue;
      case 0x94eb43:
        R.eax = (((R.ebp + -0x1a4) | 0)) | 0; // 94eb43: lea eax, [ebp - 0x1a4]
        R.push(0x104); // 94eb49: push 0x104
        R.push((R.eax >>> 0)); // 94eb4e: push eax
        R.push(0x0); // 94eb4f: push 0
        R.api('kernel32.dll!GetModuleFileNameA'); // 94eb51: call dword ptr [0x96711c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 94eb57: test eax, eax
        if (!R.zf) { pc = 0x94eb6e; continue; } // 94eb59: jne 0x94eb6e
        pc = 0x94eb5b; continue;
      case 0x94eb5b:
        R.eax = (((R.ebp + -0x1a4) | 0)) | 0; // 94eb5b: lea eax, [ebp - 0x1a4]
        R.push(0x971944); // 94eb61: push 0x971944
        R.push((R.eax >>> 0)); // 94eb66: push eax
        R.call(0x94c3a0, { n: 0, thisEcx: false, calleeClean: false }); // 94eb67: call 0x94c3a0
        R.ecx = (R.pop()) | 0; // 94eb6c: pop ecx
        R.ecx = (R.pop()) | 0; // 94eb6d: pop ecx
        pc = 0x94eb6e; continue;
      case 0x94eb6e:
        R.eax = (((R.ebp + -0x1a4) | 0)) | 0; // 94eb6e: lea eax, [ebp - 0x1a4]
        R.push((R.edi >>> 0)); // 94eb74: push edi
        R.push((R.eax >>> 0)); // 94eb75: push eax
        R.edi = (((R.ebp + -0x1a4) | 0)) | 0; // 94eb76: lea edi, [ebp - 0x1a4]
        R.call(0x9488e0, { n: 0, thisEcx: false, calleeClean: false }); // 94eb7c: call 0x9488e0
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94eb81: inc eax
        R.ecx = (R.pop()) | 0; // 94eb82: pop ecx
        R.sub((R.eax >>> 0), 0x3c, 32); // 94eb83: cmp eax, 0x3c
        if (R.cBE) { pc = 0x94ebb1; continue; } // 94eb86: jbe 0x94ebb1
        pc = 0x94eb88; continue;
      case 0x94eb88:
        R.eax = (((R.ebp + -0x1a4) | 0)) | 0; // 94eb88: lea eax, [ebp - 0x1a4]
        R.push((R.eax >>> 0)); // 94eb8e: push eax
        R.call(0x9488e0, { n: 0, thisEcx: false, calleeClean: false }); // 94eb8f: call 0x9488e0
        R.edi = ((R.eax >>> 0)) | 0; // 94eb94: mov edi, eax
        R.eax = (((R.ebp + -0x1a4) | 0)) | 0; // 94eb96: lea eax, [ebp - 0x1a4]
        R.eax = (R.sub((R.eax >>> 0), 0x3b, 32)) | 0; // 94eb9c: sub eax, 0x3b
        R.push(0x3); // 94eb9f: push 3
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 94eba1: add edi, eax
        R.push(0xa159ac); // 94eba3: push 0xa159ac
        R.push((R.edi >>> 0)); // 94eba8: push edi
        R.call(0x9466d0, { n: 4, thisEcx: false, calleeClean: false }); // 94eba9: call 0x9466d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 94ebae: add esp, 0x10
        pc = 0x94ebb1; continue;
      case 0x94ebb1:
        R.eax = (((R.ebp + -0xa0) | 0)) | 0; // 94ebb1: lea eax, [ebp - 0xa0]
        R.push(0x971928); // 94ebb7: push 0x971928
        R.push((R.eax >>> 0)); // 94ebbc: push eax
        R.call(0x94c3a0, { n: 0, thisEcx: false, calleeClean: false }); // 94ebbd: call 0x94c3a0
        R.eax = (((R.ebp + -0xa0) | 0)) | 0; // 94ebc2: lea eax, [ebp - 0xa0]
        R.push((R.edi >>> 0)); // 94ebc8: push edi
        R.push((R.eax >>> 0)); // 94ebc9: push eax
        R.call(0x94c3b0, { n: 0, thisEcx: false, calleeClean: false }); // 94ebca: call 0x94c3b0
        R.eax = (((R.ebp + -0xa0) | 0)) | 0; // 94ebcf: lea eax, [ebp - 0xa0]
        R.push(0x9ed918); // 94ebd5: push 0x9ed918
        R.push((R.eax >>> 0)); // 94ebda: push eax
        R.call(0x94c3b0, { n: 0, thisEcx: false, calleeClean: false }); // 94ebdb: call 0x94c3b0
        R.push(R.m.u32(((R.esi + 0xad95dc) | 0) >>> 0)); // 94ebe0: push dword ptr [esi + 0xad95dc]
        R.eax = (((R.ebp + -0xa0) | 0)) | 0; // 94ebe6: lea eax, [ebp - 0xa0]
        R.push((R.eax >>> 0)); // 94ebec: push eax
        R.call(0x94c3b0, { n: 0, thisEcx: false, calleeClean: false }); // 94ebed: call 0x94c3b0
        R.push(0x12010); // 94ebf2: push 0x12010
        R.eax = (((R.ebp + -0xa0) | 0)) | 0; // 94ebf7: lea eax, [ebp - 0xa0]
        R.push(0x971900); // 94ebfd: push 0x971900
        R.push((R.eax >>> 0)); // 94ec02: push eax
        R.call(0x951d8c, { n: 11, thisEcx: false, calleeClean: false }); // 94ec03: call 0x951d8c
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 94ec08: add esp, 0x2c
        R.edi = (R.pop()) | 0; // 94ec0b: pop edi
        pc = 0x94ec34; continue; // 94ec0c: jmp 0x94ec34
      case 0x94ec0e:
        R.eax = (((R.ebp + 0x8) | 0)) | 0; // 94ec0e: lea eax, [ebp + 8]
        R.esi = (((R.esi + 0xad95dc) | 0)) | 0; // 94ec11: lea esi, [esi + 0xad95dc]
        R.push(0x0); // 94ec17: push 0
        R.push((R.eax >>> 0)); // 94ec19: push eax
        R.push(R.m.u32(((R.esi) | 0) >>> 0)); // 94ec1a: push dword ptr [esi]
        R.call(0x9488e0, { n: 0, thisEcx: false, calleeClean: false }); // 94ec1c: call 0x9488e0
        R.ecx = (R.pop()) | 0; // 94ec21: pop ecx
        R.push((R.eax >>> 0)); // 94ec22: push eax
        R.push(R.m.u32(((R.esi) | 0) >>> 0)); // 94ec23: push dword ptr [esi]
        R.push(0xfffffff4); // 94ec25: push -0xc
        R.api('kernel32.dll!GetStdHandle'); // 94ec27: call dword ptr [0x967098]
        R.push((R.eax >>> 0)); // 94ec2d: push eax
        R.api('kernel32.dll!WriteFile'); // 94ec2e: call dword ptr [0x9670e0]
        pc = 0x94ec34; continue;
      case 0x94ec34:
        R.esi = (R.pop()) | 0; // 94ec34: pop esi
        R.esp = R.ebp; R.ebp = R.pop(); // 94ec35: leave 
        return R.ret(0); // 94ec36: ret 
      default: throw new Error(`f_94eae4: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
