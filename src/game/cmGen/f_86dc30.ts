// 0x86dc30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 547870=8, 547d90=0, 54a110=0t, 58e340=3tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86dc30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86dc30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86dc30:
        R.push(0xffffffff); // 86dc30: push -1
        R.push(0x962dbb); // 86dc32: push 0x962dbb
        R.eax = (0) | 0; // 86dc37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 86dc3d: push eax
        /* fs */ // 86dc3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x240, 32)) | 0; // 86dc45: sub esp, 0x240
        R.push((R.ebx >>> 0)); // 86dc4b: push ebx
        R.push((R.esi >>> 0)); // 86dc4c: push esi
        R.push((R.edi >>> 0)); // 86dc4d: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 86dc4e: mov edi, ecx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86dc50: lea ecx, [esp + 0xc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86dc54: call 0x54a110
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 86dc59: lea eax, [esp + 0x44]
        R.push(0xae2c90); // 86dc5d: push 0xae2c90
        R.push((R.eax >>> 0)); // 86dc62: push eax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 86dc63: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x25c) | 0) >>> 0, 0x0); // 86dc67: mov dword ptr [esp + 0x25c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86dc72: call 0x417c10
        R.ebx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 86dc77: mov ebx, dword ptr [esp + 0x260]
        R.edx = (R.m.u32(((R.esp + 0x264) | 0) >>> 0)) | 0; // 86dc7e: mov edx, dword ptr [esp + 0x264]
        R.esi = (R.m.u32(((R.esp + 0x25c) | 0) >>> 0)) | 0; // 86dc85: mov esi, dword ptr [esp + 0x25c]
        R.eax = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 86dc8c: mov eax, dword ptr [esp + 0x268]
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 86dc93: mov ecx, dword ptr [ebx]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 86dc95: and edx, 0xffff
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86dc9b: test esi, esi
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x35); // 86dc9d: mov byte ptr [esp + 0x18], 0x35
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 86dca2: mov dword ptr [esp + 0x14], ecx
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.edx >>> 0)); // 86dca6: mov dword ptr [esp + 0x19], edx
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.eax >>> 0)); // 86dcaa: mov dword ptr [esp + 0x1d], eax
        if (R.zf) { pc = 0x86dcd3; continue; } // 86dcae: je 0x86dcd3
        pc = 0x86dcb0; continue;
      case 0x86dcb0:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86dcb0: lea ecx, [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86dcb4: test ecx, ecx
        if (R.zf) { pc = 0x86dcd3; continue; } // 86dcb6: je 0x86dcd3
        pc = 0x86dcb8; continue;
      case 0x86dcb8:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86dcb8: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86dcba: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86dcbd: lea ecx, [esp + 0xc]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86dcc1: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86dcc4: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86dcc5: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86dcc7: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86dcca: push edx
        R.push((R.eax >>> 0)); // 86dccb: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86dccc: call 0x58e340
        pc = 0x86dd36; continue; // 86dcd1: jmp 0x86dd36
      case 0x86dcd3:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 86dcd3: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 86dcd7: lea ecx, [esp + 0x14c]
        R.push((R.eax >>> 0)); // 86dcde: push eax
        R.push((R.ecx >>> 0)); // 86dcdf: push ecx
        R.push(0x0); // 86dce0: push 0
        R.push(0x0); // 86dce2: push 0
        R.push(0xa83b78); // 86dce4: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86dce9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86dcee: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 86dcf1: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 86dcf5: lea eax, [esp + 0x14c]
        R.push(0x1010); // 86dcfc: push 0x1010
        R.push((R.edx >>> 0)); // 86dd01: push edx
        R.push((R.eax >>> 0)); // 86dd02: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86dd03: call 0x90d130
        R.push((R.eax >>> 0)); // 86dd08: push eax
        R.push(0x9870e8); // 86dd09: push 0x9870e8
        R.push(0xae24d0); // 86dd0e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86dd13: call 0x944c9f
        R.push(0x0); // 86dd18: push 0
        R.push(0xae24d0); // 86dd1a: push 0xae24d0
        R.push(0x9870e0); // 86dd1f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86dd24: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86dd29: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86dd2c: mov dword ptr [0xb67a34], 0
        pc = 0x86dd36; continue;
      case 0x86dd36:
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 86dd36: movsx ecx, byte ptr [esi + 0x59]
        R.edx = (0x15) | 0; // 86dd3a: mov edx, 0x15
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 86dd3f: sub edx, ecx
        R.push((R.edx >>> 0)); // 86dd41: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 86dd42: call 0x90cfc0
        R.push(0xa); // 86dd47: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 86dd49: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 86dd4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 86dd50: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 86dd53: cmp edi, eax
        if (!R.cL) { pc = 0x86dd78; continue; } // 86dd55: jge 0x86dd78
        pc = 0x86dd57; continue;
      case 0x86dd57:
        R.push(0x2); // 86dd57: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 86dd59: call 0x90cfc0
        R.push((R.eax >>> 0)); // 86dd5e: push eax
        R.push((R.ebx >>> 0)); // 86dd5f: push ebx
        R.push((R.esi >>> 0)); // 86dd60: push esi
        R.call(0x547d90, { n: 0, thisEcx: false, calleeClean: false }); // 86dd61: call 0x547d90
        R.push(0x2); // 86dd66: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 86dd68: call 0x90cfc0
        R.push((R.eax >>> 0)); // 86dd6d: push eax
        R.push((R.esi >>> 0)); // 86dd6e: push esi
        R.push((R.ebx >>> 0)); // 86dd6f: push ebx
        R.call(0x547870, { n: 8, thisEcx: false, calleeClean: false }); // 86dd70: call 0x547870
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 86dd75: add esp, 0x20
        pc = 0x86dd78; continue;
      case 0x86dd78:
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 86dd78: mov ecx, dword ptr [esp + 0x24c]
        R.edi = (R.pop()) | 0; // 86dd7f: pop edi
        R.esi = (R.pop()) | 0; // 86dd80: pop esi
        R.ebx = (R.pop()) | 0; // 86dd81: pop ebx
        /* fs */ // 86dd82: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24c, 32)) | 0; // 86dd89: add esp, 0x24c
        return R.ret(4); // 86dd8f: ret 0x10
      default: throw new Error(`f_86dc30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
