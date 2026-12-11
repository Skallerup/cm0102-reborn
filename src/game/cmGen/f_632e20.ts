// 0x632e20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549f70=4tc, 7683c0=10tc, 768720=7c, 768b20=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632e20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632e20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632e20:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 632e20: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 632e23: push ebx
        R.push((R.esi >>> 0)); // 632e24: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 632e25: mov esi, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 632e29: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 632e2a: mov edi, ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632e2c: mov ax, word ptr [esi + 2]
        R.sub(((R.eax >>> 0) & 0xffff), 0x7d1, 16); // 632e30: cmp ax, 0x7d1
        if (R.zf) { pc = 0x632fa3; continue; } // 632e34: je 0x632fa3
        pc = 0x632e3a; continue;
      case 0x632e3a:
        R.push(0xffffffff); // 632e3a: push -1
        R.push((R.eax >>> 0)); // 632e3c: push eax
        R.push(0x4); // 632e3d: push 4
        R.push(0x6); // 632e3f: push 6
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 632e41: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 632e45: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 632e4a: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 632e4c: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 632e4f: mov dword ptr [esp + 0xc], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632e53: mov dx, word ptr [esp + 0xe]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 632e58: cmp dx, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 632e5c: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x632e8c; continue; } // 632e60: jne 0x632e8c
        pc = 0x632e62; continue;
      case 0x632e62:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 632e62: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x632e8c; continue; } // 632e65: jne 0x632e8c
        pc = 0x632e67; continue;
      case 0x632e67:
        R.eax = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 632e67: mov eax, dword ptr [0xad9c60]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632e6c: mov edx, dword ptr [edi + 4]
        R.push(0xffffffff); // 632e6f: push -1
        R.push(0x2); // 632e71: push 2
        R.ecx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 632e73: mov ecx, dword ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 632e76: mov eax, dword ptr [edx]
        R.push(0xffffffff); // 632e78: push -1
        R.push(0xffffffff); // 632e7a: push -1
        R.push(0xffffffff); // 632e7c: push -1
        R.push(0xffffffff); // 632e7e: push -1
        R.push(0xffffffff); // 632e80: push -1
        R.push((R.ecx >>> 0)); // 632e82: push ecx
        R.push((R.eax >>> 0)); // 632e83: push eax
        R.push((R.esi >>> 0)); // 632e84: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632e85: mov ecx, edi
        R.call(0x7683c0, { n: 10, thisEcx: true, calleeClean: true }); // 632e87: call 0x7683c0
        pc = 0x632e8c; continue;
      case 0x632e8c:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632e8c: mov ax, word ptr [esi + 2]
        R.push(0xffffffff); // 632e90: push -1
        R.push((R.eax >>> 0)); // 632e92: push eax
        R.push(0x5); // 632e93: push 5
        R.push(0x6); // 632e95: push 6
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 632e97: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 632e9b: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 632ea0: mov ecx, dword ptr [eax]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 632ea2: mov edx, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 632ea5: mov dword ptr [esp + 0xc], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632ea9: mov ax, word ptr [esp + 0xe]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 632eae: cmp ax, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 632eb2: mov dword ptr [esp + 0x10], edx
        if (!R.zf) { pc = 0x632ef2; continue; } // 632eb6: jne 0x632ef2
        pc = 0x632eb8; continue;
      case 0x632eb8:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 632eb8: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x632ef2; continue; } // 632ebb: jne 0x632ef2
        pc = 0x632ebd; continue;
      case 0x632ebd:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632ebd: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 632ec0: mov ecx, dword ptr [0xad9c60]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 632ec6: mov eax, dword ptr [edx]
        R.ebx = (R.m.u32(((R.ecx + 0x10) | 0) >>> 0)) | 0; // 632ec8: mov ebx, dword ptr [ecx + 0x10]
        R.push((R.eax >>> 0)); // 632ecb: push eax
        R.push((R.esi >>> 0)); // 632ecc: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632ecd: mov ecx, edi
        R.call(0x768b20, { n: 2, thisEcx: false, calleeClean: true }); // 632ecf: call 0x768b20
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632ed4: mov ecx, dword ptr [edi + 4]
        R.push(0xffffffff); // 632ed7: push -1
        R.push(0x3); // 632ed9: push 3
        R.push(0xffffffff); // 632edb: push -1
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 632edd: mov edx, dword ptr [ecx + 4]
        R.push(0xffffffff); // 632ee0: push -1
        R.push(0xffffffff); // 632ee2: push -1
        R.push(0xffffffff); // 632ee4: push -1
        R.push(0xffffffff); // 632ee6: push -1
        R.push((R.ebx >>> 0)); // 632ee8: push ebx
        R.push((R.edx >>> 0)); // 632ee9: push edx
        R.push((R.esi >>> 0)); // 632eea: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632eeb: mov ecx, edi
        R.call(0x7683c0, { n: 10, thisEcx: true, calleeClean: true }); // 632eed: call 0x7683c0
        pc = 0x632ef2; continue;
      case 0x632ef2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632ef2: mov ax, word ptr [esi + 2]
        R.push(0xffffffff); // 632ef6: push -1
        R.push((R.eax >>> 0)); // 632ef8: push eax
        R.push(0x5); // 632ef9: push 5
        R.push(0x10); // 632efb: push 0x10
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 632efd: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 632f01: call 0x549f70
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 632f06: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 632f08: mov eax, dword ptr [eax + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 632f0b: mov dword ptr [esp + 0xc], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 632f0f: mov dx, word ptr [esp + 0xe]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x2) | 0) >>> 0), 16); // 632f14: cmp dx, word ptr [esi + 2]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 632f18: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x632fa3; continue; } // 632f1c: jne 0x632fa3
        pc = 0x632f22; continue;
      case 0x632f22:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 632f22: cmp cx, word ptr [esi]
        if (!R.zf) { pc = 0x632fa3; continue; } // 632f25: jne 0x632fa3
        pc = 0x632f27; continue;
      case 0x632f27:
        R.eax = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 632f27: mov eax, dword ptr [0xad9c60]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632f2c: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0x9cfa08) | 0) >>> 0)) | 0; // 632f2f: mov ecx, dword ptr [0x9cfa08]
        R.push(0x0); // 632f35: push 0
        R.ebx = (R.m.u32(((R.eax + 0x10) | 0) >>> 0)) | 0; // 632f37: mov ebx, dword ptr [eax + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 632f3a: mov eax, dword ptr [edx + 8]
        R.push(0x1); // 632f3d: push 1
        R.push(0x0); // 632f3f: push 0
        R.push((R.ecx >>> 0)); // 632f41: push ecx
        R.push((R.ebx >>> 0)); // 632f42: push ebx
        R.push((R.eax >>> 0)); // 632f43: push eax
        R.push((R.esi >>> 0)); // 632f44: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632f45: mov ecx, edi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 632f47: call 0x768720
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632f4c: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 632f4f: mov ecx, dword ptr [0x9cfa10]
        R.push(0x0); // 632f55: push 0
        R.push(0x1); // 632f57: push 1
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 632f59: mov eax, dword ptr [edx + 0xc]
        R.push(0x0); // 632f5c: push 0
        R.push((R.ecx >>> 0)); // 632f5e: push ecx
        R.push((R.ebx >>> 0)); // 632f5f: push ebx
        R.push((R.eax >>> 0)); // 632f60: push eax
        R.push((R.esi >>> 0)); // 632f61: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632f62: mov ecx, edi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 632f64: call 0x768720
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632f69: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 632f6c: mov ecx, dword ptr [0x9cfa1c]
        R.push(0x0); // 632f72: push 0
        R.push(0x1); // 632f74: push 1
        R.eax = (R.m.u32(((R.edx + 0x10) | 0) >>> 0)) | 0; // 632f76: mov eax, dword ptr [edx + 0x10]
        R.push(0x0); // 632f79: push 0
        R.push((R.ecx >>> 0)); // 632f7b: push ecx
        R.push((R.ebx >>> 0)); // 632f7c: push ebx
        R.push((R.eax >>> 0)); // 632f7d: push eax
        R.push((R.esi >>> 0)); // 632f7e: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632f7f: mov ecx, edi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 632f81: call 0x768720
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 632f86: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 632f89: mov ecx, dword ptr [0x9cfa18]
        R.push(0x0); // 632f8f: push 0
        R.push(0x1); // 632f91: push 1
        R.eax = (R.m.u32(((R.edx + 0x14) | 0) >>> 0)) | 0; // 632f93: mov eax, dword ptr [edx + 0x14]
        R.push(0x0); // 632f96: push 0
        R.push((R.ecx >>> 0)); // 632f98: push ecx
        R.push((R.ebx >>> 0)); // 632f99: push ebx
        R.push((R.eax >>> 0)); // 632f9a: push eax
        R.push((R.esi >>> 0)); // 632f9b: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 632f9c: mov ecx, edi
        R.call(0x768720, { n: 7, thisEcx: false, calleeClean: true }); // 632f9e: call 0x768720
        pc = 0x632fa3; continue;
      case 0x632fa3:
        R.edi = (R.pop()) | 0; // 632fa3: pop edi
        R.esi = (R.pop()) | 0; // 632fa4: pop esi
        R.ebx = (R.pop()) | 0; // 632fa5: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 632fa6: add esp, 0x10
        return R.ret(1); // 632fa9: ret 4
      default: throw new Error(`f_632e20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
