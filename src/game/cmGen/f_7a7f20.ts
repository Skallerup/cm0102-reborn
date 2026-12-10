// 0x7a7f20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54c5b0=2tc, 7a8510=1tc, 7a8690=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a7f20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a7f20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7a7f20:
        R.push(0xffffffff); // 7a7f20: push -1
        R.push(0x95f1f0); // 7a7f22: push 0x95f1f0
        R.eax = (0) | 0; // 7a7f27: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7a7f2d: push eax
        /* fs */ // 7a7f2e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 7a7f35: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 7a7f38: push ebx
        R.push((R.ebp >>> 0)); // 7a7f39: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7a7f3a: mov ebp, ecx
        R.push((R.esi >>> 0)); // 7a7f3c: push esi
        R.push((R.edi >>> 0)); // 7a7f3d: push edi
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 7a7f3e: lea ecx, [esp + 0x28]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a7f42: call 0x54a110
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7a7f47: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x0); // 7a7f4b: mov dword ptr [esp + 0x44], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 7a7f53: call 0x54a110
        R.ebx = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 7a7f58: mov ebx, dword ptr [esp + 0x4c]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, 0x1); // 7a7f5c: mov dword ptr [esp + 0x44], 1
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7a7f64: test ebx, ebx
        if (R.zf) { pc = 0x7a7fb5; continue; } // 7a7f66: je 0x7a7fb5
        pc = 0x7a7f68; continue;
      case 0x7a7f68:
        R.ecx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 7a7f68: mov ecx, dword ptr [ebp + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7f6b: test ecx, ecx
        if (R.zf) { pc = 0x7a7fb5; continue; } // 7a7f6d: je 0x7a7fb5
        pc = 0x7a7f6f; continue;
      case 0x7a7f6f:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7a7f6f: xor edx, edx
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7f71: test ecx, ecx
        if (R.cLE) { pc = 0x7a7fb5; continue; } // 7a7f73: jle 0x7a7fb5
        pc = 0x7a7f75; continue;
      case 0x7a7f75:
        R.edi = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 7a7f75: mov edi, dword ptr [ebp + 4]
        R.esi = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7a7f78: mov esi, dword ptr [ebx]
        R.eax = ((R.edi >>> 0)) | 0; // 7a7f7a: mov eax, edi
        pc = 0x7a7f7c; continue;
      case 0x7a7f7c:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 7a7f7c: cmp dword ptr [eax], esi
        if (R.zf) { pc = 0x7a7f8a; continue; } // 7a7f7e: je 0x7a7f8a
        pc = 0x7a7f80; continue;
      case 0x7a7f80:
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7a7f80: inc edx
        R.eax = (R.add((R.eax >>> 0), 0x1a, 32)) | 0; // 7a7f81: add eax, 0x1a
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 7a7f84: cmp edx, ecx
        if (R.cL) { pc = 0x7a7f7c; continue; } // 7a7f86: jl 0x7a7f7c
        pc = 0x7a7f88; continue;
      case 0x7a7f88:
        pc = 0x7a7fb5; continue; // 7a7f88: jmp 0x7a7fb5
      case 0x7a7f8a:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7f8a: test ecx, ecx
        if (R.zf) { pc = 0x7a7fb5; continue; } // 7a7f8c: je 0x7a7fb5
        pc = 0x7a7f8e; continue;
      case 0x7a7f8e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7a7f8e: xor eax, eax
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7a7f90: test ecx, ecx
        if (R.cLE) { pc = 0x7a7fb5; continue; } // 7a7f92: jle 0x7a7fb5
        pc = 0x7a7f94; continue;
      case 0x7a7f94:
        R.edx = ((R.edi >>> 0)) | 0; // 7a7f94: mov edx, edi
        pc = 0x7a7f96; continue;
      case 0x7a7f96:
        R.sub(R.m.u32(((R.edx) | 0) >>> 0), (R.esi >>> 0), 32); // 7a7f96: cmp dword ptr [edx], esi
        if (R.zf) { pc = 0x7a7fa4; continue; } // 7a7f98: je 0x7a7fa4
        pc = 0x7a7f9a; continue;
      case 0x7a7f9a:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a7f9a: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x1a, 32)) | 0; // 7a7f9b: add edx, 0x1a
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7a7f9e: cmp eax, ecx
        if (R.cL) { pc = 0x7a7f96; continue; } // 7a7fa0: jl 0x7a7f96
        pc = 0x7a7fa2; continue;
      case 0x7a7fa2:
        pc = 0x7a7fb5; continue; // 7a7fa2: jmp 0x7a7fb5
      case 0x7a7fa4:
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7a7fa4: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 7a7fa7: lea edx, [eax + ecx*4]
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a7faa: mov ecx, ebp
        R.eax = (((R.edi + R.edx * 2) | 0)) | 0; // 7a7fac: lea eax, [edi + edx*2]
        R.push((R.eax >>> 0)); // 7a7faf: push eax
        R.call(0x7a8690, { n: 1, thisEcx: true, calleeClean: true }); // 7a7fb0: call 0x7a8690
        pc = 0x7a7fb5; continue;
      case 0x7a7fb5:
        R.eax = (R.m.u32(((R.ebx + 0x39) | 0) >>> 0)) | 0; // 7a7fb5: mov eax, dword ptr [ebx + 0x39]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7a7fb8: mov ecx, dword ptr [ebx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a7fba: test eax, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 7a7fbc: mov dword ptr [esp + 0x20], ecx
        if (R.zf) { pc = 0x7a7fca; continue; } // 7a7fc0: je 0x7a7fca
        pc = 0x7a7fc2; continue;
      case 0x7a7fc2:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7a7fc2: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7a7fc4: mov dword ptr [esp + 0x24], edx
        pc = 0x7a7fd2; continue; // 7a7fc8: jmp 0x7a7fd2
      case 0x7a7fca:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 7a7fca: mov dword ptr [esp + 0x24], 0xffffffff
        pc = 0x7a7fd2; continue;
      case 0x7a7fd2:
        R.eax = (((R.m.u16(((R.esp + 0x50) | 0) >>> 0)) << 16 >> 16)) | 0; // 7a7fd2: movsx eax, word ptr [esp + 0x50]
        R.edx = R.eax < 0 ? -1 : 0; // 7a7fd7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7a7fd8: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 7a7fda: sar eax, 1
        R.push((R.eax >>> 0)); // 7a7fdc: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7a7fdd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7a7fe2: add esp, 4
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a7fe5: inc eax
        R.ecx = (0xae2c90) | 0; // 7a7fe6: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 7a7feb: push eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 7a7fec: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 7a7ff0: push eax
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 7a7ff1: call 0x54c5b0
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7a7ff6: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 7a7ffa: push eax
        R.push((R.ecx >>> 0)); // 7a7ffb: push ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7a7ffc: lea ecx, [esp + 0x30]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a8000: call 0x417c10
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7a8005: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7a8009: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 7a800d: push edx
        R.push((R.eax >>> 0)); // 7a800e: push eax
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 7a800f: lea ecx, [esp + 0x38]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7a8013: call 0x417c10
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 7a8018: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x8); // 7a801c: mov byte ptr [esp + 0x38], 8
        R.push((R.ecx >>> 0)); // 7a8021: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7a8022: mov ecx, ebp
        R.m.w8(((R.esp + 0x3d) | 0) >>> 0, 0x0); // 7a8024: mov byte ptr [esp + 0x3d], 0
        R.call(0x7a8510, { n: 1, thisEcx: true, calleeClean: true }); // 7a8029: call 0x7a8510
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7a802e: mov ecx, dword ptr [esp + 0x3c]
        R.edi = (R.pop()) | 0; // 7a8032: pop edi
        R.esi = (R.pop()) | 0; // 7a8033: pop esi
        R.ebp = (R.pop()) | 0; // 7a8034: pop ebp
        R.ebx = (R.pop()) | 0; // 7a8035: pop ebx
        /* fs */ // 7a8036: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 7a803d: add esp, 0x38
        return R.ret(2); // 7a8040: ret 8
      default: throw new Error(`f_7a7f20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
