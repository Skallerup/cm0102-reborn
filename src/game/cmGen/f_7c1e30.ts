// 0x7c1e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 7c2150=3cf, 7c3920=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x7c1e30, 0x7c1e4f, 0x7c1ebe, 0x7c1ec9, 0x7c1edc, 0x7c1ee6, 0x7c1ef1, 0x7c1efe, 0x7c1f23, 0x7c1f2e, 0x7c1f32, 0x7c1f45, 0x7c1f59, 0x7c1f67, 0x7c1f71, 0x7c1f7f, 0x7c1f8d, 0x7c1f92, 0x7c1fc5, 0x7c1fe2, 0x7c1ff4, 0x7c1ffb, 0x7c202c, 0x7c2046, 0x7c204a, 0x7c2058, 0x7c205f, 0x7c208a, 0x7c20a6, 0x7c20aa, 0x7c20b7, 0x7c20ba, 0x7c20bd, 0x7c20d2, 0x7c20fb, 0x7c2115, 0x7c2131]);
const CH = new Uint8Array([0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5]);
function f_7c1e30_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 7c1e30
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1e30: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 7c1e36: push ebx
        R.push((R.ebp >>> 0)); // 7c1e37: push ebp
        R.push((R.esi >>> 0)); // 7c1e38: push esi
        R.push((R.edi >>> 0)); // 7c1e39: push edi
        R.edi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7c1e3a: mov edi, dword ptr [esp + 0x220]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1e41: xor bl, bl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7c1e43: xor ebp, ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 7c1e45: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7c1e47: test edi, edi
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c1e49: mov byte ptr [esp + 0x10], bl
        if (!R.zf) { pc = 2; continue; } // 7c1e4d: jne 0x7c1ebe
        pc = 1; continue;
      case 1: // 7c1e4f
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 7c1e4f: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 7c1e53: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 7c1e5a: push eax
        R.push((R.ecx >>> 0)); // 7c1e5b: push ecx
        R.push((R.edi >>> 0)); // 7c1e5c: push edi
        R.push((R.edi >>> 0)); // 7c1e5d: push edi
        R.push(0xa78310); // 7c1e5e: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c1e63: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c1e68: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7c1e6b: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7c1e6f: lea eax, [esp + 0x11c]
        R.push(0x659); // 7c1e76: push 0x659
        R.push((R.edx >>> 0)); // 7c1e7b: push edx
        R.push((R.eax >>> 0)); // 7c1e7c: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c1e7d: call 0x90d130
        R.push((R.eax >>> 0)); // 7c1e82: push eax
        R.push(0x9870e8); // 7c1e83: push 0x9870e8
        R.push(0xae24d0); // 7c1e88: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c1e8d: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c1e92: push edi
        R.push(0xae24d0); // 7c1e93: push 0xae24d0
        R.push(0x9870e0); // 7c1e98: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c1e9d: call 0x5e8290
        R.fpush(0.0); // 7c1ea2: fld dword ptr [0x968970]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c1ea8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c1eab: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 7c1eb1: pop edi
        R.esi = (R.pop()) | 0; // 7c1eb2: pop esi
        R.ebp = (R.pop()) | 0; // 7c1eb3: pop ebp
        R.ebx = (R.pop()) | 0; // 7c1eb4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1eb5: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c1ebb: ret 0x10
      case 2: // 7c1ebe
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c1ebe: mov ecx, dword ptr [edi]
        R.eax = (R.m.u32(((0xae236c) | 0) >>> 0)) | 0; // 7c1ec0: mov eax, dword ptr [0xae236c]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7c1ec5: cmp ecx, eax
        if (R.cL) { pc = 4; continue; } // 7c1ec7: jl 0x7c1edc
        pc = 3; continue;
      default: return pc;
    }
  }
}
function f_7c1e30_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 3: // 7c1ec9
        R.fpush(0.0); // 7c1ec9: fld dword ptr [0x968970]
        R.edi = (R.pop()) | 0; // 7c1ecf: pop edi
        R.esi = (R.pop()) | 0; // 7c1ed0: pop esi
        R.ebp = (R.pop()) | 0; // 7c1ed1: pop ebp
        R.ebx = (R.pop()) | 0; // 7c1ed2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1ed3: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c1ed9: ret 0x10
      case 4: // 7c1edc
        R.sub(R.m.u8(((R.esp + 0x228) | 0) >>> 0), 0x13, 8); // 7c1edc: cmp byte ptr [esp + 0x228], 0x13
        if (R.zf) { pc = 12; continue; } // 7c1ee4: je 0x7c1f59
        pc = 5; continue;
      case 5: // 7c1ee6
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7c1ee6: mov eax, dword ptr [esp + 0x224]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 7c1eed: cmp al, 6
        if (!R.cLE) { pc = 12; continue; } // 7c1eef: jg 0x7c1f59
        pc = 6; continue;
      case 6: // 7c1ef1
        R.push((R.eax >>> 0)); // 7c1ef1: push eax
        R.push((R.edi >>> 0)); // 7c1ef2: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7c1ef3: mov ecx, esi
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c1ef5: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1efa: test eax, eax
        if (R.zf) { pc = 8; continue; } // 7c1efc: je 0x7c1f23
        pc = 7; continue;
      case 7: // 7c1efe
        R.edx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 7c1efe: mov edx, dword ptr [esp + 0x22c]
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 7c1f05: mov ecx, dword ptr [esp + 0x228]
        R.push((R.edx >>> 0)); // 7c1f0c: push edx
        R.push((R.ecx >>> 0)); // 7c1f0d: push ecx
        R.push((R.eax >>> 0)); // 7c1f0e: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 7c1f0f: mov ecx, esi
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 7c1f11: call 0x7c2150
        R.edi = (R.pop()) | 0; // 7c1f16: pop edi
        R.esi = (R.pop()) | 0; // 7c1f17: pop esi
        R.ebp = (R.pop()) | 0; // 7c1f18: pop ebp
        R.ebx = (R.pop()) | 0; // 7c1f19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1f1a: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c1f20: ret 0x10
      case 8: // 7c1f23
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1f23: mov al, byte ptr [esp + 0x228]
        R.sub(((R.eax >>> 0) & 0xff), 0x12, 8); // 7c1f2a: cmp al, 0x12
        if (R.zf) { pc = 11; continue; } // 7c1f2c: je 0x7c1f45
        pc = 9; continue;
      case 9: // 7c1f2e
        R.sub(((R.eax >>> 0) & 0xff), 0x14, 8); // 7c1f2e: cmp al, 0x14
        if (R.zf) { pc = 11; continue; } // 7c1f30: je 0x7c1f45
        pc = 10; continue;
      case 10: // 7c1f32
        R.fpush(0.0); // 7c1f32: fld dword ptr [0x968970]
        R.edi = (R.pop()) | 0; // 7c1f38: pop edi
        R.esi = (R.pop()) | 0; // 7c1f39: pop esi
        R.ebp = (R.pop()) | 0; // 7c1f3a: pop ebp
        R.ebx = (R.pop()) | 0; // 7c1f3b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1f3c: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c1f42: ret 0x10
      default: return pc;
    }
  }
}
function f_7c1e30_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 11: // 7c1f45
        R.fpush(R.f32(((R.esp + 0x22c) | 0))); // 7c1f45: fld dword ptr [esp + 0x22c]
        R.edi = (R.pop()) | 0; // 7c1f4c: pop edi
        R.esi = (R.pop()) | 0; // 7c1f4d: pop esi
        R.ebp = (R.pop()) | 0; // 7c1f4e: pop ebp
        R.ebx = (R.pop()) | 0; // 7c1f4f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c1f50: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c1f56: ret 0x10
      case 12: // 7c1f59
        R.push(0x2); // 7c1f59: push 2
        R.push((R.edi >>> 0)); // 7c1f5b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7c1f5c: mov ecx, esi
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c1f5e: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1f63: test eax, eax
        if (R.zf) { pc = 14; continue; } // 7c1f65: je 0x7c1f71
        pc = 13; continue;
      case 13: // 7c1f67
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1f67: mov bl, byte ptr [eax]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c1f69: mov bp, word ptr [eax + 0xe]
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c1f6d: mov byte ptr [esp + 0x10], bl
        pc = 14; continue;
      case 14: // 7c1f71
        R.push(0x3); // 7c1f71: push 3
        R.push((R.edi >>> 0)); // 7c1f73: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7c1f74: mov ecx, esi
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c1f76: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1f7b: test eax, eax
        if (R.zf) { pc = 16; continue; } // 7c1f7d: je 0x7c1f8d
        pc = 15; continue;
      case 15: // 7c1f7f
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1f7f: mov cl, byte ptr [eax]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c1f81: mov dx, word ptr [eax + 0xe]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c1f85: add bl, cl
        R.ebp = (R.add((R.ebp >>> 0), (R.edx >>> 0), 32)) | 0; // 7c1f87: add ebp, edx
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c1f89: mov byte ptr [esp + 0x10], bl
        pc = 16; continue;
      case 16: // 7c1f8d
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 7c1f8d: cmp bl, 0x14
        if (!R.cf) { pc = 18; continue; } // 7c1f90: jae 0x7c1fc5
        pc = 17; continue;
      case 17: // 7c1f92
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c1f92: mov eax, dword ptr [esp + 0x10]
        R.ecx = (0x14) | 0; // 7c1f96: mov ecx, 0x14
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7c1f9b: and eax, 0xff
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c1fa0: sub ecx, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c1fa2: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7c1fa6: fild dword ptr [esp + 0x14]
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c1faa: movsx edx, bp
        R.st[0] = R.st[0] * 5.0; // 7c1fad: fmul qword ptr [0x9688a0]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7c1fb3: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7c1fb7: fild dword ptr [esp + 0x14]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c1fbb: faddp st(1)
        R.st[0] = R.st[0] * 0.05000000074505806; // 7c1fbd: fmul dword ptr [0x96d61c]
        pc = 19; continue; // 7c1fc3: jmp 0x7c1fe2
      default: return pc;
    }
  }
}
function f_7c1e30_3(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 18: // 7c1fc5
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c1fc5: mov ecx, dword ptr [esp + 0x10]
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7c1fc9: movsx eax, bp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c1fcc: mov dword ptr [esp + 0x14], eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c1fd0: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7c1fd6: fild dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c1fda: mov dword ptr [esp + 0x14], ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x14) | 0) >>> 0); // 7c1fde: fidiv dword ptr [esp + 0x14]
        pc = 19; continue;
      case 19: // 7c1fe2
        R.push(0x4); // 7c1fe2: push 4
        R.push((R.edi >>> 0)); // 7c1fe4: push edi
        R.m.wf32(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 7c1fe5: fstp dword ptr [esp + 0x1c]
        R.ecx = ((R.esi >>> 0)) | 0; // 7c1fe9: mov ecx, esi
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c1feb: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c1ff0: test eax, eax
        if (R.zf) { pc = 24; continue; } // 7c1ff2: je 0x7c204a
        pc = 20; continue;
      case 20: // 7c1ff4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c1ff4: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 7c1ff6: cmp cl, 8
        if (!R.cf) { pc = 22; continue; } // 7c1ff9: jae 0x7c202c
        pc = 21; continue;
      case 21: // 7c1ffb
        R.eax = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c1ffb: movsx eax, word ptr [eax + 0xe]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c1fff: and ecx, 0xff
        R.edx = (0x8) | 0; // 7c2005: mov edx, 8
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c200a: sub edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c200c: mov dword ptr [esp + 0x10], edx
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c2010: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c2014: mov dword ptr [esp + 0x10], eax
        R.st[0] = R.st[0] * 3.0; // 7c2018: fmul qword ptr [0x968930]
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c201e: fild dword ptr [esp + 0x10]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c2022: faddp st(1)
        R.st[0] = R.st[0] * 0.125; // 7c2024: fmul dword ptr [0x96e2bc]
        pc = 23; continue; // 7c202a: jmp 0x7c2046
      case 22: // 7c202c
        R.edx = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c202c: movsx edx, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 7c2030: mov dword ptr [esp + 0x10], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2034: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x10) | 0) >>> 0)); // 7c203a: fild dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7c203e: mov dword ptr [esp + 0x10], ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x10) | 0) >>> 0); // 7c2042: fidiv dword ptr [esp + 0x10]
        pc = 23; continue;
      case 23: // 7c2046
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 7c2046: fstp dword ptr [esp + 0x10]
        pc = 24; continue;
      case 24: // 7c204a
        R.push(0x5); // 7c204a: push 5
        R.push((R.edi >>> 0)); // 7c204c: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7c204d: mov ecx, esi
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c204f: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c2054: test eax, eax
        if (R.zf) { pc = 28; continue; } // 7c2056: je 0x7c20a6
        pc = 25; continue;
      case 25: // 7c2058
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c2058: mov cl, byte ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 7c205a: cmp cl, 5
        if (!R.cf) { pc = 27; continue; } // 7c205d: jae 0x7c208a
        pc = 26; continue;
      default: return pc;
    }
  }
}
function f_7c1e30_4(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 26: // 7c205f
        R.eax = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c205f: movsx eax, word ptr [eax + 0xe]
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2063: and ecx, 0xff
        R.edx = (0x5) | 0; // 7c2069: mov edx, 5
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c206e: sub edx, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7c2070: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7c2074: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7c2078: mov dword ptr [esp + 0x18], eax
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7c207c: fild dword ptr [esp + 0x18]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c2080: faddp st(1)
        R.st[0] = R.st[0] * 0.20000000298023224; // 7c2082: fmul dword ptr [0x96d668]
        pc = 29; continue; // 7c2088: jmp 0x7c20aa
      case 27: // 7c208a
        R.edx = (((R.m.u16(((R.eax + 0xe) | 0) >>> 0)) << 16 >> 16)) | 0; // 7c208a: movsx edx, word ptr [eax + 0xe]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 7c208e: mov dword ptr [esp + 0x18], edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0xff, 32)) | 0; // 7c2092: and ecx, 0xff
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 7c2098: fild dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7c209c: mov dword ptr [esp + 0x18], ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x18) | 0) >>> 0); // 7c20a0: fidiv dword ptr [esp + 0x18]
        pc = 29; continue; // 7c20a4: jmp 0x7c20aa
      case 28: // 7c20a6
        R.fpush(R.f32(((R.esp + 0x18) | 0))); // 7c20a6: fld dword ptr [esp + 0x18]
        pc = 29; continue;
      case 29: // 7c20aa
        R.eax = (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) << 24 >> 24)) | 0; // 7c20aa: movsx eax, byte ptr [esp + 0x224]
        R.eax = (R.sub((R.eax >>> 0), 0x64, 32)) | 0; // 7c20b2: sub eax, 0x64
        if (R.zf) { pc = 35; continue; } // 7c20b5: je 0x7c2115
        pc = 30; continue;
      case 30: // 7c20b7
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7c20b7: dec eax
        if (R.zf) { pc = 34; continue; } // 7c20b8: je 0x7c20fb
        pc = 31; continue;
      case 31: // 7c20ba
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7c20ba: dec eax
        if (R.zf) { pc = 33; continue; } // 7c20bb: je 0x7c20d2
        pc = 32; continue;
      case 32: // 7c20bd
        R.edi = (R.pop()) | 0; // 7c20bd: pop edi
        R.esi = (R.pop()) | 0; // 7c20be: pop esi
        R.fpop(); // 7c20bf: fstp st(0)
        R.fpush(0.0); // 7c20c1: fld dword ptr [0x968970]
        R.ebp = (R.pop()) | 0; // 7c20c7: pop ebp
        R.ebx = (R.pop()) | 0; // 7c20c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c20c9: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c20cf: ret 0x10
      case 33: // 7c20d2
        R.st[0] = R.st[0] * 5.0; // 7c20d2: fmul qword ptr [0x9688a0]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 7c20d8: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 4.0; // 7c20dc: fmul qword ptr [0x968938]
        R.edi = (R.pop()) | 0; // 7c20e2: pop edi
        R.esi = (R.pop()) | 0; // 7c20e3: pop esi
        R.ebp = (R.pop()) | 0; // 7c20e4: pop ebp
        R.ebx = (R.pop()) | 0; // 7c20e5: pop ebx
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c20e6: faddp st(1)
        R.st[0] = R.st[0] + R.f32(((R.esp + 0x4) | 0)); // 7c20e8: fadd dword ptr [esp + 4]
        R.st[0] = R.st[0] * 0.1; // 7c20ec: fmul qword ptr [0x967880]
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c20f2: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c20f8: ret 0x10
      default: return pc;
    }
  }
}
function f_7c1e30_5(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 34: // 7c20fb
        R.st[0] = R.st[0] * 3.0; // 7c20fb: fmul qword ptr [0x968930]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 7c2101: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 5.0; // 7c2105: fmul qword ptr [0x9688a0]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c210b: faddp st(1)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 7c210d: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] + R.st[0]; // 7c2111: fadd st(0), st(0)
        pc = 36; continue; // 7c2113: jmp 0x7c2131
      case 35: // 7c2115
        R.st[0] = R.st[0] * 1.5; // 7c2115: fmul qword ptr [0x968940]
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 7c211b: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] * 2.5; // 7c211f: fmul qword ptr [0x968e18]
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c2125: faddp st(1)
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 7c2127: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 6.0; // 7c212b: fmul qword ptr [0x969000]
        pc = 36; continue;
      case 36: // 7c2131
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 7c2131: faddp st(1)
        R.edi = (R.pop()) | 0; // 7c2133: pop edi
        R.esi = (R.pop()) | 0; // 7c2134: pop esi
        R.ebp = (R.pop()) | 0; // 7c2135: pop ebp
        R.ebx = (R.pop()) | 0; // 7c2136: pop ebx
        R.st[0] = R.st[0] * 0.1; // 7c2137: fmul qword ptr [0x967880]
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 7c213d: add esp, 0x20c
        R.rv = R.ret(4, true); return -1; // 7c2143: ret 0x10
      default: return pc;
    }
  }
}
export function f_7c1e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 37) throw new Error(`f_7c1e30: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_7c1e30_0(R, pc); break;
      case 1: np = f_7c1e30_1(R, pc); break;
      case 2: np = f_7c1e30_2(R, pc); break;
      case 3: np = f_7c1e30_3(R, pc); break;
      case 4: np = f_7c1e30_4(R, pc); break;
      case 5: np = f_7c1e30_5(R, pc); break;
      default: throw new Error(`f_7c1e30: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_7c1e30: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_7c1e30.shared = true;
