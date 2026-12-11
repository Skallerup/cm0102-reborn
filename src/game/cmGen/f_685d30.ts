// 0x685d30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 49f570=4tc, 5e8290=9, 685f60=6tc, 90d130=0, 944c9f=0, 944cff=14t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_685d30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x685d30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x685d30:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 685d30: sub esp, 0x210
        R.push((R.esi >>> 0)); // 685d36: push esi
        R.push((R.edi >>> 0)); // 685d37: push edi
        R.edi = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 685d38: mov edi, dword ptr [esp + 0x21c]
        R.esi = ((R.ecx >>> 0)) | 0; // 685d3f: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 685d41: test edi, edi
        if (!R.zf) { pc = 0x685daf; continue; } // 685d43: jne 0x685daf
        pc = 0x685d45; continue;
      case 0x685d45:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 685d45: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 685d49: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 685d50: push eax
        R.push((R.ecx >>> 0)); // 685d51: push ecx
        R.push((R.edi >>> 0)); // 685d52: push edi
        R.push((R.edi >>> 0)); // 685d53: push edi
        R.push(0x9f15f4); // 685d54: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 685d59: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 685d5e: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 685d61: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 685d65: lea eax, [esp + 0x118]
        R.push(0xc7f); // 685d6c: push 0xc7f
        R.push((R.edx >>> 0)); // 685d71: push edx
        R.push((R.eax >>> 0)); // 685d72: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 685d73: call 0x90d130
        R.push((R.eax >>> 0)); // 685d78: push eax
        R.push(0x9870e8); // 685d79: push 0x9870e8
        R.push(0xae24d0); // 685d7e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 685d83: call 0x944c9f
        R.push((R.edi >>> 0)); // 685d88: push edi
        R.push(0xae24d0); // 685d89: push 0xae24d0
        R.push(0x9870e0); // 685d8e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 685d93: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 685d98: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 685d9b: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 685da1: or eax, 0xffffffff
        R.edi = (R.pop()) | 0; // 685da4: pop edi
        R.esi = (R.pop()) | 0; // 685da5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 685da6: add esp, 0x210
        return R.ret(2); // 685dac: ret 8
      case 0x685daf:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 685daf: lea ecx, [esp + 0x10]
        R.push(0xae2c90); // 685db3: push 0xae2c90
        R.push((R.ecx >>> 0)); // 685db8: push ecx
        R.ecx = (((R.esi + 0xc9) | 0)) | 0; // 685db9: lea ecx, [esi + 0xc9]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 685dbf: call 0x417c10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685dc4: mov cl, byte ptr [esi + 0x44]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 685dc7: cmp cl, 0xff
        if (!R.zf) { pc = 0x685ed8; continue; } // 685dca: jne 0x685ed8
        pc = 0x685dd0; continue;
      case 0x685dd0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 685dd0: mov al, byte ptr [edi + 0x42]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 685dd3: cmp al, cl
        if (R.zf) { pc = 0x685ed8; continue; } // 685dd5: je 0x685ed8
        pc = 0x685ddb; continue;
      case 0x685ddb:
        R.edx = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 685ddb: mov edx, dword ptr [esi + 0x30]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 685dde: movsx ecx, al
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 685de1: cmp ecx, edx
        if (!R.cLE) { pc = 0x685e08; continue; } // 685de3: jg 0x685e08
        pc = 0x685de5; continue;
      case 0x685de5:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 685de5: test al, al
        if (R.cL) { pc = 0x685e08; continue; } // 685de7: jl 0x685e08
        pc = 0x685de9; continue;
      case 0x685de9:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 685de9: mov edx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 685dec: mov ecx, dword ptr [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 685def: mov edx, dword ptr [esp + 0x220]
        R.push((R.edx >>> 0)); // 685df6: push edx
        R.push((R.edi >>> 0)); // 685df7: push edi
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 685df8: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x4) | 0) >>> 0)); // 685dfa: call dword ptr [eax + 4]
        R.edi = (R.pop()) | 0; // 685dfd: pop edi
        R.esi = (R.pop()) | 0; // 685dfe: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 685dff: add esp, 0x210
        return R.ret(2); // 685e05: ret 8
      case 0x685e08:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 685e08: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 685e0f: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 685e13: push eax
        R.push((R.ecx >>> 0)); // 685e14: push ecx
        R.push(0x0); // 685e15: push 0
        R.push(0x0); // 685e17: push 0
        R.push(0x9f15f4); // 685e19: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 685e1e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 685e23: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 685e26: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 685e2d: lea eax, [esp + 0x18]
        R.push(0xc8e); // 685e31: push 0xc8e
        R.push((R.edx >>> 0)); // 685e36: push edx
        R.push((R.eax >>> 0)); // 685e37: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 685e38: call 0x90d130
        R.push((R.eax >>> 0)); // 685e3d: push eax
        R.push(0x9870e8); // 685e3e: push 0x9870e8
        R.push(0xae24d0); // 685e43: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 685e48: call 0x944c9f
        R.push(0x0); // 685e4d: push 0
        R.push(0xae24d0); // 685e4f: push 0xae24d0
        R.push(0x9870e0); // 685e54: push 0x9870e0
        R.call(0x5e8290, { n: 0, thisEcx: false, calleeClean: false }); // 685e59: call 0x5e8290
        R.ecx = (((R.esp + 0x13c) | 0)) | 0; // 685e5e: lea ecx, [esp + 0x13c]
        R.edx = (((R.esp + 0x3c) | 0)) | 0; // 685e65: lea edx, [esp + 0x3c]
        R.push((R.ecx >>> 0)); // 685e69: push ecx
        R.push((R.edx >>> 0)); // 685e6a: push edx
        R.push(0x0); // 685e6b: push 0
        R.push(0x0); // 685e6d: push 0
        R.push(0x9f15f4); // 685e6f: push 0x9f15f4
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 685e74: mov dword ptr [0xb67a34], 0
        R.call(0x944cff, { n: 14, thisEcx: true, calleeClean: false }); // 685e7e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 685e83: add esp, 0x38
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 685e86: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 685e8d: lea ecx, [esp + 0x18]
        R.push(0xc8f); // 685e91: push 0xc8f
        R.push((R.eax >>> 0)); // 685e96: push eax
        R.push((R.ecx >>> 0)); // 685e97: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 685e98: call 0x90d130
        R.push((R.eax >>> 0)); // 685e9d: push eax
        R.push(0x9870e8); // 685e9e: push 0x9870e8
        R.push(0xae24d0); // 685ea3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 685ea8: call 0x944c9f
        R.push(0x0); // 685ead: push 0
        R.push(0xae24d0); // 685eaf: push 0xae24d0
        R.push(0x9870e0); // 685eb4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 685eb9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 685ebe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 685ec1: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 685ecb: xor eax, eax
        R.edi = (R.pop()) | 0; // 685ecd: pop edi
        R.esi = (R.pop()) | 0; // 685ece: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 685ecf: add esp, 0x210
        return R.ret(2); // 685ed5: ret 8
      case 0x685ed8:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edi + 0x42) | 0) >>> 0), 8); // 685ed8: cmp cl, byte ptr [edi + 0x42]
        if (R.zf) { pc = 0x685eef; continue; } // 685edb: je 0x685eef
        pc = 0x685edd; continue;
      case 0x685edd:
        R.sub(((R.ecx >>> 0) & 0xff), 0xfe, 8); // 685edd: cmp cl, 0xfe
        if (R.zf) { pc = 0x685eef; continue; } // 685ee0: je 0x685eef
        pc = 0x685ee2; continue;
      case 0x685ee2:
        R.edi = (R.pop()) | 0; // 685ee2: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 685ee3: xor eax, eax
        R.esi = (R.pop()) | 0; // 685ee5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 685ee6: add esp, 0x210
        return R.ret(2); // 685eec: ret 8
      case 0x685eef:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 685eef: mov cx, word ptr [esi + 0x3e]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 685ef3: lea edx, [esp + 8]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 685ef7: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 685efb: push edx
        R.edx = (R.m.u32(((R.esi + 0xb1) | 0) >>> 0)) | 0; // 685efc: mov edx, dword ptr [esi + 0xb1]
        R.push((R.eax >>> 0)); // 685f02: push eax
        R.push(0x1); // 685f03: push 1
        R.push((R.ecx >>> 0)); // 685f05: push ecx
        R.push((R.edx >>> 0)); // 685f06: push edx
        R.push((R.edi >>> 0)); // 685f07: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 685f08: mov ecx, esi
        R.call(0x685f60, { n: 6, thisEcx: true, calleeClean: true }); // 685f0a: call 0x685f60
        R.sub(R.m.u8(((R.esi + 0x44) | 0) >>> 0), 0xfe, 8); // 685f0f: cmp byte ptr [esi + 0x44], 0xfe
        if (R.zf) { pc = 0x685f4f; continue; } // 685f13: je 0x685f4f
        pc = 0x685f15; continue;
      case 0x685f15:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 685f15: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 685f1a: test eax, eax
        if (R.zf) { pc = 0x685f4f; continue; } // 685f1c: je 0x685f4f
        pc = 0x685f1e; continue;
      case 0x685f1e:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 685f1e: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 685f21: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 685f23: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 685f26: test eax, eax
        if (R.zf) { pc = 0x685f4f; continue; } // 685f28: je 0x685f4f
        pc = 0x685f2a; continue;
      case 0x685f2a:
        R.eax = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 685f2a: mov eax, dword ptr [eax + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 685f2d: test eax, eax
        if (R.zf) { pc = 0x685f4f; continue; } // 685f2f: je 0x685f4f
        pc = 0x685f31; continue;
      case 0x685f31:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 685f31: mov ecx, dword ptr [esp + 0x220]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 685f38: test ecx, ecx
        if (R.zf) { pc = 0x685f4f; continue; } // 685f3a: je 0x685f4f
        pc = 0x685f3c; continue;
      case 0x685f3c:
        R.edx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 685f3c: mov edx, dword ptr [esp + 8]
        R.push((R.edx >>> 0)); // 685f40: push edx
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 685f41: mov edx, dword ptr [esp + 0x10]
        R.push((R.edx >>> 0)); // 685f45: push edx
        R.push((R.ecx >>> 0)); // 685f46: push ecx
        R.push((R.edi >>> 0)); // 685f47: push edi
        R.ecx = ((R.eax >>> 0)) | 0; // 685f48: mov ecx, eax
        R.call(0x49f570, { n: 4, thisEcx: true, calleeClean: true }); // 685f4a: call 0x49f570
        pc = 0x685f4f; continue;
      case 0x685f4f:
        R.edi = (R.pop()) | 0; // 685f4f: pop edi
        R.eax = (0x1) | 0; // 685f50: mov eax, 1
        R.esi = (R.pop()) | 0; // 685f55: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 685f56: add esp, 0x210
        return R.ret(2); // 685f5c: ret 8
      default: throw new Error(`f_685d30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
