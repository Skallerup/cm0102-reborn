// 0x541f90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540a50=3, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_541f90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x541f90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x541f90:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 541f90: sub esp, 0x204
        R.push((R.esi >>> 0)); // 541f96: push esi
        R.esi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 541f97: mov esi, dword ptr [esp + 0x20c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 541f9e: test esi, esi
        if (!R.zf) { pc = 0x542008; continue; } // 541fa0: jne 0x542008
        pc = 0x541fa2; continue;
      case 0x541fa2:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 541fa2: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 541fa6: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 541fad: push eax
        R.push((R.ecx >>> 0)); // 541fae: push ecx
        R.push((R.esi >>> 0)); // 541faf: push esi
        R.push((R.esi >>> 0)); // 541fb0: push esi
        R.push(0x9b5ac8); // 541fb1: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 541fb6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 541fbb: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 541fbe: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 541fc2: lea eax, [esp + 0x108]
        R.push(0x45c7); // 541fc9: push 0x45c7
        R.push((R.edx >>> 0)); // 541fce: push edx
        R.push((R.eax >>> 0)); // 541fcf: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 541fd0: call 0x90d130
        R.push((R.eax >>> 0)); // 541fd5: push eax
        R.push(0x9870e8); // 541fd6: push 0x9870e8
        R.push(0xae24d0); // 541fdb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 541fe0: call 0x944c9f
        R.push((R.esi >>> 0)); // 541fe5: push esi
        R.push(0xae24d0); // 541fe6: push 0xae24d0
        R.push(0x9870e0); // 541feb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 541ff0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 541ff5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 541ff8: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 541ffe: xor eax, eax
        R.esi = (R.pop()) | 0; // 542000: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 542001: add esp, 0x204
        return R.ret(0); // 542007: ret 
      case 0x542008:
        R.push((R.ebx >>> 0)); // 542008: push ebx
        R.push((R.ebp >>> 0)); // 542009: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 54200a: mov ebp, dword ptr [esp + 0x21c]
        R.push((R.edi >>> 0)); // 542011: push edi
        R.ebx = ((R.ebp >>> 0)) | 0; // 542012: mov ebx, ebp
        R.push(0x1); // 542014: push 1
        R.ebx = (R.neg((R.ebx >>> 0), 32)) | 0; // 542016: neg ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.sub(((R.ebx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 542018: sbb bl, bl
        R.push(0x0); // 54201a: push 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x32, 8)) & 0xff) << 0)) | 0; // 54201c: and bl, 0x32
        R.push((R.esi >>> 0)); // 54201f: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x32, 8)) & 0xff) << 0)) | 0; // 542020: add bl, 0x32
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 542023: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 542028: add esp, 0xc
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 54202b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 54202f: test eax, eax
        if (R.zf) { pc = 0x5420bf; continue; } // 542031: je 0x5420bf
        pc = 0x542037; continue;
      case 0x542037:
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 542037: mov ebp, dword ptr [esp + 0x21c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 54203e: xor cl, cl
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 542040: add esi, 0xd7
        R.eax = (0x32) | 0; // 542046: mov eax, 0x32
        pc = 0x54204b; continue;
      case 0x54204b:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 54204b: mov edx, dword ptr [esi]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54204d: test edx, edx
        if (R.zf) { pc = 0x542064; continue; } // 54204f: je 0x542064
        pc = 0x542051; continue;
      case 0x542051:
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 542051: mov edi, dword ptr [0xae2364]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 542057: cmp dword ptr [edx], edi
        if (!R.cL) { pc = 0x542064; continue; } // 542059: jge 0x542064
        pc = 0x54205b; continue;
      case 0x54205b:
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54205b: movsx edi, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 54205e: inc cl
        R.m.w32(((R.ebp + R.edi * 4) | 0) >>> 0, (R.edx >>> 0)); // 542060: mov dword ptr [ebp + edi*4], edx
        pc = 0x542064; continue;
      case 0x542064:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 542064: add esi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 542067: dec eax
        if (!R.zf) { pc = 0x54204b; continue; } // 542068: jne 0x54204b
        pc = 0x54206a; continue;
      case 0x54206a:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 54206a: mov esi, dword ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 54206e: xor al, al
        pc = 0x542070; continue;
      case 0x542070:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 542070: cmp cl, bl
        if (!R.cL) { pc = 0x5420e8; continue; } // 542072: jge 0x5420e8
        pc = 0x542074; continue;
      case 0x542074:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 542074: movsx edx, al
        R.edx = (R.m.u32(((R.esi + R.edx * 4 + 0xd7) | 0) >>> 0)) | 0; // 542077: mov edx, dword ptr [esi + edx*4 + 0xd7]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 54207e: test edx, edx
        if (R.zf) { pc = 0x542095; continue; } // 542080: je 0x542095
        pc = 0x542082; continue;
      case 0x542082:
        R.edi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 542082: mov edi, dword ptr [0xae2364]
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.edi >>> 0), 32); // 542088: cmp dword ptr [edx], edi
        if (!R.cL) { pc = 0x542095; continue; } // 54208a: jge 0x542095
        pc = 0x54208c; continue;
      case 0x54208c:
        R.edi = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54208c: movsx edi, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 54208f: inc cl
        R.m.w32(((R.ebp + R.edi * 4) | 0) >>> 0, (R.edx >>> 0)); // 542091: mov dword ptr [ebp + edi*4], edx
        pc = 0x542095; continue;
      case 0x542095:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 542095: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 542097: cmp al, 0x32
        if (R.cL) { pc = 0x542070; continue; } // 542099: jl 0x542070
        pc = 0x54209b; continue;
      case 0x54209b:
        R.sub(((R.ecx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 54209b: cmp cl, bl
        if (!R.cL) { pc = 0x5420e8; continue; } // 54209d: jge 0x5420e8
        pc = 0x54209f; continue;
      case 0x54209f:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 54209f: movsx eax, cl
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5420a2: movsx ecx, bl
        R.edi = (((R.ebp + R.eax * 4) | 0)) | 0; // 5420a5: lea edi, [ebp + eax*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5420a9: sub ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5420ab: xor eax, eax
        R.str('rep stosd'); // 5420ad: rep stosd dword ptr es:[edi], eax
        R.edi = (R.pop()) | 0; // 5420af: pop edi
        R.ebp = (R.pop()) | 0; // 5420b0: pop ebp
        R.ebx = (R.pop()) | 0; // 5420b1: pop ebx
        R.eax = (0x1) | 0; // 5420b2: mov eax, 1
        R.esi = (R.pop()) | 0; // 5420b7: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5420b8: add esp, 0x204
        return R.ret(0); // 5420be: ret 
      case 0x5420bf:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 5420bf: mov edx, dword ptr [esp + 0x21c]
        R.esi = (R.add((R.esi >>> 0), 0xd7, 32)) | 0; // 5420c6: add esi, 0xd7
        R.ecx = (0x32) | 0; // 5420cc: mov ecx, 0x32
        R.edi = ((R.edx >>> 0)) | 0; // 5420d1: mov edi, edx
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5420d3: test ebp, ebp
        R.str('rep movsd'); // 5420d5: rep movsd dword ptr es:[edi], dword ptr [esi]
        if (R.zf) { pc = 0x5420e8; continue; } // 5420d7: je 0x5420e8
        pc = 0x5420d9; continue;
      case 0x5420d9:
        R.ecx = (0x32) | 0; // 5420d9: mov ecx, 0x32
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5420de: xor eax, eax
        R.edi = (((R.edx + 0xc8) | 0)) | 0; // 5420e0: lea edi, [edx + 0xc8]
        R.str('rep stosd'); // 5420e6: rep stosd dword ptr es:[edi], eax
        pc = 0x5420e8; continue;
      case 0x5420e8:
        R.edi = (R.pop()) | 0; // 5420e8: pop edi
        R.ebp = (R.pop()) | 0; // 5420e9: pop ebp
        R.ebx = (R.pop()) | 0; // 5420ea: pop ebx
        R.eax = (0x1) | 0; // 5420eb: mov eax, 1
        R.esi = (R.pop()) | 0; // 5420f0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 5420f1: add esp, 0x204
        return R.ret(0); // 5420f7: ret 
      default: throw new Error(`f_541f90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
