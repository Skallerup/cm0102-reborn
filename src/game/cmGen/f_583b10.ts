// 0x583b10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 48e3e0=7tc, 51a150=2tc, 5999a0=1tc, 5a0590=1tc, 9058b0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_583b10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x583b10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x583b10:
        R.push((R.ebx >>> 0)); // 583b10: push ebx
        R.push((R.esi >>> 0)); // 583b11: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 583b12: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 583b16: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 583b17: xor edi, edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 583b19: mov ebx, ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x47) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583b1b: mov al, byte ptr [esi + 0x47]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 583b1e: cmp al, 0xff
        if (R.zf) { pc = 0x583b27; continue; } // 583b20: je 0x583b27
        pc = 0x583b22; continue;
      case 0x583b22:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x48) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583b22: mov cl, byte ptr [esi + 0x48]
        pc = 0x583b2d; continue; // 583b25: jmp 0x583b2d
      case 0x583b27:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583b27: mov al, byte ptr [esi + 0x43]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583b2a: mov cl, byte ptr [esi + 0x44]
        pc = 0x583b2d; continue;
      case 0x583b2d:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 583b2d: cmp al, cl
        if (R.cLE) { pc = 0x583b4a; continue; } // 583b2f: jle 0x583b4a
        pc = 0x583b31; continue;
      case 0x583b31:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 583b31: mov eax, dword ptr [esi + 0x1c]
        R.push(0x2); // 583b34: push 2
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 583b36: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 583b39: push ecx
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 583b3a: mov ecx, dword ptr [0xde1f58]
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 583b40: call 0x9058b0
        R.edi = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 583b45: mov edi, dword ptr [esi + 0x1c]
        pc = 0x583b8d; continue; // 583b48: jmp 0x583b8d
      case 0x583b4a:
        if (!R.cL) { pc = 0x583b65; continue; } // 583b4a: jge 0x583b65
        pc = 0x583b4c; continue;
      case 0x583b4c:
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 583b4c: mov edx, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 583b4f: mov ecx, dword ptr [0xde1f58]
        R.push(0x2); // 583b55: push 2
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 583b57: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 583b5a: push eax
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 583b5b: call 0x9058b0
        R.edi = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 583b60: mov edi, dword ptr [esi + 0x20]
        pc = 0x583b8d; continue; // 583b63: jmp 0x583b8d
      case 0x583b65:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 583b65: mov ecx, dword ptr [esi + 0x1c]
        R.push(0x1); // 583b68: push 1
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 583b6a: mov edx, dword ptr [ecx + 0x53]
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 583b6d: mov ecx, dword ptr [0xde1f58]
        R.push((R.edx >>> 0)); // 583b73: push edx
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 583b74: call 0x9058b0
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 583b79: mov eax, dword ptr [esi + 0x20]
        R.push(0x1); // 583b7c: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 583b7e: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 583b81: push ecx
        R.ecx = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 583b82: mov ecx, dword ptr [0xde1f58]
        R.call(0x9058b0, { n: 2, thisEcx: true, calleeClean: true }); // 583b88: call 0x9058b0
        pc = 0x583b8d; continue;
      case 0x583b8d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 583b8d: mov al, byte ptr [esi + 0x42]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 583b90: cmp al, 0xff
        if (R.cLE) { pc = 0x583c35; continue; } // 583b92: jle 0x583c35
        pc = 0x583b98; continue;
      case 0x583b98:
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 583b98: cmp al, 0xc
        if (!R.cL) { pc = 0x583c35; continue; } // 583b9a: jge 0x583c35
        pc = 0x583ba0; continue;
      case 0x583ba0:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 583ba0: test edi, edi
        if (R.zf) { pc = 0x583bcd; continue; } // 583ba2: je 0x583bcd
        pc = 0x583ba4; continue;
      case 0x583ba4:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 583ba4: mov ecx, dword ptr [0xae2a38]
        R.push(0x30d40); // 583baa: push 0x30d40
        R.push((R.edi >>> 0)); // 583baf: push edi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 583bb0: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 583bb5: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 583bb7: call 0x5999a0
        R.push(0xfffffffe); // 583bbc: push -2
        R.push((R.esi >>> 0)); // 583bbe: push esi
        R.push(0x0); // 583bbf: push 0
        R.push(0xffffffff); // 583bc1: push -1
        R.push(0x0); // 583bc3: push 0
        R.push(0x30d40); // 583bc5: push 0x30d40
        R.push((R.edi >>> 0)); // 583bca: push edi
        pc = 0x583c2e; continue; // 583bcb: jmp 0x583c2e
      case 0x583bcd:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 583bcd: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 583bd0: mov ecx, dword ptr [0xae2a38]
        R.push(0x186a0); // 583bd6: push 0x186a0
        R.push((R.edx >>> 0)); // 583bdb: push edx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 583bdc: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 583be1: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 583be3: call 0x5999a0
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 583be8: mov eax, dword ptr [esi + 0x20]
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 583beb: mov ecx, dword ptr [0xae2a38]
        R.push(0x186a0); // 583bf1: push 0x186a0
        R.push((R.eax >>> 0)); // 583bf6: push eax
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 583bf7: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 583bfc: mov ecx, eax
        R.call(0x5999a0, { n: 1, thisEcx: true, calleeClean: true }); // 583bfe: call 0x5999a0
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 583c03: mov ecx, dword ptr [esi + 0x1c]
        R.push(0xfffffffe); // 583c06: push -2
        R.push((R.esi >>> 0)); // 583c08: push esi
        R.push(0x0); // 583c09: push 0
        R.push(0xffffffff); // 583c0b: push -1
        R.push(0x0); // 583c0d: push 0
        R.push(0x186a0); // 583c0f: push 0x186a0
        R.push((R.ecx >>> 0)); // 583c14: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 583c15: mov ecx, ebx
        R.call(0x48e3e0, { n: 7, thisEcx: true, calleeClean: true }); // 583c17: call 0x48e3e0
        R.edx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 583c1c: mov edx, dword ptr [esi + 0x20]
        R.push(0xfffffffe); // 583c1f: push -2
        R.push((R.esi >>> 0)); // 583c21: push esi
        R.push(0x0); // 583c22: push 0
        R.push(0xffffffff); // 583c24: push -1
        R.push(0x0); // 583c26: push 0
        R.push(0x186a0); // 583c28: push 0x186a0
        R.push((R.edx >>> 0)); // 583c2d: push edx
        pc = 0x583c2e; continue;
      case 0x583c2e:
        R.ecx = ((R.ebx >>> 0)) | 0; // 583c2e: mov ecx, ebx
        R.call(0x48e3e0, { n: 7, thisEcx: true, calleeClean: true }); // 583c30: call 0x48e3e0
        pc = 0x583c35; continue;
      case 0x583c35:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 583c35: mov eax, dword ptr [esp + 0x14]
        R.ecx = ((R.ebx >>> 0)) | 0; // 583c39: mov ecx, ebx
        R.push((R.eax >>> 0)); // 583c3b: push eax
        R.push((R.esi >>> 0)); // 583c3c: push esi
        R.call(0x51a150, { n: 2, thisEcx: true, calleeClean: true }); // 583c3d: call 0x51a150
        R.edi = (R.pop()) | 0; // 583c42: pop edi
        R.esi = (R.pop()) | 0; // 583c43: pop esi
        R.ebx = (R.pop()) | 0; // 583c44: pop ebx
        return R.ret(2); // 583c45: ret 8
      default: throw new Error(`f_583b10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
