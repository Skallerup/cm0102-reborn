// 0x403c80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3ce0=11, 5e3dd0=5, 5e5df0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_403c80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x403c80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x403c80:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 403c80: sub esp, 0x200
        R.push((R.esi >>> 0)); // 403c86: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 403c87: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xbed) | 0) >>> 0)) | 0; // 403c89: mov eax, dword ptr [esi + 0xbed]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 403c8f: test eax, eax
        if (!R.zf) { pc = 0x403cfe; continue; } // 403c91: jne 0x403cfe
        pc = 0x403c93; continue;
      case 0x403c93:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 403c93: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 403c97: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 403c9e: push eax
        R.push((R.ecx >>> 0)); // 403c9f: push ecx
        R.push(0x0); // 403ca0: push 0
        R.push(0x0); // 403ca2: push 0
        R.push(0x9873c0); // 403ca4: push 0x9873c0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 403ca9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 403cae: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 403cb1: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 403cb5: lea eax, [esp + 0x104]
        R.push(0x366); // 403cbc: push 0x366
        R.push((R.edx >>> 0)); // 403cc1: push edx
        R.push((R.eax >>> 0)); // 403cc2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 403cc3: call 0x90d130
        R.push((R.eax >>> 0)); // 403cc8: push eax
        R.push(0x9870e8); // 403cc9: push 0x9870e8
        R.push(0xae24d0); // 403cce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 403cd3: call 0x944c9f
        R.push(0x0); // 403cd8: push 0
        R.push(0xae24d0); // 403cda: push 0xae24d0
        R.push(0x9870e0); // 403cdf: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 403ce4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 403ce9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 403cec: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 403cf6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 403cf7: add esp, 0x200
        return R.ret(0); // 403cfd: ret 
      case 0x403cfe:
        R.eax = (R.m.u32(((R.esi + 0xba6) | 0) >>> 0)) | 0; // 403cfe: mov eax, dword ptr [esi + 0xba6]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 403d04: test eax, eax
        if (!R.zf) { pc = 0x403d34; continue; } // 403d06: jne 0x403d34
        pc = 0x403d08; continue;
      case 0x403d08:
        R.ecx = (R.m.u32(((R.esi + 0xb86) | 0) >>> 0)) | 0; // 403d08: mov ecx, dword ptr [esi + 0xb86]
        R.edx = (R.m.u32(((R.esi + 0xb82) | 0) >>> 0)) | 0; // 403d0e: mov edx, dword ptr [esi + 0xb82]
        R.eax = (R.m.u32(((R.esi + 0xb7e) | 0) >>> 0)) | 0; // 403d14: mov eax, dword ptr [esi + 0xb7e]
        R.push(0x0); // 403d1a: push 0
        R.push((R.ecx >>> 0)); // 403d1c: push ecx
        R.ecx = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403d1d: mov ecx, dword ptr [esi + 0xb7a]
        R.push((R.edx >>> 0)); // 403d23: push edx
        R.push((R.eax >>> 0)); // 403d24: push eax
        R.push((R.ecx >>> 0)); // 403d25: push ecx
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 403d26: call 0x5e3dd0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 403d2b: add esp, 0x14
        R.m.w32(((R.esi + 0xba6) | 0) >>> 0, (R.eax >>> 0)); // 403d2e: mov dword ptr [esi + 0xba6], eax
        pc = 0x403d34; continue;
      case 0x403d34:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403d34: mov cl, byte ptr [esi + 0xbaa]
        R.push((R.ebx >>> 0)); // 403d3a: push ebx
        R.push((R.edi >>> 0)); // 403d3b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 403d3c: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 403d3e: xor ebx, ebx
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 403d40: cmp cl, 1
        R.eax = (0x30) | 0; // 403d43: mov eax, 0x30
        if (!R.zf) { pc = 0x403d56; continue; } // 403d48: jne 0x403d56
        pc = 0x403d4a; continue;
      case 0x403d4a:
        R.edi = (0x2) | 0; // 403d4a: mov edi, 2
        R.eax = (0x70) | 0; // 403d4f: mov eax, 0x70
        R.ebx = ((R.edi >>> 0)) | 0; // 403d54: mov ebx, edi
        pc = 0x403d56; continue;
      case 0x403d56:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403d56: mov dx, word ptr [0xae317e]
        R.ecx = (R.m.u32(((R.esi + 0xb82) | 0) >>> 0)) | 0; // 403d5d: mov ecx, dword ptr [esi + 0xb82]
        R.push(0x0); // 403d63: push 0
        R.push((R.edx >>> 0)); // 403d65: push edx
        R.edx = (R.m.u32(((R.esi + 0xb7e) | 0) >>> 0)) | 0; // 403d66: mov edx, dword ptr [esi + 0xb7e]
        R.push((R.eax >>> 0)); // 403d6c: push eax
        R.eax = (R.m.u32(((R.esi + 0xb8a) | 0) >>> 0)) | 0; // 403d6d: mov eax, dword ptr [esi + 0xb8a]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 403d73: dec eax
        R.push((R.eax >>> 0)); // 403d74: push eax
        R.eax = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403d75: mov eax, dword ptr [esi + 0xb7a]
        R.push((R.ecx >>> 0)); // 403d7b: push ecx
        R.push((R.edx >>> 0)); // 403d7c: push edx
        R.push((R.eax >>> 0)); // 403d7d: push eax
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 403d7e: call 0x5e5df0
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 403d83: xor edx, edx
        R.eax = (0x14) | 0; // 403d85: mov eax, 0x14
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cd6bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403d8a: mov dl, byte ptr [0x9cd6bd]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403d90: mov cx, word ptr [0xaebdea]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403d97: sub eax, edx
        R.push(0x9cd6bc); // 403d99: push 0x9cd6bc
        R.edx = R.eax < 0 ? -1 : 0; // 403d9e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403d9f: sub eax, edx
        R.edx = (R.m.u32(((R.esi + 0xb7e) | 0) >>> 0)) | 0; // 403da1: mov edx, dword ptr [esi + 0xb7e]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 403da7: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403da9: add eax, edx
        R.push((R.ecx >>> 0)); // 403dab: push ecx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 403dac: add eax, edi
        R.edi = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403dae: mov edi, dword ptr [esi + 0xb7a]
        R.push((R.eax >>> 0)); // 403db4: push eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 403db5: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd6bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403db7: mov al, byte ptr [0x9cd6bc]
        R.ecx = ((R.eax >>> 0)) | 0; // 403dbc: mov ecx, eax
        R.eax = (0x14) | 0; // 403dbe: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 403dc3: sub eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 403dc5: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403dc6: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 403dc8: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 403dca: add eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 403dcc: add eax, ebx
        R.push((R.eax >>> 0)); // 403dce: push eax
        R.call(0x5e3ce0, { n: 0, thisEcx: false, calleeClean: false }); // 403dcf: call 0x5e3ce0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403dd4: mov dx, word ptr [0xaebdea]
        R.eax = (R.m.u32(((R.esi + 0xb8e) | 0) >>> 0)) | 0; // 403ddb: mov eax, dword ptr [esi + 0xb8e]
        R.ecx = (R.m.u32(((R.esi + 0xb82) | 0) >>> 0)) | 0; // 403de1: mov ecx, dword ptr [esi + 0xb82]
        R.push(0x0); // 403de7: push 0
        R.push((R.edx >>> 0)); // 403de9: push edx
        R.edx = (R.m.u32(((R.esi + 0xb8a) | 0) >>> 0)) | 0; // 403dea: mov edx, dword ptr [esi + 0xb8a]
        R.push(0x2); // 403df0: push 2
        R.push((R.eax >>> 0)); // 403df2: push eax
        R.eax = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403df3: mov eax, dword ptr [esi + 0xb7a]
        R.push((R.ecx >>> 0)); // 403df9: push ecx
        R.push((R.edx >>> 0)); // 403dfa: push edx
        R.push((R.eax >>> 0)); // 403dfb: push eax
        R.call(0x5e5df0, { n: 18, thisEcx: false, calleeClean: false }); // 403dfc: call 0x5e5df0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403e01: mov cx, word ptr [0xae317e]
        R.edx = (R.m.u32(((R.esi + 0xba2) | 0) >>> 0)) | 0; // 403e08: mov edx, dword ptr [esi + 0xba2]
        R.eax = (R.m.u32(((R.esi + 0xb82) | 0) >>> 0)) | 0; // 403e0e: mov eax, dword ptr [esi + 0xb82]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 403e14: add esp, 0x48
        R.push(0x0); // 403e17: push 0
        R.push((R.ecx >>> 0)); // 403e19: push ecx
        R.ecx = (R.m.u32(((R.esi + 0xb9e) | 0) >>> 0)) | 0; // 403e1a: mov ecx, dword ptr [esi + 0xb9e]
        R.push(0x30); // 403e20: push 0x30
        R.push((R.edx >>> 0)); // 403e22: push edx
        R.edx = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403e23: mov edx, dword ptr [esi + 0xb7a]
        R.push((R.eax >>> 0)); // 403e29: push eax
        R.push((R.ecx >>> 0)); // 403e2a: push ecx
        R.push((R.edx >>> 0)); // 403e2b: push edx
        R.call(0x5e5df0, { n: 7, thisEcx: false, calleeClean: false }); // 403e2c: call 0x5e5df0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xbaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403e31: mov cl, byte ptr [esi + 0xbaa]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 403e37: add esp, 0x1c
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 403e3a: xor edi, edi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 403e3c: xor ebx, ebx
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 403e3e: cmp cl, 2
        R.eax = (0x30) | 0; // 403e41: mov eax, 0x30
        if (!R.zf) { pc = 0x403e54; continue; } // 403e46: jne 0x403e54
        pc = 0x403e48; continue;
      case 0x403e48:
        R.edi = (0x2) | 0; // 403e48: mov edi, 2
        R.eax = (0x70) | 0; // 403e4d: mov eax, 0x70
        R.ebx = ((R.edi >>> 0)) | 0; // 403e52: mov ebx, edi
        pc = 0x403e54; continue;
      case 0x403e54:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae317e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403e54: mov cx, word ptr [0xae317e]
        R.edx = (R.m.u32(((R.esi + 0xb86) | 0) >>> 0)) | 0; // 403e5b: mov edx, dword ptr [esi + 0xb86]
        R.push(0x0); // 403e61: push 0
        R.push((R.ecx >>> 0)); // 403e63: push ecx
        R.ecx = (R.m.u32(((R.esi + 0xb8e) | 0) >>> 0)) | 0; // 403e64: mov ecx, dword ptr [esi + 0xb8e]
        R.push((R.eax >>> 0)); // 403e6a: push eax
        R.eax = (R.m.u32(((R.esi + 0xb82) | 0) >>> 0)) | 0; // 403e6b: mov eax, dword ptr [esi + 0xb82]
        R.push((R.edx >>> 0)); // 403e71: push edx
        R.edx = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403e72: mov edx, dword ptr [esi + 0xb7a]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 403e78: inc ecx
        R.push((R.eax >>> 0)); // 403e79: push eax
        R.push((R.ecx >>> 0)); // 403e7a: push ecx
        R.push((R.edx >>> 0)); // 403e7b: push edx
        R.call(0x5e5df0, { n: 0, thisEcx: false, calleeClean: false }); // 403e7c: call 0x5e5df0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 403e81: mov ax, word ptr [0xaebdea]
        R.push(0x9cd6dc); // 403e87: push 0x9cd6dc
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 403e8c: xor ecx, ecx
        R.push((R.eax >>> 0)); // 403e8e: push eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0x9cd6bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403e8f: mov cl, byte ptr [0x9cd6bd]
        R.eax = (0x14) | 0; // 403e95: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 403e9a: sub eax, ecx
        R.ecx = (R.m.u32(((R.esi + 0xb8e) | 0) >>> 0)) | 0; // 403e9c: mov ecx, dword ptr [esi + 0xb8e]
        R.edx = R.eax < 0 ? -1 : 0; // 403ea2: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403ea3: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 403ea5: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 403ea7: add eax, ecx
        R.edx = (((R.eax + R.edi + 0x1) | 0)) | 0; // 403ea9: lea edx, [eax + edi + 1]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 403ead: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd6bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 403eaf: mov al, byte ptr [0x9cd6bc]
        R.edi = (R.m.u32(((R.esi + 0xb7a) | 0) >>> 0)) | 0; // 403eb4: mov edi, dword ptr [esi + 0xb7a]
        R.ecx = ((R.eax >>> 0)) | 0; // 403eba: mov ecx, eax
        R.eax = (0x14) | 0; // 403ebc: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 403ec1: sub eax, ecx
        R.push((R.edx >>> 0)); // 403ec3: push edx
        R.edx = R.eax < 0 ? -1 : 0; // 403ec4: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 403ec5: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 403ec7: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 403ec9: add eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 403ecb: add eax, ebx
        R.push((R.eax >>> 0)); // 403ecd: push eax
        R.call(0x5e3ce0, { n: 11, thisEcx: false, calleeClean: false }); // 403ece: call 0x5e3ce0
        R.esp = (R.add((R.esp >>> 0), 0x2c, 32)) | 0; // 403ed3: add esp, 0x2c
        R.edi = (R.pop()) | 0; // 403ed6: pop edi
        R.ebx = (R.pop()) | 0; // 403ed7: pop ebx
        R.esi = (R.pop()) | 0; // 403ed8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 403ed9: add esp, 0x200
        return R.ret(0); // 403edf: ret 
      default: throw new Error(`f_403c80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
