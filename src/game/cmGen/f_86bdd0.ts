// 0x86bdd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4b0870=1, 53b900=1, 54a110=0t, 58e340=3tc, 5e8290=9, 86f5b0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 945ff0=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86bdd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86bdd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86bdd0:
        R.eax = (0) | 0; // 86bdd0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 86bdd6: push -1
        R.push(0x962c7b); // 86bdd8: push 0x962c7b
        R.push((R.eax >>> 0)); // 86bddd: push eax
        /* fs */ // 86bdde: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x440, 32)) | 0; // 86bde5: sub esp, 0x440
        R.push((R.ebx >>> 0)); // 86bdeb: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x454) | 0) >>> 0)) | 0; // 86bdec: mov ebx, dword ptr [esp + 0x454]
        R.push((R.ebp >>> 0)); // 86bdf3: push ebp
        R.push((R.esi >>> 0)); // 86bdf4: push esi
        R.push((R.edi >>> 0)); // 86bdf5: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 86bdf6: xor edi, edi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 86bdf8: cmp ebx, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 86bdfa: mov esi, ecx
        if (!R.zf) { pc = 0x86be5f; continue; } // 86bdfc: jne 0x86be5f
        pc = 0x86bdfe; continue;
      case 0x86bdfe:
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 86bdfe: lea eax, [esp + 0x50]
        R.ecx = (((R.esp + 0x250) | 0)) | 0; // 86be02: lea ecx, [esp + 0x250]
        R.push((R.eax >>> 0)); // 86be09: push eax
        R.push((R.ecx >>> 0)); // 86be0a: push ecx
        R.push((R.edi >>> 0)); // 86be0b: push edi
        R.push((R.edi >>> 0)); // 86be0c: push edi
        R.push(0xa83b78); // 86be0d: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86be12: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86be17: add esp, 0x14
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 86be1a: lea edx, [esp + 0x50]
        R.eax = (((R.esp + 0x250) | 0)) | 0; // 86be1e: lea eax, [esp + 0x250]
        R.push(0x703); // 86be25: push 0x703
        R.push((R.edx >>> 0)); // 86be2a: push edx
        R.push((R.eax >>> 0)); // 86be2b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86be2c: call 0x90d130
        R.push((R.eax >>> 0)); // 86be31: push eax
        R.push(0x9870e8); // 86be32: push 0x9870e8
        R.push(0xae24d0); // 86be37: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86be3c: call 0x944c9f
        R.push((R.edi >>> 0)); // 86be41: push edi
        R.push(0xae24d0); // 86be42: push 0xae24d0
        R.push(0x9870e0); // 86be47: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86be4c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86be51: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 86be54: mov dword ptr [0xb67a34], edi
        pc = 0x86bfdc; continue; // 86be5a: jmp 0x86bfdc
      case 0x86be5f:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86be5f: lea ecx, [esp + 0x18]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86be63: call 0x54a110
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 86be68: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 86be6c: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86be71: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 86be72: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x460) | 0) >>> 0, (R.edi >>> 0)); // 86be76: mov dword ptr [esp + 0x460], edi
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86be7d: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x464) | 0) >>> 0)) | 0; // 86be82: mov ebp, dword ptr [esp + 0x464]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86be89: mov edx, dword ptr [ebx]
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 86be8b: cmp ebp, edi
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, 0x3); // 86be8d: mov byte ptr [esp + 0x24], 3
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 86be92: mov dword ptr [esp + 0x20], edx
        if (R.zf) { pc = 0x86bea1; continue; } // 86be96: je 0x86bea1
        pc = 0x86be98; continue;
      case 0x86be98:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86be98: mov eax, dword ptr [ebp]
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, (R.eax >>> 0)); // 86be9b: mov dword ptr [esp + 0x25], eax
        pc = 0x86bea9; continue; // 86be9f: jmp 0x86bea9
      case 0x86bea1:
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, 0xffffffff); // 86bea1: mov dword ptr [esp + 0x25], 0xffffffff
        pc = 0x86bea9; continue;
      case 0x86bea9:
        R.ecx = (((R.m.u16(((R.esp + 0x468) | 0) >>> 0)) << 16 >> 16)) | 0; // 86bea9: movsx ecx, word ptr [esp + 0x468]
        R.edx = (R.m.u32(((R.esp + 0x46c) | 0) >>> 0)) | 0; // 86beb1: mov edx, dword ptr [esp + 0x46c]
        R.m.w32(((R.esp + 0x29) | 0) >>> 0, (R.ecx >>> 0)); // 86beb8: mov dword ptr [esp + 0x29], ecx
        R.push((R.edx >>> 0)); // 86bebc: push edx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 86bebd: call 0x4b0870
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86bec2: movsx eax, ax
        R.m.w32(((R.esp + 0x31) | 0) >>> 0, (R.eax >>> 0)); // 86bec5: mov dword ptr [esp + 0x31], eax
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 86bec9: mov eax, dword ptr [ebx + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86becf: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 86bed2: cmp eax, edi
        if (R.zf) { pc = 0x86bfdc; continue; } // 86bed4: je 0x86bfdc
        pc = 0x86beda; continue;
      case 0x86beda:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86beda: lea ecx, [esp + 0x18]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86bede: test ecx, ecx
        if (R.zf) { pc = 0x86befd; continue; } // 86bee0: je 0x86befd
        pc = 0x86bee2; continue;
      case 0x86bee2:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86bee2: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 86bee4: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 86bee7: lea ecx, [esp + 0x18]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86beeb: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86beee: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86beef: mov ecx, dword ptr [esi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86bef1: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86bef4: push edx
        R.push((R.eax >>> 0)); // 86bef5: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86bef6: call 0x58e340
        pc = 0x86bf5f; continue; // 86befb: jmp 0x86bf5f
      case 0x86befd:
        R.eax = (((R.esp + 0x150) | 0)) | 0; // 86befd: lea eax, [esp + 0x150]
        R.ecx = (((R.esp + 0x350) | 0)) | 0; // 86bf04: lea ecx, [esp + 0x350]
        R.push((R.eax >>> 0)); // 86bf0b: push eax
        R.push((R.ecx >>> 0)); // 86bf0c: push ecx
        R.push((R.edi >>> 0)); // 86bf0d: push edi
        R.push((R.edi >>> 0)); // 86bf0e: push edi
        R.push(0xa83b78); // 86bf0f: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86bf14: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86bf19: add esp, 0x14
        R.edx = (((R.esp + 0x150) | 0)) | 0; // 86bf1c: lea edx, [esp + 0x150]
        R.eax = (((R.esp + 0x350) | 0)) | 0; // 86bf23: lea eax, [esp + 0x350]
        R.push(0x1010); // 86bf2a: push 0x1010
        R.push((R.edx >>> 0)); // 86bf2f: push edx
        R.push((R.eax >>> 0)); // 86bf30: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86bf31: call 0x90d130
        R.push((R.eax >>> 0)); // 86bf36: push eax
        R.push(0x9870e8); // 86bf37: push 0x9870e8
        R.push(0xae24d0); // 86bf3c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86bf41: call 0x944c9f
        R.push((R.edi >>> 0)); // 86bf46: push edi
        R.push(0xae24d0); // 86bf47: push 0xae24d0
        R.push(0x9870e0); // 86bf4c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86bf51: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86bf56: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 86bf59: mov dword ptr [0xb67a34], edi
        pc = 0x86bf5f; continue;
      case 0x86bf5f:
        R.ecx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 86bf5f: mov ecx, dword ptr [ebx + 0xcf]
        R.push(0x1); // 86bf65: push 1
        R.push((R.ecx >>> 0)); // 86bf67: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 86bf68: mov ecx, esi
        R.call(0x86f5b0, { n: 2, thisEcx: true, calleeClean: true }); // 86bf6a: call 0x86f5b0
        R.esi = ((R.eax >>> 0)) | 0; // 86bf6f: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 86bf71: cmp esi, edi
        if (R.zf) { pc = 0x86bfdc; continue; } // 86bf73: je 0x86bfdc
        pc = 0x86bf75; continue;
      case 0x86bf75:
        R.edx = (((R.m.u16(((R.ebp + 0x69) | 0) >>> 0)) << 16 >> 16)) | 0; // 86bf75: movsx edx, word ptr [ebp + 0x69]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 86bf79: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86bf7d: fild dword ptr [esp + 0x10]
        R.fpush(2.0); // 86bf81: fld qword ptr [0x968950]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false }); // 86bf87: call 0x945ff0
        R.eax = (((R.m.u8(((R.esp + 0x470) | 0) >>> 0)) << 24 >> 24)) | 0; // 86bf8c: movsx eax, byte ptr [esp + 0x470]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 86bf94: mov dword ptr [esp + 0x10], eax
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 86bf98: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 86bf9c: fmulp st(1)
        R.ftol(); // 86bf9e: call 0x945640
        R.ecx = (R.m.u32(((R.esi + 0xb6) | 0) >>> 0)) | 0; // 86bfa3: mov ecx, dword ptr [esi + 0xb6]
        R.edi = ((R.eax >>> 0)) | 0; // 86bfa9: mov edi, eax
        R.eax = (R.m.u32(((R.esi + 0xca) | 0) >>> 0)) | 0; // 86bfab: mov eax, dword ptr [esi + 0xca]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 86bfb1: add ecx, edi
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 86bfb3: add eax, edi
        R.push((R.ebx >>> 0)); // 86bfb5: push ebx
        R.m.w32(((R.esi + 0xb6) | 0) >>> 0, (R.ecx >>> 0)); // 86bfb6: mov dword ptr [esi + 0xb6], ecx
        R.m.w32(((R.esi + 0xca) | 0) >>> 0, (R.eax >>> 0)); // 86bfbc: mov dword ptr [esi + 0xca], eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 86bfc2: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86bfc7: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86bfca: test eax, eax
        if (R.zf) { pc = 0x86bfd6; continue; } // 86bfcc: je 0x86bfd6
        pc = 0x86bfce; continue;
      case 0x86bfce:
        R.m.w32(((R.esi + 0xbe) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0xbe) | 0) >>> 0), (R.edi >>> 0), 32)); // 86bfce: add dword ptr [esi + 0xbe], edi
        pc = 0x86bfdc; continue; // 86bfd4: jmp 0x86bfdc
      case 0x86bfd6:
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0xba) | 0) >>> 0), (R.edi >>> 0), 32)); // 86bfd6: add dword ptr [esi + 0xba], edi
        pc = 0x86bfdc; continue;
      case 0x86bfdc:
        R.ecx = (R.m.u32(((R.esp + 0x450) | 0) >>> 0)) | 0; // 86bfdc: mov ecx, dword ptr [esp + 0x450]
        R.edi = (R.pop()) | 0; // 86bfe3: pop edi
        R.esi = (R.pop()) | 0; // 86bfe4: pop esi
        R.ebp = (R.pop()) | 0; // 86bfe5: pop ebp
        R.ebx = (R.pop()) | 0; // 86bfe6: pop ebx
        /* fs */ // 86bfe7: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x44c, 32)) | 0; // 86bfee: add esp, 0x44c
        return R.ret(5); // 86bff4: ret 0x14
      default: throw new Error(`f_86bdd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
