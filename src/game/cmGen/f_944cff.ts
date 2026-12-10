// 0x944cff – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 948851=3, 9488e0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_944cff(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x944cff;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x944cff:
        R.push((R.ebp >>> 0)); // 944cff: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 944d00: mov ebp, esp
        R.push((R.ecx >>> 0)); // 944d02: push ecx
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + -0x4) | 0) >>> 0) & 0x0, 32)); // 944d03: and dword ptr [ebp - 4], 0
        R.push((R.ebx >>> 0)); // 944d07: push ebx
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 944d08: mov ebx, dword ptr [ebp + 8]
        R.push((R.esi >>> 0)); // 944d0b: push esi
        R.push((R.edi >>> 0)); // 944d0c: push edi
        R.push((R.ebx >>> 0)); // 944d0d: push ebx
        R.call(0x9488e0, { n: 0, thisEcx: false, calleeClean: false }); // 944d0e: call 0x9488e0
        R.sub((R.eax >>> 0), 0x1, 32); // 944d13: cmp eax, 1
        R.ecx = (R.pop()) | 0; // 944d16: pop ecx
        if (R.cf) { pc = 0x944d3a; continue; } // 944d17: jb 0x944d3a
        pc = 0x944d19; continue;
      case 0x944d19:
        R.sub(R.m.u8(((R.ebx + 0x1) | 0) >>> 0), 0x3a, 8); // 944d19: cmp byte ptr [ebx + 1], 0x3a
        if (!R.zf) { pc = 0x944d3a; continue; } // 944d1d: jne 0x944d3a
        pc = 0x944d1f; continue;
      case 0x944d1f:
        R.esi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 944d1f: mov esi, dword ptr [ebp + 0xc]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 944d22: test esi, esi
        if (R.zf) { pc = 0x944d36; continue; } // 944d24: je 0x944d36
        pc = 0x944d26; continue;
      case 0x944d26:
        R.push(0x2); // 944d26: push 2
        R.push((R.ebx >>> 0)); // 944d28: push ebx
        R.push((R.esi >>> 0)); // 944d29: push esi
        R.call(0x948851, { n: 3, thisEcx: false, calleeClean: false }); // 944d2a: call 0x948851
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 944d2f: add esp, 0xc
        R.m.w8(((R.esi + 0x2) | 0) >>> 0, R.logic(R.m.u8(((R.esi + 0x2) | 0) >>> 0) & 0x0, 8)); // 944d32: and byte ptr [esi + 2], 0
        pc = 0x944d36; continue;
      case 0x944d36:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 944d36: inc ebx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 944d37: inc ebx
        pc = 0x944d44; continue; // 944d38: jmp 0x944d44
      case 0x944d3a:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 944d3a: mov eax, dword ptr [ebp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944d3d: test eax, eax
        if (R.zf) { pc = 0x944d44; continue; } // 944d3f: je 0x944d44
        pc = 0x944d41; continue;
      case 0x944d41:
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x0, 8)); // 944d41: and byte ptr [eax], 0
        pc = 0x944d44; continue;
      case 0x944d44:
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, R.logic(R.m.u32(((R.ebp + 0xc) | 0) >>> 0) & 0x0, 32)); // 944d44: and dword ptr [ebp + 0xc], 0
        R.sub(R.m.u8(((R.ebx) | 0) >>> 0), 0x0, 8); // 944d48: cmp byte ptr [ebx], 0
        R.eax = ((R.ebx >>> 0)) | 0; // 944d4b: mov eax, ebx
        R.esi = (0xff) | 0; // 944d4d: mov esi, 0xff
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 944d52: mov dword ptr [ebp + 8], eax
        if (R.zf) { pc = 0x944dbc; continue; } // 944d55: je 0x944dbc
        pc = 0x944d57; continue;
      case 0x944d57:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 944d57: mov cl, byte ptr [eax]
        R.edx = (((R.ecx >>> 0) & 0xff)) | 0; // 944d59: movzx edx, cl
        R.logic(R.m.u8(((R.edx + 0xde4521) | 0) >>> 0) & 0x4, 8); // 944d5c: test byte ptr [edx + 0xde4521], 4
        if (R.zf) { pc = 0x944d68; continue; } // 944d63: je 0x944d68
        pc = 0x944d65; continue;
      case 0x944d65:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 944d65: inc eax
        pc = 0x944d82; continue; // 944d66: jmp 0x944d82
      case 0x944d68:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2f, 8); // 944d68: cmp cl, 0x2f
        if (R.zf) { pc = 0x944d7c; continue; } // 944d6b: je 0x944d7c
        pc = 0x944d6d; continue;
      case 0x944d6d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5c, 8); // 944d6d: cmp cl, 0x5c
        if (R.zf) { pc = 0x944d7c; continue; } // 944d70: je 0x944d7c
        pc = 0x944d72; continue;
      case 0x944d72:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2e, 8); // 944d72: cmp cl, 0x2e
        if (!R.zf) { pc = 0x944d82; continue; } // 944d75: jne 0x944d82
        pc = 0x944d77; continue;
      case 0x944d77:
        R.m.w32(((R.ebp + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 944d77: mov dword ptr [ebp - 4], eax
        pc = 0x944d82; continue; // 944d7a: jmp 0x944d82
      case 0x944d7c:
        R.ecx = (((R.eax + 0x1) | 0)) | 0; // 944d7c: lea ecx, [eax + 1]
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 944d7f: mov dword ptr [ebp + 0xc], ecx
        pc = 0x944d82; continue;
      case 0x944d82:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 944d82: inc eax
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 944d83: cmp byte ptr [eax], 0
        if (!R.zf) { pc = 0x944d57; continue; } // 944d86: jne 0x944d57
        pc = 0x944d88; continue;
      case 0x944d88:
        R.edi = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 944d88: mov edi, dword ptr [ebp + 0xc]
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 944d8b: mov dword ptr [ebp + 8], eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 944d8e: test edi, edi
        if (R.zf) { pc = 0x944dbc; continue; } // 944d90: je 0x944dbc
        pc = 0x944d92; continue;
      case 0x944d92:
        R.sub(R.m.u32(((R.ebp + 0x10) | 0) >>> 0), 0x0, 32); // 944d92: cmp dword ptr [ebp + 0x10], 0
        if (R.zf) { pc = 0x944db7; continue; } // 944d96: je 0x944db7
        pc = 0x944d98; continue;
      case 0x944d98:
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 944d98: sub edi, ebx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 944d9a: cmp edi, esi
        if (R.cf) { pc = 0x944da0; continue; } // 944d9c: jb 0x944da0
        pc = 0x944d9e; continue;
      case 0x944d9e:
        R.edi = ((R.esi >>> 0)) | 0; // 944d9e: mov edi, esi
        pc = 0x944da0; continue;
      case 0x944da0:
        R.push((R.edi >>> 0)); // 944da0: push edi
        R.push((R.ebx >>> 0)); // 944da1: push ebx
        R.push(R.m.u32(((R.ebp + 0x10) | 0) >>> 0)); // 944da2: push dword ptr [ebp + 0x10]
        R.call(0x948851, { n: 3, thisEcx: false, calleeClean: false }); // 944da5: call 0x948851
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 944daa: mov eax, dword ptr [ebp + 0x10]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 944dad: add esp, 0xc
        R.m.w8(((R.edi + R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.eax) | 0) >>> 0) & 0x0, 8)); // 944db0: and byte ptr [edi + eax], 0
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 944db4: mov eax, dword ptr [ebp + 8]
        pc = 0x944db7; continue;
      case 0x944db7:
        R.ebx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 944db7: mov ebx, dword ptr [ebp + 0xc]
        pc = 0x944dc6; continue; // 944dba: jmp 0x944dc6
      case 0x944dbc:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 944dbc: mov ecx, dword ptr [ebp + 0x10]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 944dbf: test ecx, ecx
        if (R.zf) { pc = 0x944dc6; continue; } // 944dc1: je 0x944dc6
        pc = 0x944dc3; continue;
      case 0x944dc3:
        R.m.w8(((R.ecx) | 0) >>> 0, R.logic(R.m.u8(((R.ecx) | 0) >>> 0) & 0x0, 8)); // 944dc3: and byte ptr [ecx], 0
        pc = 0x944dc6; continue;
      case 0x944dc6:
        R.edi = (R.m.u32(((R.ebp + -0x4) | 0) >>> 0)) | 0; // 944dc6: mov edi, dword ptr [ebp - 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 944dc9: test edi, edi
        if (R.zf) { pc = 0x944e19; continue; } // 944dcb: je 0x944e19
        pc = 0x944dcd; continue;
      case 0x944dcd:
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 944dcd: cmp edi, ebx
        if (R.cf) { pc = 0x944e19; continue; } // 944dcf: jb 0x944e19
        pc = 0x944dd1; continue;
      case 0x944dd1:
        R.sub(R.m.u32(((R.ebp + 0x14) | 0) >>> 0), 0x0, 32); // 944dd1: cmp dword ptr [ebp + 0x14], 0
        if (R.zf) { pc = 0x944df6; continue; } // 944dd5: je 0x944df6
        pc = 0x944dd7; continue;
      case 0x944dd7:
        R.edi = (R.sub((R.edi >>> 0), (R.ebx >>> 0), 32)) | 0; // 944dd7: sub edi, ebx
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 944dd9: cmp edi, esi
        if (R.cf) { pc = 0x944ddf; continue; } // 944ddb: jb 0x944ddf
        pc = 0x944ddd; continue;
      case 0x944ddd:
        R.edi = ((R.esi >>> 0)) | 0; // 944ddd: mov edi, esi
        pc = 0x944ddf; continue;
      case 0x944ddf:
        R.push((R.edi >>> 0)); // 944ddf: push edi
        R.push((R.ebx >>> 0)); // 944de0: push ebx
        R.push(R.m.u32(((R.ebp + 0x14) | 0) >>> 0)); // 944de1: push dword ptr [ebp + 0x14]
        R.call(0x948851, { n: 3, thisEcx: false, calleeClean: false }); // 944de4: call 0x948851
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 944de9: mov eax, dword ptr [ebp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 944dec: add esp, 0xc
        R.m.w8(((R.edi + R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.edi + R.eax) | 0) >>> 0) & 0x0, 8)); // 944def: and byte ptr [edi + eax], 0
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 944df3: mov eax, dword ptr [ebp + 8]
        pc = 0x944df6; continue;
      case 0x944df6:
        R.edi = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 944df6: mov edi, dword ptr [ebp + 0x18]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 944df9: test edi, edi
        if (R.zf) { pc = 0x944e41; continue; } // 944dfb: je 0x944e41
        pc = 0x944dfd; continue;
      case 0x944dfd:
        R.eax = (R.sub((R.eax >>> 0), R.m.u32(((R.ebp + -0x4) | 0) >>> 0), 32)) | 0; // 944dfd: sub eax, dword ptr [ebp - 4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 944e00: cmp eax, esi
        if (!R.cf) { pc = 0x944e06; continue; } // 944e02: jae 0x944e06
        pc = 0x944e04; continue;
      case 0x944e04:
        R.esi = ((R.eax >>> 0)) | 0; // 944e04: mov esi, eax
        pc = 0x944e06; continue;
      case 0x944e06:
        R.push((R.esi >>> 0)); // 944e06: push esi
        R.push(R.m.u32(((R.ebp + -0x4) | 0) >>> 0)); // 944e07: push dword ptr [ebp - 4]
        R.push((R.edi >>> 0)); // 944e0a: push edi
        R.call(0x948851, { n: 3, thisEcx: false, calleeClean: false }); // 944e0b: call 0x948851
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 944e10: add esp, 0xc
        R.m.w8(((R.esi + R.edi) | 0) >>> 0, R.logic(R.m.u8(((R.esi + R.edi) | 0) >>> 0) & 0x0, 8)); // 944e13: and byte ptr [esi + edi], 0
        pc = 0x944e41; continue; // 944e17: jmp 0x944e41
      case 0x944e19:
        R.edi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 944e19: mov edi, dword ptr [ebp + 0x14]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 944e1c: test edi, edi
        if (R.zf) { pc = 0x944e37; continue; } // 944e1e: je 0x944e37
        pc = 0x944e20; continue;
      case 0x944e20:
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 944e20: sub eax, ebx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 944e22: cmp eax, esi
        if (!R.cf) { pc = 0x944e28; continue; } // 944e24: jae 0x944e28
        pc = 0x944e26; continue;
      case 0x944e26:
        R.esi = ((R.eax >>> 0)) | 0; // 944e26: mov esi, eax
        pc = 0x944e28; continue;
      case 0x944e28:
        R.push((R.esi >>> 0)); // 944e28: push esi
        R.push((R.ebx >>> 0)); // 944e29: push ebx
        R.push((R.edi >>> 0)); // 944e2a: push edi
        R.call(0x948851, { n: 3, thisEcx: false, calleeClean: false }); // 944e2b: call 0x948851
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 944e30: add esp, 0xc
        R.m.w8(((R.esi + R.edi) | 0) >>> 0, R.logic(R.m.u8(((R.esi + R.edi) | 0) >>> 0) & 0x0, 8)); // 944e33: and byte ptr [esi + edi], 0
        pc = 0x944e37; continue;
      case 0x944e37:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 944e37: mov eax, dword ptr [ebp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 944e3a: test eax, eax
        if (R.zf) { pc = 0x944e41; continue; } // 944e3c: je 0x944e41
        pc = 0x944e3e; continue;
      case 0x944e3e:
        R.m.w8(((R.eax) | 0) >>> 0, R.logic(R.m.u8(((R.eax) | 0) >>> 0) & 0x0, 8)); // 944e3e: and byte ptr [eax], 0
        pc = 0x944e41; continue;
      case 0x944e41:
        R.edi = (R.pop()) | 0; // 944e41: pop edi
        R.esi = (R.pop()) | 0; // 944e42: pop esi
        R.ebx = (R.pop()) | 0; // 944e43: pop ebx
        R.esp = R.ebp; R.ebp = R.pop(); // 944e44: leave 
        return R.ret(0); // 944e45: ret 
      default: throw new Error(`f_944cff: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
