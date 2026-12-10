// 0x8c1e40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc490=7tc, 4cda70=7tc, 843e10=4tc, 849ce0=4tc, 85e410=0t, 8bfcb0=3tc, 8c41c0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c1e40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c1e40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c1e40:
        R.push(0xffffffff); // 8c1e40: push -1
        R.push(0x963bc8); // 8c1e42: push 0x963bc8
        R.eax = (0) | 0; // 8c1e47: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c1e4d: push eax
        /* fs */ // 8c1e4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x50, 32)) | 0; // 8c1e55: sub esp, 0x50
        R.push((R.ebx >>> 0)); // 8c1e58: push ebx
        R.push((R.esi >>> 0)); // 8c1e59: push esi
        R.push((R.edi >>> 0)); // 8c1e5a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8c1e5b: mov edi, ecx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8c1e5d: lea ecx, [esp + 0xc]
        R.call(0x85e410, { n: 0, thisEcx: true, calleeClean: false }); // 8c1e61: call 0x85e410
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 8c1e66: mov eax, dword ptr [esp + 0x74]
        R.ebx = (R.m.u32(((R.esp + 0x6c) | 0) >>> 0)) | 0; // 8c1e6a: mov ebx, dword ptr [esp + 0x6c]
        R.esi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 8c1e6e: mov esi, dword ptr [esp + 0x70]
        R.push(0x2); // 8c1e72: push 2
        R.ecx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 8c1e74: mov ecx, dword ptr [eax + 0x20]
        R.push(0x3ff00000); // 8c1e77: push 0x3ff00000
        R.push(0x0); // 8c1e7c: push 0
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 8c1e7e: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 8c1e82: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1e83: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8c1e89: push edx
        R.push((R.ebx >>> 0)); // 8c1e8a: push ebx
        R.push((R.esi >>> 0)); // 8c1e8b: push esi
        R.m.w32(((R.esp + 0x80) | 0) >>> 0, 0x0); // 8c1e8c: mov dword ptr [esp + 0x80], 0
        R.call(0x4cda70, { n: 7, thisEcx: true, calleeClean: true }); // 8c1e97: call 0x4cda70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1e9c: test eax, eax
        if (!R.zf) { pc = 0x8c1f3e; continue; } // 8c1e9e: jne 0x8c1f3e
        pc = 0x8c1ea4; continue;
      case 0x8c1ea4:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 8c1ea4: mov eax, dword ptr [esp + 0x74]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8c1ea8: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0xc) | 0) >>> 0), 32); // 8c1eaa: cmp ecx, dword ptr [eax + 0xc]
        if (!R.zf) { pc = 0x8c1f0a; continue; } // 8c1ead: jne 0x8c1f0a
        pc = 0x8c1eaf; continue;
      case 0x8c1eaf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c1eaf: mov cl, byte ptr [eax + 0x11]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c1eb2: xor edx, edx
        R.sub(((R.ecx >>> 0) & 0xff), 0xb, 8); // 8c1eb4: cmp cl, 0xb
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c1eb7: mov ecx, dword ptr [edi + 0x856]
        R.edx = ((R.edx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c1ebd: setne dl
        R.push(0x0); // 8c1ec0: push 0
        R.push((R.edx >>> 0)); // 8c1ec2: push edx
        R.push((R.esi >>> 0)); // 8c1ec3: push esi
        R.push((R.ebx >>> 0)); // 8c1ec4: push ebx
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 8c1ec5: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c1eca: test eax, eax
        if (R.zf) { pc = 0x8c1ee6; continue; } // 8c1ecc: je 0x8c1ee6
        pc = 0x8c1ece; continue;
      case 0x8c1ece:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c1ece: mov dl, byte ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0x856) | 0) >>> 0)) | 0; // 8c1ed0: mov ecx, dword ptr [edi + 0x856]
        R.sub(((R.edx >>> 0) & 0xff), 0xb, 8); // 8c1ed6: cmp dl, 0xb
        R.eax = ((R.eax & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8c1ed9: setne al
        R.push((R.eax >>> 0)); // 8c1edc: push eax
        R.push(0x1); // 8c1edd: push 1
        R.push((R.ebx >>> 0)); // 8c1edf: push ebx
        R.push((R.esi >>> 0)); // 8c1ee0: push esi
        R.call(0x843e10, { n: 4, thisEcx: true, calleeClean: true }); // 8c1ee1: call 0x843e10
        pc = 0x8c1ee6; continue;
      case 0x8c1ee6:
        R.push(0x16); // 8c1ee6: push 0x16
        R.ecx = (((R.esp + 0x78) | 0)) | 0; // 8c1ee8: lea ecx, [esp + 0x78]
        R.push(0x0); // 8c1eec: push 0
        R.push((R.ecx >>> 0)); // 8c1eee: push ecx
        R.ecx = ((R.edi >>> 0)) | 0; // 8c1eef: mov ecx, edi
        R.call(0x8bfcb0, { n: 3, thisEcx: true, calleeClean: true }); // 8c1ef1: call 0x8bfcb0
        R.edi = (R.pop()) | 0; // 8c1ef6: pop edi
        R.esi = (R.pop()) | 0; // 8c1ef7: pop esi
        R.ebx = (R.pop()) | 0; // 8c1ef8: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8c1ef9: mov ecx, dword ptr [esp + 0x50]
        /* fs */ // 8c1efd: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 8c1f04: add esp, 0x5c
        return R.ret(3); // 8c1f07: ret 0xc
      case 0x8c1f0a:
        R.edx = (R.m.u32(((R.esi + 0x52) | 0) >>> 0)) | 0; // 8c1f0a: mov edx, dword ptr [esi + 0x52]
        R.ebx = (R.m.u32(((R.eax + 0x1b) | 0) >>> 0)) | 0; // 8c1f0d: mov ebx, dword ptr [eax + 0x1b]
        R.ebx = (R.add((R.ebx >>> 0), (R.edx >>> 0), 32)) | 0; // 8c1f10: add ebx, edx
        R.push(0x16); // 8c1f12: push 0x16
        R.m.w32(((R.eax + 0x1b) | 0) >>> 0, (R.ebx >>> 0)); // 8c1f14: mov dword ptr [eax + 0x1b], ebx
        R.eax = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 8c1f17: mov eax, dword ptr [esp + 0x78]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8c1f1b: mov ecx, dword ptr [0xde1f54]
        R.push(0x1); // 8c1f21: push 1
        R.push((R.eax >>> 0)); // 8c1f23: push eax
        R.push((R.esi >>> 0)); // 8c1f24: push esi
        R.call(0x8c41c0, { n: 4, thisEcx: true, calleeClean: true }); // 8c1f25: call 0x8c41c0
        R.edi = (R.pop()) | 0; // 8c1f2a: pop edi
        R.esi = (R.pop()) | 0; // 8c1f2b: pop esi
        R.ebx = (R.pop()) | 0; // 8c1f2c: pop ebx
        R.ecx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 8c1f2d: mov ecx, dword ptr [esp + 0x50]
        /* fs */ // 8c1f31: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 8c1f38: add esp, 0x5c
        return R.ret(3); // 8c1f3b: ret 0xc
      case 0x8c1f3e:
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 8c1f3e: mov eax, dword ptr [esp + 0x74]
        R.push(0x0); // 8c1f42: push 0
        R.push(0x1); // 8c1f44: push 1
        R.push(0x0); // 8c1f46: push 0
        R.ecx = (R.m.u32(((R.eax + 0x24) | 0) >>> 0)) | 0; // 8c1f48: mov ecx, dword ptr [eax + 0x24]
        R.edx = (R.m.u32(((R.eax + 0x20) | 0) >>> 0)) | 0; // 8c1f4b: mov edx, dword ptr [eax + 0x20]
        R.push(0xb); // 8c1f4e: push 0xb
        R.push((R.ecx >>> 0)); // 8c1f50: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c1f51: mov ecx, dword ptr [0xae1050]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 8c1f57: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 8c1f5b: push edx
        R.push((R.eax >>> 0)); // 8c1f5c: push eax
        R.call(0x4cc490, { n: 7, thisEcx: true, calleeClean: true }); // 8c1f5d: call 0x4cc490
        R.ecx = (R.m.u32(((R.esp + 0x5c) | 0) >>> 0)) | 0; // 8c1f62: mov ecx, dword ptr [esp + 0x5c]
        R.edi = (R.pop()) | 0; // 8c1f66: pop edi
        R.esi = (R.pop()) | 0; // 8c1f67: pop esi
        R.ebx = (R.pop()) | 0; // 8c1f68: pop ebx
        /* fs */ // 8c1f69: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x5c, 32)) | 0; // 8c1f70: add esp, 0x5c
        return R.ret(3); // 8c1f73: ret 0xc
      default: throw new Error(`f_8c1e40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
