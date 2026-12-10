// 0x775cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 53b3d0=1, 5409b0=1, 5e8290=9, 5fd6b0=2c, 600a50=5, 62ed70=1tc, 68d1b0=0t, 76c060=1tc, 76d810=3c, 76f7d0=3c, 7701f0=4c, 775f90=4tc, 7762f0=3c, 896c60=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775cd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x775cd0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 775cd0: sub esp, 0x210
        R.sub(R.m.u16(((R.esp + 0x218) | 0) >>> 0), 0xe, 16); // 775cd6: cmp word ptr [esp + 0x218], 0xe
        R.push((R.ebx >>> 0)); // 775cdf: push ebx
        R.push((R.ebp >>> 0)); // 775ce0: push ebp
        R.push((R.esi >>> 0)); // 775ce1: push esi
        R.push((R.edi >>> 0)); // 775ce2: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 775ce3: mov edi, ecx
        if (R.cL) { pc = 0x775f7b; continue; } // 775ce5: jl 0x775f7b
        pc = 0x775ceb; continue;
      case 0x775ceb:
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 775ceb: mov esi, dword ptr [esp + 0x224]
        R.ebp = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 775cf2: mov ebp, dword ptr [esi + 0x24]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 775cf5: test ebp, ebp
        if (!R.zf) { pc = 0x775d62; continue; } // 775cf7: jne 0x775d62
        pc = 0x775cf9; continue;
      case 0x775cf9:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 775cf9: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 775cfd: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 775d04: push eax
        R.push((R.ecx >>> 0)); // 775d05: push ecx
        R.push((R.ebp >>> 0)); // 775d06: push ebp
        R.push((R.ebp >>> 0)); // 775d07: push ebp
        R.push(0xa5b2a4); // 775d08: push 0xa5b2a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 775d0d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 775d12: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 775d15: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 775d19: lea eax, [esp + 0x120]
        R.push(0x1e05); // 775d20: push 0x1e05
        R.push((R.edx >>> 0)); // 775d25: push edx
        R.push((R.eax >>> 0)); // 775d26: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 775d27: call 0x90d130
        R.push((R.eax >>> 0)); // 775d2c: push eax
        R.push(0x9870e8); // 775d2d: push 0x9870e8
        R.push(0xae24d0); // 775d32: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 775d37: call 0x944c9f
        R.push((R.ebp >>> 0)); // 775d3c: push ebp
        R.push(0xae24d0); // 775d3d: push 0xae24d0
        R.push(0x9870e0); // 775d42: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 775d47: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 775d4c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 775d4f: mov dword ptr [0xb67a34], ebp
        R.edi = (R.pop()) | 0; // 775d55: pop edi
        R.esi = (R.pop()) | 0; // 775d56: pop esi
        R.ebp = (R.pop()) | 0; // 775d57: pop ebp
        R.ebx = (R.pop()) | 0; // 775d58: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 775d59: add esp, 0x210
        return R.ret(2); // 775d5f: ret 8
      case 0x775d62:
        R.sub(R.m.u8(((R.esi + 0x28) | 0) >>> 0), 0xb, 8); // 775d62: cmp byte ptr [esi + 0x28], 0xb
        if (!R.zf) { pc = 0x775f7b; continue; } // 775d66: jne 0x775f7b
        pc = 0x775d6c; continue;
      case 0x775d6c:
        R.ebx = (R.m.u32(((R.ebp + 0x53) | 0) >>> 0)) | 0; // 775d6c: mov ebx, dword ptr [ebp + 0x53]
        R.push((R.ebp >>> 0)); // 775d6f: push ebp
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 775d70: mov eax, dword ptr [ebx]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 775d72: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 775d75: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 775d78: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 775d7b: mov eax, dword ptr [edi + 4]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 775d7e: lea ecx, [eax + edx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 775d81: mov dword ptr [esp + 0x18], ecx
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 775d85: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 775d8a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775d8d: test eax, eax
        if (R.zf) { pc = 0x775d98; continue; } // 775d8f: je 0x775d98
        pc = 0x775d91; continue;
      case 0x775d91:
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, 0x2); // 775d91: mov byte ptr [esp + 0x10], 2
        pc = 0x775da4; continue; // 775d96: jmp 0x775da4
      case 0x775d98:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775d98: mov al, byte ptr [esi + 0x5e]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 775d9b: shr al, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 775d9e: and al, 1
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 775da0: mov byte ptr [esp + 0x10], al
        pc = 0x775da4; continue;
      case 0x775da4:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 775da4: mov ecx, dword ptr [0xb63d28]
        R.push((R.esi >>> 0)); // 775daa: push esi
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 775dab: call 0x62ed70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775db0: test eax, eax
        if (R.zf) { pc = 0x775df6; continue; } // 775db2: je 0x775df6
        pc = 0x775db4; continue;
      case 0x775db4:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x51, 8); // 775db4: cmp byte ptr [eax], 0x51
        if (!R.zf) { pc = 0x775df6; continue; } // 775db7: jne 0x775df6
        pc = 0x775db9; continue;
      case 0x775db9:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 775db9: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 775dbf: push 1
        R.push(0x1); // 775dc1: push 1
        R.push((R.esi >>> 0)); // 775dc3: push esi
        R.push((R.ebp >>> 0)); // 775dc4: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 775dc5: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 775dca: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 775dd0: push 1
        R.push(0x0); // 775dd2: push 0
        R.push((R.esi >>> 0)); // 775dd4: push esi
        R.push((R.ebp >>> 0)); // 775dd5: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 775dd6: call 0x896c60
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775ddb: mov edx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 775ddf: push esi
        R.push((R.edx >>> 0)); // 775de0: push edx
        R.push((R.ebx >>> 0)); // 775de1: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 775de2: mov ecx, edi
        R.call(0x7762f0, { n: 3, thisEcx: false, calleeClean: true }); // 775de4: call 0x7762f0
        R.edi = (R.pop()) | 0; // 775de9: pop edi
        R.esi = (R.pop()) | 0; // 775dea: pop esi
        R.ebp = (R.pop()) | 0; // 775deb: pop ebp
        R.ebx = (R.pop()) | 0; // 775dec: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 775ded: add esp, 0x210
        return R.ret(2); // 775df3: ret 8
      case 0x775df6:
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 775df6: movsx eax, byte ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 775dfb: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 775dff: mov edx, dword ptr [0xae2c94]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775e05: lea eax, [eax + eax*4]
        R.push((R.edx >>> 0)); // 775e08: push edx
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 775e09: lea eax, [ecx + eax*4]
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 775e0c: mov ecx, dword ptr [0xae2c90]
        R.push((R.ecx >>> 0)); // 775e12: push ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 775e13: mov dword ptr [esp + 0x24], eax
        R.ecx = (((R.eax + 0x3a) | 0)) | 0; // 775e17: lea ecx, [eax + 0x3a]
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 775e1a: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775e1f: test eax, eax
        if (R.zf) { pc = 0x775f7b; continue; } // 775e21: je 0x775f7b
        pc = 0x775e27; continue;
      case 0x775e27:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 775e27: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 775e29: mov edx, dword ptr [esi + 0x24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775e2c: test eax, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 775e2e: mov dword ptr [esp + 0x18], edx
        if (R.zf) { pc = 0x775e74; continue; } // 775e32: je 0x775e74
        pc = 0x775e34; continue;
      case 0x775e34:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 775e34: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 775e37: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 775e3a: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 775e3c: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775e41: test eax, eax
        if (R.zf) { pc = 0x775e74; continue; } // 775e43: je 0x775e74
        pc = 0x775e45; continue;
      case 0x775e45:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 775e45: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 775e49: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 775e4b: cmp edx, dword ptr [ecx]
        if (!R.zf) { pc = 0x775e69; continue; } // 775e4d: jne 0x775e69
        pc = 0x775e4f; continue;
      case 0x775e4f:
        R.edx = (R.m.u32(((R.eax + 0xc) | 0) >>> 0)) | 0; // 775e4f: mov edx, dword ptr [eax + 0xc]
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 775e52: mov eax, dword ptr [eax + 8]
        R.push((R.edx >>> 0)); // 775e55: push edx
        R.push((R.eax >>> 0)); // 775e56: push eax
        R.ecx = (0xae2c90) | 0; // 775e57: mov ecx, 0xae2c90
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 775e5c: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775e61: test eax, eax
        if (!R.zf) { pc = 0x775f7b; continue; } // 775e63: jne 0x775f7b
        pc = 0x775e69; continue;
      case 0x775e69:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 775e69: mov ecx, dword ptr [edi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 775e6b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775e70: test eax, eax
        if (!R.zf) { pc = 0x775e45; continue; } // 775e72: jne 0x775e45
        pc = 0x775e74; continue;
      case 0x775e74:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775e74: mov ecx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 775e78: push ecx
        R.push((R.ebx >>> 0)); // 775e79: push ebx
        R.push((R.esi >>> 0)); // 775e7a: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 775e7b: mov ecx, edi
        R.call(0x76f7d0, { n: 3, thisEcx: false, calleeClean: true }); // 775e7d: call 0x76f7d0
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 775e82: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 775e88: push 1
        R.push(0x1); // 775e8a: push 1
        R.push((R.esi >>> 0)); // 775e8c: push esi
        R.push((R.ebp >>> 0)); // 775e8d: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 775e8e: call 0x896c60
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 775e93: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 775e99: push 1
        R.push(0x0); // 775e9b: push 0
        R.push((R.esi >>> 0)); // 775e9d: push esi
        R.push((R.ebp >>> 0)); // 775e9e: push ebp
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 775e9f: call 0x896c60
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775ea4: mov edx, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 775ea8: push esi
        R.push((R.edx >>> 0)); // 775ea9: push edx
        R.push((R.ebx >>> 0)); // 775eaa: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 775eab: mov ecx, edi
        R.call(0x7762f0, { n: 3, thisEcx: false, calleeClean: true }); // 775ead: call 0x7762f0
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 775eb2: mov eax, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775eb6: mov dl, byte ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x45) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775eba: mov cl, byte ptr [eax + 0x45]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 775ebd: inc cl
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 775ebf: cmp dl, 2
        R.m.w8(((R.eax + 0x45) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 775ec2: mov byte ptr [eax + 0x45], cl
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 775ec5: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 775ec9: sete al
        R.push((R.eax >>> 0)); // 775ecc: push eax
        R.push((R.ecx >>> 0)); // 775ecd: push ecx
        R.push((R.esi >>> 0)); // 775ece: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 775ecf: mov ecx, edi
        R.call(0x76d810, { n: 3, thisEcx: false, calleeClean: true }); // 775ed1: call 0x76d810
        R.push(0x0); // 775ed6: push 0
        R.push(0x0); // 775ed8: push 0
        R.push(0x1); // 775eda: push 1
        R.push(0x0); // 775edc: push 0
        R.push((R.ebp >>> 0)); // 775ede: push ebp
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 775edf: mov byte ptr [esp + 0x28], al
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 775ee3: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 775ee8: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775eeb: test eax, eax
        if (!R.zf) { pc = 0x775f17; continue; } // 775eed: jne 0x775f17
        pc = 0x775eef; continue;
      case 0x775eef:
        R.eax = (R.m.u32(((R.ebp + 0xcf) | 0) >>> 0)) | 0; // 775eef: mov eax, dword ptr [ebp + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775ef5: test eax, eax
        if (!R.zf) { pc = 0x775f40; continue; } // 775ef7: jne 0x775f40
        pc = 0x775ef9; continue;
      case 0x775ef9:
        R.push(0x0); // 775ef9: push 0
        R.push(0x0); // 775efb: push 0
        R.push(0x1); // 775efd: push 1
        R.push(0x0); // 775eff: push 0
        R.push((R.ebx >>> 0)); // 775f01: push ebx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 775f02: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 775f07: add esp, 4
        R.push((R.eax >>> 0)); // 775f0a: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 775f0b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 775f10: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775f13: test eax, eax
        if (R.zf) { pc = 0x775f40; continue; } // 775f15: je 0x775f40
        pc = 0x775f17; continue;
      case 0x775f17:
        R.push((R.ebx >>> 0)); // 775f17: push ebx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 775f18: call 0x53b3d0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775f1d: mov cl, byte ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 775f21: mov eax, dword ptr [eax + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 775f27: add esp, 4
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 775f2a: test cl, cl
        if (R.zf) { pc = 0x775f68; continue; } // 775f2c: je 0x775f68
        pc = 0x775f2e; continue;
      case 0x775f2e:
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 775f2e: mov ecx, dword ptr [0xb63c98]
        R.push(0x0); // 775f34: push 0
        R.push((R.eax >>> 0)); // 775f36: push eax
        R.call(0x5fd6b0, { n: 2, thisEcx: false, calleeClean: true }); // 775f37: call 0x5fd6b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775f3c: test eax, eax
        if (!R.zf) { pc = 0x775f68; continue; } // 775f3e: jne 0x775f68
        pc = 0x775f40; continue;
      case 0x775f40:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 775f40: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775f44: mov eax, dword ptr [esp + 0x10]
        R.push((R.esi >>> 0)); // 775f48: push esi
        R.push((R.edx >>> 0)); // 775f49: push edx
        R.push((R.eax >>> 0)); // 775f4a: push eax
        R.push((R.ebx >>> 0)); // 775f4b: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 775f4c: mov ecx, edi
        R.call(0x775f90, { n: 4, thisEcx: true, calleeClean: true }); // 775f4e: call 0x775f90
        R.push((R.ebx >>> 0)); // 775f53: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 775f54: mov ecx, edi
        R.call(0x76c060, { n: 1, thisEcx: true, calleeClean: true }); // 775f56: call 0x76c060
        R.edi = (R.pop()) | 0; // 775f5b: pop edi
        R.esi = (R.pop()) | 0; // 775f5c: pop esi
        R.ebp = (R.pop()) | 0; // 775f5d: pop ebp
        R.ebx = (R.pop()) | 0; // 775f5e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 775f5f: add esp, 0x210
        return R.ret(2); // 775f65: ret 8
      case 0x775f68:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 775f68: mov ecx, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 775f6c: mov edx, dword ptr [esp + 0x10]
        R.push((R.ecx >>> 0)); // 775f70: push ecx
        R.push((R.edx >>> 0)); // 775f71: push edx
        R.push((R.ebx >>> 0)); // 775f72: push ebx
        R.push((R.esi >>> 0)); // 775f73: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 775f74: mov ecx, edi
        R.call(0x7701f0, { n: 4, thisEcx: false, calleeClean: true }); // 775f76: call 0x7701f0
        pc = 0x775f7b; continue;
      case 0x775f7b:
        R.edi = (R.pop()) | 0; // 775f7b: pop edi
        R.esi = (R.pop()) | 0; // 775f7c: pop esi
        R.ebp = (R.pop()) | 0; // 775f7d: pop ebp
        R.ebx = (R.pop()) | 0; // 775f7e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 775f7f: add esp, 0x210
        return R.ret(2); // 775f85: ret 8
      default: throw new Error(`f_775cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
