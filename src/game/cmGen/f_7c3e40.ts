// 0x7c3e40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 58f120=2tc, 5e8290=9, 669950=1t, 68d040=0t, 68d1d0=0t, 7c3920=2c, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t, 944e46=1, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7c3e40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7c3e40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7c3e40:
        R.esp = (R.sub((R.esp >>> 0), 0x248, 32)) | 0; // 7c3e40: sub esp, 0x248
        R.eax = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 7c3e46: mov eax, dword ptr [esp + 0x250]
        R.push((R.ebx >>> 0)); // 7c3e4d: push ebx
        R.push((R.ebp >>> 0)); // 7c3e4e: push ebp
        R.push((R.esi >>> 0)); // 7c3e4f: push esi
        R.esi = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 7c3e50: mov esi, dword ptr [esp + 0x258]
        R.push((R.edi >>> 0)); // 7c3e57: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7c3e58: xor edi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c3e5a: mov dword ptr [esp + 0x14], ecx
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 7c3e5e: cmp esi, edi
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0xff); // 7c3e60: mov byte ptr [esp + 0x1b], 0xff
        R.ebp = (0x1f4) | 0; // 7c3e65: mov ebp, 0x1f4
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 7c3e6a: mov dword ptr [eax], edi
        if (!R.zf) { pc = 0x7c3ed9; continue; } // 7c3e6c: jne 0x7c3ed9
        pc = 0x7c3e6e; continue;
      case 0x7c3e6e:
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 7c3e6e: lea ecx, [esp + 0x58]
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 7c3e72: lea edx, [esp + 0x158]
        R.push((R.ecx >>> 0)); // 7c3e79: push ecx
        R.push((R.edx >>> 0)); // 7c3e7a: push edx
        R.push((R.edi >>> 0)); // 7c3e7b: push edi
        R.push((R.edi >>> 0)); // 7c3e7c: push edi
        R.push(0xa78310); // 7c3e7d: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3e82: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3e87: add esp, 0x14
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 7c3e8a: lea eax, [esp + 0x58]
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 7c3e8e: lea ecx, [esp + 0x158]
        R.push(0xb98); // 7c3e95: push 0xb98
        R.push((R.eax >>> 0)); // 7c3e9a: push eax
        pc = 0x7c3e9b; continue;
      case 0x7c3e9b:
        R.push((R.ecx >>> 0)); // 7c3e9b: push ecx
        pc = 0x7c3e9c; continue;
      case 0x7c3e9c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c3e9c: call 0x90d130
        R.push((R.eax >>> 0)); // 7c3ea1: push eax
        R.push(0x9870e8); // 7c3ea2: push 0x9870e8
        R.push(0xae24d0); // 7c3ea7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c3eac: call 0x944c9f
        R.push((R.edi >>> 0)); // 7c3eb1: push edi
        R.push(0xae24d0); // 7c3eb2: push 0xae24d0
        R.push(0x9870e0); // 7c3eb7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c3ebc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c3ec1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 7c3ec4: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c3eca: xor eax, eax
        R.edi = (R.pop()) | 0; // 7c3ecc: pop edi
        R.esi = (R.pop()) | 0; // 7c3ecd: pop esi
        R.ebp = (R.pop()) | 0; // 7c3ece: pop ebp
        R.ebx = (R.pop()) | 0; // 7c3ecf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x248, 32)) | 0; // 7c3ed0: add esp, 0x248
        return R.ret(2); // 7c3ed6: ret 8
      case 0x7c3ed9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c3ed9: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7c3edb: mov eax, dword ptr [0xae2364]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7c3ee0: cmp edx, eax
        if (!R.cL) { pc = 0x7c4442; continue; } // 7c3ee2: jge 0x7c4442
        pc = 0x7c3ee8; continue;
      case 0x7c3ee8:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 7c3ee8: mov eax, dword ptr [esi + 0x61]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c3eeb: cmp eax, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7c3eed: mov dword ptr [esp + 0x20], eax
        if (!R.zf) { pc = 0x7c3f26; continue; } // 7c3ef1: jne 0x7c3f26
        pc = 0x7c3ef3; continue;
      case 0x7c3ef3:
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 7c3ef3: lea eax, [esp + 0x158]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 7c3efa: lea ecx, [esp + 0x58]
        R.push((R.eax >>> 0)); // 7c3efe: push eax
        R.push((R.ecx >>> 0)); // 7c3eff: push ecx
        R.push((R.edi >>> 0)); // 7c3f00: push edi
        R.push((R.edi >>> 0)); // 7c3f01: push edi
        R.push(0xa78310); // 7c3f02: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3f07: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3f0c: add esp, 0x14
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 7c3f0f: lea edx, [esp + 0x158]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 7c3f16: lea eax, [esp + 0x58]
        R.push(0xbaa); // 7c3f1a: push 0xbaa
        R.push((R.edx >>> 0)); // 7c3f1f: push edx
        R.push((R.eax >>> 0)); // 7c3f20: push eax
        pc = 0x7c3e9c; continue; // 7c3f21: jmp 0x7c3e9c
      case 0x7c3f26:
        R.push(0x53fc); // 7c3f26: push 0x53fc
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7c3f2b: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c3f30: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7c3f33: cmp eax, edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c3f35: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x7c3f6d; continue; } // 7c3f39: jne 0x7c3f6d
        pc = 0x7c3f3b; continue;
      case 0x7c3f3b:
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 7c3f3b: lea ecx, [esp + 0x158]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 7c3f42: lea edx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 7c3f46: push ecx
        R.push((R.edx >>> 0)); // 7c3f47: push edx
        R.push((R.edi >>> 0)); // 7c3f48: push edi
        R.push((R.edi >>> 0)); // 7c3f49: push edi
        R.push(0xa78310); // 7c3f4a: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c3f4f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c3f54: add esp, 0x14
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 7c3f57: lea eax, [esp + 0x158]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 7c3f5e: lea ecx, [esp + 0x58]
        R.push(0xbb2); // 7c3f62: push 0xbb2
        R.push((R.eax >>> 0)); // 7c3f67: push eax
        pc = 0x7c3e9b; continue; // 7c3f68: jmp 0x7c3e9b
      case 0x7c3f6d:
        R.esi = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7c3f6d: mov esi, dword ptr [esi + 0x39]
        R.ebx = (0x1) | 0; // 7c3f70: mov ebx, 1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.esi >>> 0)); // 7c3f75: mov dword ptr [esp + 0x1c], esi
        pc = 0x7c3f7f; continue; // 7c3f79: jmp 0x7c3f7f
      case 0x7c3f7b:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c3f7b: mov esi, dword ptr [esp + 0x1c]
        pc = 0x7c3f7f; continue;
      case 0x7c3f7f:
        R.ecx = (0xa) | 0; // 7c3f7f: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c3f84: xor eax, eax
        R.edi = (((R.esp + 0x28) | 0)) | 0; // 7c3f86: lea edi, [esp + 0x28]
        R.push((R.esi >>> 0)); // 7c3f8a: push esi
        R.str('rep stosd'); // 7c3f8b: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7c3f8d: stosw word ptr es:[edi], ax
        R.str('stosb'); // 7c3f8f: stosb byte ptr es:[edi], al
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 7c3f90: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c3f95: add esp, 4
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 7c3f98: mov word ptr [esp + 0x28], ax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c3f9d: test esi, esi
        if (R.zf) { pc = 0x7c3fa9; continue; } // 7c3f9f: je 0x7c3fa9
        pc = 0x7c3fa1; continue;
      case 0x7c3fa1:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c3fa1: mov edx, dword ptr [esi]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.edx >>> 0)); // 7c3fa3: mov dword ptr [esp + 0x2a], edx
        pc = 0x7c3fb1; continue; // 7c3fa7: jmp 0x7c3fb1
      case 0x7c3fa9:
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, 0xffffffff); // 7c3fa9: mov dword ptr [esp + 0x2a], 0xffffffff
        pc = 0x7c3fb1; continue;
      case 0x7c3fb1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c3fb1: mov cl, byte ptr [esp + 0x52]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c3fb5: mov edx, dword ptr [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c3fb9: mov al, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c3fbb: and cl, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7c3fbe: shl al, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c3fc1: or al, cl
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c3fc3: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 7c3fc7: and al, 0xf8
        R.push((R.ebx >>> 0)); // 7c3fc9: push ebx
        R.push((R.edx >>> 0)); // 7c3fca: push edx
        R.m.w32(((R.esp + 0x56) | 0) >>> 0, 0xffffffff); // 7c3fcb: mov dword ptr [esp + 0x56], 0xffffffff
        R.m.w8(((R.esp + 0x5a) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c3fd3: mov byte ptr [esp + 0x5a], al
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 7c3fd7: call 0x7c3920
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c3fdc: test eax, eax
        if (R.zf) { pc = 0x7c3fed; continue; } // 7c3fde: je 0x7c3fed
        pc = 0x7c3fe0; continue;
      case 0x7c3fe0:
        R.ecx = (0x8) | 0; // 7c3fe0: mov ecx, 8
        R.esi = ((R.eax >>> 0)) | 0; // 7c3fe5: mov esi, eax
        R.edi = (((R.esp + 0x2e) | 0)) | 0; // 7c3fe7: lea edi, [esp + 0x2e]
        R.str('rep movsd'); // 7c3feb: rep movsd dword ptr es:[edi], dword ptr [esi]
        pc = 0x7c3fed; continue;
      case 0x7c3fed:
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c3fed: mov eax, dword ptr [esp + 0x260]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c3ff4: mov edx, dword ptr [esp + 0x10]
        R.esi = (((R.esp + 0x28) | 0)) | 0; // 7c3ff8: lea esi, [esp + 0x28]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c3ffc: mov eax, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c3ffe: add eax, ebx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4000: add edx, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7c4002: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4009: sub ecx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7c400b: inc ebx
        R.sub((R.ebx >>> 0), 0x6, 32); // 7c400c: cmp ebx, 6
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7c400f: lea ecx, [ecx + ecx*2]
        R.edi = (((R.edx + R.ecx * 2 + -0x2b) | 0)) | 0; // 7c4012: lea edi, [edx + ecx*2 - 0x2b]
        R.ecx = (0xa) | 0; // 7c4016: mov ecx, 0xa
        R.str('rep movsd'); // 7c401b: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 7c401d: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 7c401f: movsb byte ptr es:[edi], byte ptr [esi]
        if (R.cLE) { pc = 0x7c3f7b; continue; } // 7c4020: jle 0x7c3f7b
        pc = 0x7c4026; continue;
      case 0x7c4026:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7c4026: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c402a: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x2a) | 0) >>> 0)) | 0; // 7c402e: mov ecx, dword ptr [esp + 0x2a]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c4032: mov dword ptr [esp + 0x24], eax
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c4036: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c4038: mov dword ptr [esp + 0x1c], ecx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c403c: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7c4040: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 7c4043: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4046: sub edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x30) | 0) >>> 0)) | 0; // 7c4048: mov eax, dword ptr [ecx + 0x30]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7c404b: mov ecx, dword ptr [ecx]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7c404d: add eax, edx
        R.edx = (R.m.u32(((R.eax + 0x1c) | 0) >>> 0)) | 0; // 7c404f: mov edx, dword ptr [eax + 0x1c]
        R.eax = (R.m.u32(((R.eax + 0x18) | 0) >>> 0)) | 0; // 7c4052: mov eax, dword ptr [eax + 0x18]
        R.push((R.edx >>> 0)); // 7c4055: push edx
        R.push((R.eax >>> 0)); // 7c4056: push eax
        R.call(0x58f120, { n: 2, thisEcx: true, calleeClean: true }); // 7c4057: call 0x58f120
        R.ebx = ((R.eax >>> 0)) | 0; // 7c405c: mov ebx, eax
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7c405e: test ebx, ebx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 7c4060: mov dword ptr [esp + 0x54], ebx
        if (R.zf) { pc = 0x7c4451; continue; } // 7c4064: je 0x7c4451
        pc = 0x7c406a; continue;
      case 0x7c406a:
        R.ecx = (R.m.u32(((R.ebx + 0x6) | 0) >>> 0)) | 0; // 7c406a: mov ecx, dword ptr [ebx + 6]
        R.m.w32(((R.ebx + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 7c406d: mov dword ptr [ebx + 0xa], ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 7c4070: mov ecx, ebx
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 7c4072: call 0x68d1d0
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4077: mov edi, dword ptr [esp + 0x260]
        R.esi = ((R.eax >>> 0)) | 0; // 7c407e: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c4080: test esi, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 7c4082: mov dword ptr [esp + 0x20], esi
        if (R.zf) { pc = 0x7c4366; continue; } // 7c4086: je 0x7c4366
        pc = 0x7c408c; continue;
      case 0x7c408c:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c408c: mov ecx, dword ptr [esp + 0x24]
        pc = 0x7c409d; continue; // 7c4090: jmp 0x7c409d
      case 0x7c4092:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c4092: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4096: mov edi, dword ptr [esp + 0x260]
        pc = 0x7c409d; continue;
      case 0x7c409d:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 7c409d: cmp word ptr [esi], cx
        if (!R.zf) { pc = 0x7c40bf; continue; } // 7c40a0: jne 0x7c40bf
        pc = 0x7c40a2; continue;
      case 0x7c40a2:
        R.edx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 7c40a2: mov edx, dword ptr [esi + 2]
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c40a5: mov eax, dword ptr [esp + 0x1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7c40a9: cmp edx, eax
        if (!R.zf) { pc = 0x7c40bf; continue; } // 7c40ab: jne 0x7c40bf
        pc = 0x7c40ad; continue;
      case 0x7c40ad:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c40ad: mov al, byte ptr [esi + 0x2a]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c40b0: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c40b2: and dl, 7
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.esp + 0x1b) | 0) >>> 0), 8); // 7c40b5: cmp dl, byte ptr [esp + 0x1b]
        if (R.zf) { pc = 0x7c42d5; continue; } // 7c40b9: je 0x7c42d5
        pc = 0x7c40bf; continue;
      case 0x7c40bf:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c40bf: mov edx, dword ptr [edi]
        R.eax = (((R.ecx + -0x1) | 0)) | 0; // 7c40c1: lea eax, [ecx - 1]
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 7c40c4: add edx, 6
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c40c7: mov dword ptr [esp + 0x24], eax
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 7c40cb: mov dword ptr [edi], edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 7c40cd: cmp ax, word ptr [esi]
        if (R.cBE) { pc = 0x7c41d1; continue; } // 7c40d0: jbe 0x7c41d1
        pc = 0x7c40d6; continue;
      case 0x7c40d6:
        R.eax = (((R.ebp * 8) | 0)) | 0; // 7c40d6: lea eax, [ebp*8]
        R.ebx = (0x1) | 0; // 7c40dd: mov ebx, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 7c40e2: sub eax, ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7c40e4: lea eax, [eax + eax*2]
        R.ecx = (((R.ebp + R.eax * 2) | 0)) | 0; // 7c40e7: lea ecx, [ebp + eax*2]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 7c40eb: mov dword ptr [esp + 0x14], ecx
        pc = 0x7c40ef; continue;
      case 0x7c40ef:
        R.ecx = (0xa) | 0; // 7c40ef: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c40f4: xor eax, eax
        R.edi = (((R.esp + 0x28) | 0)) | 0; // 7c40f6: lea edi, [esp + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c40fa: mov dx, word ptr [esp + 0x24]
        R.str('rep stosd'); // 7c40ff: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 7c4101: stosw word ptr es:[edi], ax
        R.str('stosb'); // 7c4103: stosb byte ptr es:[edi], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4104: mov cl, byte ptr [esp + 0x52]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c4108: mov al, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7c410a: shl al, 3
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c410d: and cl, 7
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7c4110: mov word ptr [esp + 0x28], dx
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4115: mov edx, dword ptr [esp + 0x260]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c411c: or al, cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 7c411e: and al, 0xf8
        R.esi = (R.logic((R.esi >>> 0) | 0xffffffff, 32)) | 0; // 7c4120: or esi, 0xffffffff
        R.m.w8(((R.esp + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c4123: mov byte ptr [esp + 0x52], al
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c4127: mov eax, dword ptr [edx]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.esi >>> 0)); // 7c4129: mov dword ptr [esp + 0x2a], esi
        R.m.w32(((R.esp + 0x4e) | 0) >>> 0, (R.esi >>> 0)); // 7c412d: mov dword ptr [esp + 0x4e], esi
        R.ecx = (((R.eax + R.ebx + -0x1) | 0)) | 0; // 7c4131: lea ecx, [eax + ebx - 1]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 7c4135: cmp ecx, ebp
        if (R.cL) { pc = 0x7c4166; continue; } // 7c4137: jl 0x7c4166
        pc = 0x7c4139; continue;
      case 0x7c4139:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c4139: mov eax, dword ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c413d: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x53fc, 32)) | 0; // 7c4141: add eax, 0x53fc
        R.ebp = (R.add((R.ebp >>> 0), 0x1f4, 32)) | 0; // 7c4146: add ebp, 0x1f4
        R.push((R.eax >>> 0)); // 7c414c: push eax
        R.push((R.edx >>> 0)); // 7c414d: push edx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7c414e: mov dword ptr [esp + 0x1c], eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7c4152: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c4157: add esp, 8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c415a: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c415e: test eax, eax
        if (R.zf) { pc = 0x7c437b; continue; } // 7c4160: je 0x7c437b
        pc = 0x7c4166; continue;
      case 0x7c4166:
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4166: mov eax, dword ptr [esp + 0x260]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c416d: mov edx, dword ptr [esp + 0x10]
        R.esi = (((R.esp + 0x28) | 0)) | 0; // 7c4171: lea esi, [esp + 0x28]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c4175: mov eax, dword ptr [eax]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c4177: add eax, ebx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4179: add edx, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7c417b: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4182: sub ecx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7c4184: inc ebx
        R.sub((R.ebx >>> 0), 0x6, 32); // 7c4185: cmp ebx, 6
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7c4188: lea ecx, [ecx + ecx*2]
        R.edi = (((R.edx + R.ecx * 2 + -0x2b) | 0)) | 0; // 7c418b: lea edi, [edx + ecx*2 - 0x2b]
        R.ecx = (0xa) | 0; // 7c418f: mov ecx, 0xa
        R.str('rep movsd'); // 7c4194: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 7c4196: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 7c4198: movsb byte ptr es:[edi], byte ptr [esi]
        if (R.cLE) { pc = 0x7c40ef; continue; } // 7c4199: jle 0x7c40ef
        pc = 0x7c419f; continue;
      case 0x7c419f:
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c419f: mov eax, dword ptr [esp + 0x260]
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c41a6: mov edx, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 7c41a8: add edx, 6
        R.ecx = ((R.edx >>> 0)) | 0; // 7c41ab: mov ecx, edx
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 7c41ad: mov dword ptr [eax], edx
        R.sub((R.ecx >>> 0), 0x1f4, 32); // 7c41af: cmp ecx, 0x1f4
        if (!R.cLE) { pc = 0x7c41d1; continue; } // 7c41b5: jg 0x7c41d1
        pc = 0x7c41b7; continue;
      case 0x7c41b7:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7c41b7: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c41bb: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0xffff, 32)) | 0; // 7c41bf: add eax, 0xffff
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx) | 0) >>> 0), 16); // 7c41c4: cmp ax, word ptr [ecx]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7c41c7: mov dword ptr [esp + 0x24], eax
        if (!R.cBE) { pc = 0x7c40d6; continue; } // 7c41cb: ja 0x7c40d6
        pc = 0x7c41d1; continue;
      case 0x7c41d1:
        R.eax = (((R.ebp * 8) | 0)) | 0; // 7c41d1: lea eax, [ebp*8]
        R.ebx = (0x1) | 0; // 7c41d8: mov ebx, 1
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 7c41dd: sub eax, ebp
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c41df: lea edx, [eax + eax*2]
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 7c41e2: lea eax, [ebp + edx*2]
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c41e6: mov edx, dword ptr [esp + 0x260]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7c41ed: mov dword ptr [esp + 0x14], eax
        pc = 0x7c41f1; continue;
      case 0x7c41f1:
        R.ecx = (0xa) | 0; // 7c41f1: mov ecx, 0xa
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c41f6: xor eax, eax
        R.edi = (((R.esp + 0x28) | 0)) | 0; // 7c41f8: lea edi, [esp + 0x28]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c41fc: mov esi, dword ptr [esp + 0x20]
        R.str('rep stosd'); // 7c4200: rep stosd dword ptr es:[edi], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c4202: mov cx, word ptr [esi]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c4205: mov edx, dword ptr [edx]
        R.str('stosw'); // 7c4207: stosw word ptr es:[edi], ax
        R.str('stosb'); // 7c4209: stosb byte ptr es:[edi], al
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 7c420a: mov eax, dword ptr [esi + 2]
        R.m.w16(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 7c420d: mov word ptr [esp + 0x28], cx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4212: mov cl, byte ptr [esp + 0x52]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 7c4216: mov dword ptr [esp + 0x2a], eax
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c421a: mov al, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c421c: and cl, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.shl(((R.eax >>> 0) & 0xff), 0x3, 8)) & 0xff) << 0)) | 0; // 7c421f: shl al, 3
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4222: or al, cl
        R.ecx = (R.m.u32(((R.esi + 0x26) | 0) >>> 0)) | 0; // 7c4224: mov ecx, dword ptr [esi + 0x26]
        R.m.w32(((R.esp + 0x4e) | 0) >>> 0, (R.ecx >>> 0)); // 7c4227: mov dword ptr [esp + 0x4e], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c422b: mov cl, byte ptr [esi + 0x2a]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c422e: xor cl, al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c4230: and cl, 7
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4233: xor al, cl
        R.m.w8(((R.esp + 0x52) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7c4235: mov byte ptr [esp + 0x52], al
        R.eax = (((R.edx + R.ebx + -0x1) | 0)) | 0; // 7c4239: lea eax, [edx + ebx - 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7c423d: cmp eax, ebp
        if (R.cL) { pc = 0x7c426e; continue; } // 7c423f: jl 0x7c426e
        pc = 0x7c4241; continue;
      case 0x7c4241:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c4241: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c4245: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x53fc, 32)) | 0; // 7c4249: add eax, 0x53fc
        R.ebp = (R.add((R.ebp >>> 0), 0x1f4, 32)) | 0; // 7c424e: add ebp, 0x1f4
        R.push((R.eax >>> 0)); // 7c4254: push eax
        R.push((R.ecx >>> 0)); // 7c4255: push ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7c4256: mov dword ptr [esp + 0x1c], eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7c425a: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c425f: add esp, 8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c4262: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c4266: test eax, eax
        if (R.zf) { pc = 0x7c43ad; continue; } // 7c4268: je 0x7c43ad
        pc = 0x7c426e; continue;
      case 0x7c426e:
        R.edx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c426e: mov edx, dword ptr [esp + 0x260]
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c4275: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 7c4279: mov eax, dword ptr [edx]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7c427b: add eax, ebx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 7c427d: add esi, eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7c427f: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4286: sub ecx, eax
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 7c4288: inc ebx
        R.sub((R.ebx >>> 0), 0x6, 32); // 7c4289: cmp ebx, 6
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7c428c: lea ecx, [ecx + ecx*2]
        R.edi = (((R.esi + R.ecx * 2 + -0x2b) | 0)) | 0; // 7c428f: lea edi, [esi + ecx*2 - 0x2b]
        R.ecx = (0xa) | 0; // 7c4293: mov ecx, 0xa
        R.esi = (((R.esp + 0x28) | 0)) | 0; // 7c4298: lea esi, [esp + 0x28]
        R.str('rep movsd'); // 7c429c: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 7c429e: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 7c42a0: movsb byte ptr es:[edi], byte ptr [esi]
        if (R.cLE) { pc = 0x7c41f1; continue; } // 7c42a1: jle 0x7c41f1
        pc = 0x7c42a7; continue;
      case 0x7c42a7:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c42a7: mov eax, dword ptr [esp + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7c42ab: mov esi, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 7c42af: mov ebx, dword ptr [esp + 0x54]
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c42b3: mov edi, dword ptr [esp + 0x260]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c42ba: mov dx, word ptr [eax]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7c42bd: mov ecx, dword ptr [eax + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c42c0: mov al, byte ptr [eax + 0x2a]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c42c3: mov dword ptr [esp + 0x1c], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c42c7: mov cl, al
        R.m.w16(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 7c42c9: mov word ptr [esp + 0x24], dx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c42ce: and cl, 7
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c42d1: mov byte ptr [esp + 0x1b], cl
        pc = 0x7c42d5; continue;
      case 0x7c42d5:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c42d5: mov edx, dword ptr [edi]
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 7c42d7: and eax, 0xff
        R.eax = (R.shr((R.eax >>> 0), 0x3, 32)) | 0; // 7c42dc: shr eax, 3
        R.eax = (((R.eax + R.edx + -0x1) | 0)) | 0; // 7c42df: lea eax, [eax + edx - 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7c42e3: cmp eax, ebp
        if (R.cL) { pc = 0x7c4317; continue; } // 7c42e5: jl 0x7c4317
        pc = 0x7c42e7; continue;
      case 0x7c42e7:
        R.ebp = (R.add((R.ebp >>> 0), 0x1f4, 32)) | 0; // 7c42e7: add ebp, 0x1f4
        R.eax = (((R.ebp * 8) | 0)) | 0; // 7c42ed: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 7c42f4: sub eax, ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7c42f6: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c42f9: mov eax, dword ptr [esp + 0x10]
        R.edx = (((R.ebp + R.ecx * 2) | 0)) | 0; // 7c42fd: lea edx, [ebp + ecx*2]
        R.push((R.edx >>> 0)); // 7c4301: push edx
        R.push((R.eax >>> 0)); // 7c4302: push eax
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7c4303: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7c4308: add esp, 8
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7c430b: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c430f: test eax, eax
        if (R.zf) { pc = 0x7c43df; continue; } // 7c4311: je 0x7c43df
        pc = 0x7c4317; continue;
      case 0x7c4317:
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4317: mov ecx, dword ptr [esp + 0x260]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c431e: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4320: mov al, byte ptr [esi + 0x2a]
        R.edi = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 7c4323: mov edi, dword ptr [ecx]
        R.eax = (R.shr((R.eax >>> 0), 0x3, 32)) | 0; // 7c4325: shr eax, 3
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7c4328: add eax, edi
        R.ecx = (((R.eax * 8) | 0)) | 0; // 7c432a: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c4331: sub ecx, eax
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7c4333: lea edx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c4336: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7c433a: add ecx, eax
        R.edi = (((R.ecx + R.edx * 2 + -0x2b) | 0)) | 0; // 7c433c: lea edi, [ecx + edx*2 - 0x2b]
        R.ecx = (0xa) | 0; // 7c4340: mov ecx, 0xa
        R.str('rep movsd'); // 7c4345: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsw'); // 7c4347: movsw word ptr es:[edi], word ptr [esi]
        R.ecx = ((R.ebx >>> 0)) | 0; // 7c4349: mov ecx, ebx
        R.str('movsb'); // 7c434b: movsb byte ptr es:[edi], byte ptr [esi]
        R.call(0x68d1d0, { n: 0, thisEcx: true, calleeClean: false }); // 7c434c: call 0x68d1d0
        R.esi = ((R.eax >>> 0)) | 0; // 7c4351: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c4353: test esi, esi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 7c4355: mov dword ptr [esp + 0x20], esi
        if (!R.zf) { pc = 0x7c4092; continue; } // 7c4359: jne 0x7c4092
        pc = 0x7c435f; continue;
      case 0x7c435f:
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c435f: mov edi, dword ptr [esp + 0x260]
        pc = 0x7c4366; continue;
      case 0x7c4366:
        R.ecx = ((R.ebx >>> 0)) | 0; // 7c4366: mov ecx, ebx
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7c4368: call 0x68d040
        R.push((R.ebx >>> 0)); // 7c436d: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7c436e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7c4373: add esp, 4
        pc = 0x7c4458; continue; // 7c4376: jmp 0x7c4458
      case 0x7c437b:
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 7c437b: lea edx, [esp + 0x158]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 7c4382: lea eax, [esp + 0x58]
        R.push((R.edx >>> 0)); // 7c4386: push edx
        R.push((R.eax >>> 0)); // 7c4387: push eax
        R.push(0x0); // 7c4388: push 0
        R.push(0x0); // 7c438a: push 0
        R.push(0xa78310); // 7c438c: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c4391: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c4396: add esp, 0x14
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 7c4399: lea ecx, [esp + 0x158]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 7c43a0: lea edx, [esp + 0x58]
        R.push(0xc00); // 7c43a4: push 0xc00
        R.push((R.ecx >>> 0)); // 7c43a9: push ecx
        R.push((R.edx >>> 0)); // 7c43aa: push edx
        pc = 0x7c440f; continue; // 7c43ab: jmp 0x7c440f
      case 0x7c43ad:
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 7c43ad: lea eax, [esp + 0x158]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 7c43b4: lea ecx, [esp + 0x58]
        R.push((R.eax >>> 0)); // 7c43b8: push eax
        R.push((R.ecx >>> 0)); // 7c43b9: push ecx
        R.push(0x0); // 7c43ba: push 0
        R.push(0x0); // 7c43bc: push 0
        R.push(0xa78310); // 7c43be: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c43c3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c43c8: add esp, 0x14
        R.edx = (((R.esp + 0x158) | 0)) | 0; // 7c43cb: lea edx, [esp + 0x158]
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 7c43d2: lea eax, [esp + 0x58]
        R.push(0xc26); // 7c43d6: push 0xc26
        R.push((R.edx >>> 0)); // 7c43db: push edx
        R.push((R.eax >>> 0)); // 7c43dc: push eax
        pc = 0x7c440f; continue; // 7c43dd: jmp 0x7c440f
      case 0x7c43df:
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 7c43df: lea ecx, [esp + 0x158]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 7c43e6: lea edx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 7c43ea: push ecx
        R.push((R.edx >>> 0)); // 7c43eb: push edx
        R.push(0x0); // 7c43ec: push 0
        R.push(0x0); // 7c43ee: push 0
        R.push(0xa78310); // 7c43f0: push 0xa78310
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7c43f5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7c43fa: add esp, 0x14
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 7c43fd: lea eax, [esp + 0x158]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 7c4404: lea ecx, [esp + 0x58]
        R.push(0xc41); // 7c4408: push 0xc41
        R.push((R.eax >>> 0)); // 7c440d: push eax
        R.push((R.ecx >>> 0)); // 7c440e: push ecx
        pc = 0x7c440f; continue;
      case 0x7c440f:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7c440f: call 0x90d130
        R.push((R.eax >>> 0)); // 7c4414: push eax
        R.push(0x9870e8); // 7c4415: push 0x9870e8
        R.push(0xae24d0); // 7c441a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7c441f: call 0x944c9f
        R.push(0x0); // 7c4424: push 0
        R.push(0xae24d0); // 7c4426: push 0xae24d0
        R.push(0x9870e0); // 7c442b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7c4430: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7c4435: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7c4438: mov dword ptr [0xb67a34], 0
        pc = 0x7c4442; continue;
      case 0x7c4442:
        R.edi = (R.pop()) | 0; // 7c4442: pop edi
        R.esi = (R.pop()) | 0; // 7c4443: pop esi
        R.ebp = (R.pop()) | 0; // 7c4444: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7c4445: xor eax, eax
        R.ebx = (R.pop()) | 0; // 7c4447: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x248, 32)) | 0; // 7c4448: add esp, 0x248
        return R.ret(2); // 7c444e: ret 8
      case 0x7c4451:
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4451: mov edi, dword ptr [esp + 0x260]
        pc = 0x7c4458; continue;
      case 0x7c4458:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c4458: mov edx, dword ptr [edi]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7c445a: xor esi, esi
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 7c445c: add edx, 6
        R.eax = ((R.edx >>> 0)) | 0; // 7c445f: mov eax, edx
        R.m.w32(((R.edi) | 0) >>> 0, (R.edx >>> 0)); // 7c4461: mov dword ptr [edi], edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c4463: test eax, eax
        if (R.cLE) { pc = 0x7c44ad; continue; } // 7c4465: jle 0x7c44ad
        pc = 0x7c4467; continue;
      case 0x7c4467:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c4467: mov edx, dword ptr [esp + 0x10]
        R.eax = (((R.edx + 0x2a) | 0)) | 0; // 7c446b: lea eax, [edx + 0x2a]
        pc = 0x7c446e; continue;
      case 0x7c446e:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c446e: mov edx, dword ptr [edi]
        R.ecx = (((R.esi + 0x6) | 0)) | 0; // 7c4470: lea ecx, [esi + 6]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7c4473: cmp ecx, edx
        if (!R.cL) { pc = 0x7c4495; continue; } // 7c4475: jge 0x7c4495
        pc = 0x7c4477; continue;
      case 0x7c4477:
        R.edx = (R.m.u32(((R.eax + 0xfe) | 0) >>> 0)) | 0; // 7c4477: mov edx, dword ptr [eax + 0xfe]
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.edx >>> 0)); // 7c447d: mov dword ptr [eax - 4], edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4480: mov cl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4482: mov bl, byte ptr [eax + 0x102]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7c4488: mov dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c448a: xor dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c448c: and dl, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c448f: xor dl, cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c4491: mov byte ptr [eax], dl
        pc = 0x7c44a3; continue; // 7c4493: jmp 0x7c44a3
      case 0x7c4495:
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, 0xffffffff); // 7c4495: mov dword ptr [eax - 4], 0xffffffff
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c449c: mov cl, byte ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf8, 8)) & 0xff) << 0)) | 0; // 7c449e: and cl, 0xf8
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7c44a1: mov byte ptr [eax], cl
        pc = 0x7c44a3; continue;
      case 0x7c44a3:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c44a3: mov ecx, dword ptr [edi]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7c44a5: inc esi
        R.eax = (R.add((R.eax >>> 0), 0x2b, 32)) | 0; // 7c44a6: add eax, 0x2b
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 7c44a9: cmp esi, ecx
        if (R.cL) { pc = 0x7c446e; continue; } // 7c44ab: jl 0x7c446e
        pc = 0x7c44ad; continue;
      case 0x7c44ad:
        R.ebp = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c44ad: mov ebp, dword ptr [edi]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7c44af: test ebp, ebp
        if (R.cLE) { pc = 0x7c4624; continue; } // 7c44b1: jle 0x7c4624
        pc = 0x7c44b7; continue;
      case 0x7c44b7:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c44b7: mov eax, dword ptr [esp + 0x10]
        R.ecx = (0x6) | 0; // 7c44bb: mov ecx, 6
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c44c0: mov dword ptr [esp + 0x1c], ecx
        R.esi = (((R.eax + 0x2) | 0)) | 0; // 7c44c4: lea esi, [eax + 2]
        pc = 0x7c44c7; continue;
      case 0x7c44c7:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 7c44c7: cmp ecx, ebp
        if (!R.cL) { pc = 0x7c4602; continue; } // 7c44c9: jge 0x7c4602
        pc = 0x7c44cf; continue;
      case 0x7c44cf:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esi + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c44cf: mov di, word ptr [esi - 2]
        R.eax = (((R.esi + 0x126) | 0)) | 0; // 7c44d3: lea eax, [esi + 0x126]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 7c44d9: or edx, 0xffffffff
        pc = 0x7c44dc; continue;
      case 0x7c44dc:
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.eax + -0x26) | 0) >>> 0), 16); // 7c44dc: cmp di, word ptr [eax - 0x26]
        if (!R.zf) { pc = 0x7c4509; continue; } // 7c44e0: jne 0x7c4509
        pc = 0x7c44e2; continue;
      case 0x7c44e2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c44e2: mov bl, byte ptr [eax + 4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c44e5: and bl, 7
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7c44e8: cmp bl, 1
        if (R.zf) { pc = 0x7c4509; continue; } // 7c44eb: je 0x7c4509
        pc = 0x7c44ed; continue;
      case 0x7c44ed:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 7c44ed: cmp dword ptr [eax], edx
        if (!R.zf) { pc = 0x7c4509; continue; } // 7c44ef: jne 0x7c4509
        pc = 0x7c44f1; continue;
      case 0x7c44f1:
        R.sub(R.m.u32(((R.esi + 0x24) | 0) >>> 0), (R.edx >>> 0), 32); // 7c44f1: cmp dword ptr [esi + 0x24], edx
        if (!R.zf) { pc = 0x7c4509; continue; } // 7c44f4: jne 0x7c4509
        pc = 0x7c44f6; continue;
      case 0x7c44f6:
        R.ebx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7c44f6: mov ebx, dword ptr [esi]
        R.sub((R.ebx >>> 0), R.m.u32(((R.eax + -0x24) | 0) >>> 0), 32); // 7c44f8: cmp ebx, dword ptr [eax - 0x24]
        if (!R.zf) { pc = 0x7c4509; continue; } // 7c44fb: jne 0x7c4509
        pc = 0x7c44fd; continue;
      case 0x7c44fd:
        R.sub(R.m.u16(((R.esi + 0x12) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7c44fd: cmp word ptr [esi + 0x12], dx
        if (R.zf) { pc = 0x7c4509; continue; } // 7c4501: je 0x7c4509
        pc = 0x7c4503; continue;
      case 0x7c4503:
        R.sub(R.m.u16(((R.eax + -0x12) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 7c4503: cmp word ptr [eax - 0x12], dx
        if (!R.zf) { pc = 0x7c451a; continue; } // 7c4507: jne 0x7c451a
        pc = 0x7c4509; continue;
      case 0x7c4509:
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 7c4509: add ecx, 6
        R.eax = (R.add((R.eax >>> 0), 0x102, 32)) | 0; // 7c450c: add eax, 0x102
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 7c4511: cmp ecx, ebp
        if (R.cL) { pc = 0x7c44dc; continue; } // 7c4513: jl 0x7c44dc
        pc = 0x7c4515; continue;
      case 0x7c4515:
        pc = 0x7c4602; continue; // 7c4515: jmp 0x7c4602
      case 0x7c451a:
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c451a: mov edi, dword ptr [esp + 0x10]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 7c451e: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c4525: sub eax, ecx
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7c4527: add edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4529: mov cl, byte ptr [esi + 4]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7c452c: lea eax, [eax + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + R.eax * 2 + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c452f: mov bl, byte ptr [edi + eax*2 + 6]
        R.eax = (((R.edi + R.eax * 2) | 0)) | 0; // 7c4533: lea eax, [edi + eax*2]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4536: add bl, cl
        R.m.w8(((R.eax + 0x6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c4538: mov byte ptr [eax + 6], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c453b: mov cl, byte ptr [esi + 5]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c453e: mov bl, byte ptr [eax + 7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4541: add bl, cl
        R.m.w8(((R.eax + 0x7) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c4543: mov byte ptr [eax + 7], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4546: mov cl, byte ptr [esi + 6]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4549: mov bl, byte ptr [eax + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c454c: add bl, cl
        R.m.w8(((R.eax + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c454e: mov byte ptr [eax + 8], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4551: mov cl, byte ptr [esi + 7]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4554: mov bl, byte ptr [eax + 9]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4557: add bl, cl
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c4559: mov byte ptr [eax + 9], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c455c: mov cl, byte ptr [esi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c455f: mov bl, byte ptr [eax + 0xa]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4562: add bl, cl
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c4564: mov byte ptr [eax + 0xa], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x9) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4567: mov cl, byte ptr [esi + 9]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c456a: mov bl, byte ptr [eax + 0xb]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c456d: add bl, cl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c456f: mov byte ptr [eax + 0xb], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4572: mov cl, byte ptr [esi + 0xa]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4575: mov bl, byte ptr [eax + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4578: add bl, cl
        R.m.w8(((R.eax + 0xc) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c457a: mov byte ptr [eax + 0xc], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c457d: mov cl, byte ptr [esi + 0xb]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4580: mov bl, byte ptr [eax + 0xd]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4583: add bl, cl
        R.m.w8(((R.eax + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c4585: mov byte ptr [eax + 0xd], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4588: mov cl, byte ptr [esi + 0xc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c458b: mov bl, byte ptr [eax + 0xe]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c458e: add bl, cl
        R.m.w8(((R.eax + 0xe) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c4590: mov byte ptr [eax + 0xe], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4593: mov cl, byte ptr [esi + 0xd]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4596: mov bl, byte ptr [eax + 0xf]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c4599: add bl, cl
        R.m.w8(((R.eax + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c459b: mov byte ptr [eax + 0xf], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c459e: mov cl, byte ptr [esi + 0xe]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45a1: mov bl, byte ptr [eax + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c45a4: add bl, cl
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c45a6: mov byte ptr [eax + 0x10], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xf) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45a9: mov cl, byte ptr [esi + 0xf]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45ac: mov bl, byte ptr [eax + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c45af: add bl, cl
        R.m.w8(((R.eax + 0x11) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c45b1: mov byte ptr [eax + 0x11], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45b4: mov cl, byte ptr [esi + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45b7: mov bl, byte ptr [eax + 0x12]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c45ba: add bl, cl
        R.m.w8(((R.eax + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c45bc: mov byte ptr [eax + 0x12], bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45bf: mov cl, byte ptr [esi + 0x11]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45c2: mov bl, byte ptr [eax + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c45c5: add bl, cl
        R.m.w8(((R.eax + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7c45c7: mov byte ptr [eax + 0x13], bl
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c45ca: mov cx, word ptr [esi + 0x12]
        R.m.w16(((R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + 0x14) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 7c45ce: add word ptr [eax + 0x14], cx
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 7c45d2: mov ecx, dword ptr [esi + 0x24]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7c45d5: cmp ecx, edx
        if (!R.zf) { pc = 0x7c45e9; continue; } // 7c45d7: jne 0x7c45e9
        pc = 0x7c45d9; continue;
      case 0x7c45d9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45d9: mov bl, byte ptr [esi + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c45dc: and bl, 7
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 7c45df: cmp bl, 1
        if (!R.zf) { pc = 0x7c45fc; continue; } // 7c45e2: jne 0x7c45fc
        pc = 0x7c45e4; continue;
      case 0x7c45e4:
        R.sub(R.m.u32(((R.eax + 0x26) | 0) >>> 0), (R.edx >>> 0), 32); // 7c45e4: cmp dword ptr [eax + 0x26], edx
        if (!R.zf) { pc = 0x7c45fc; continue; } // 7c45e7: jne 0x7c45fc
        pc = 0x7c45e9; continue;
      case 0x7c45e9:
        R.m.w32(((R.eax + 0x26) | 0) >>> 0, (R.ecx >>> 0)); // 7c45e9: mov dword ptr [eax + 0x26], ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x2a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45ec: mov cl, byte ptr [eax + 0x2a]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c45ef: mov dl, byte ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c45f2: xor dl, cl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x7, 8)) & 0xff) << 0)) | 0; // 7c45f4: and dl, 7
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7c45f7: xor dl, cl
        R.m.w8(((R.eax + 0x2a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 7c45f9: mov byte ptr [eax + 0x2a], dl
        pc = 0x7c45fc; continue;
      case 0x7c45fc:
        R.m.w16(((R.esi + -0x2) | 0) >>> 0, 0x0); // 7c45fc: mov word ptr [esi - 2], 0
        pc = 0x7c4602; continue;
      case 0x7c4602:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c4602: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4606: mov eax, dword ptr [esp + 0x260]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 7c460d: inc ecx
        R.esi = (R.add((R.esi >>> 0), 0x2b, 32)) | 0; // 7c460e: add esi, 0x2b
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c4611: mov ebp, dword ptr [eax]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c4613: mov dword ptr [esp + 0x1c], ecx
        R.edx = (((R.ecx + -0x6) | 0)) | 0; // 7c4617: lea edx, [ecx - 6]
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 7c461a: cmp edx, ebp
        if (R.cL) { pc = 0x7c44c7; continue; } // 7c461c: jl 0x7c44c7
        pc = 0x7c4622; continue;
      case 0x7c4622:
        R.edi = ((R.eax >>> 0)) | 0; // 7c4622: mov edi, eax
        pc = 0x7c4624; continue;
      case 0x7c4624:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c4624: mov esi, dword ptr [edi]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7c4626: xor ebp, ebp
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c4628: test esi, esi
        if (R.cLE) { pc = 0x7c46fc; continue; } // 7c462a: jle 0x7c46fc
        pc = 0x7c4630; continue;
      case 0x7c4630:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c4630: mov ebx, dword ptr [esp + 0x10]
        R.eax = (((R.ebp * 8) | 0)) | 0; // 7c4634: lea eax, [ebp*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 7c463b: sub eax, ebp
        R.ecx = (((R.ebx + R.ebp) | 0)) | 0; // 7c463d: lea ecx, [ebx + ebp]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7c4640: lea eax, [eax + eax*2]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7c4643: lea eax, [ecx + eax*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4646: mov cl, byte ptr [eax + 6]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c4649: test cl, cl
        if (!R.zf) { pc = 0x7c46d6; continue; } // 7c464b: jne 0x7c46d6
        pc = 0x7c4651; continue;
      case 0x7c4651:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x7) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4651: mov cl, byte ptr [eax + 7]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c4654: test cl, cl
        if (!R.zf) { pc = 0x7c46d6; continue; } // 7c4656: jne 0x7c46d6
        pc = 0x7c4658; continue;
      case 0x7c4658:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xdd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4658: mov cl, byte ptr [eax + 0xdd]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c465e: test cl, cl
        if (!R.zf) { pc = 0x7c46d6; continue; } // 7c4660: jne 0x7c46d6
        pc = 0x7c4662; continue;
      case 0x7c4662:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0xde) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7c4662: mov cl, byte ptr [eax + 0xde]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 7c4668: test cl, cl
        if (!R.zf) { pc = 0x7c46d6; continue; } // 7c466a: jne 0x7c46d6
        pc = 0x7c466c; continue;
      case 0x7c466c:
        R.sub(R.m.u16(((R.eax) | 0) >>> 0), 0x0, 16); // 7c466c: cmp word ptr [eax], 0
        if (R.zf) { pc = 0x7c46d6; continue; } // 7c4670: je 0x7c46d6
        pc = 0x7c4672; continue;
      case 0x7c4672:
        R.sub(R.m.u32(((R.eax + 0x26) | 0) >>> 0), 0xffffffff, 32); // 7c4672: cmp dword ptr [eax + 0x26], -1
        if (!R.zf) { pc = 0x7c46d6; continue; } // 7c4676: jne 0x7c46d6
        pc = 0x7c4678; continue;
      case 0x7c4678:
        R.logic(R.m.u8(((R.eax + 0x2a) | 0) >>> 0) & 0x7, 8); // 7c4678: test byte ptr [eax + 0x2a], 7
        if (!R.zf) { pc = 0x7c46d6; continue; } // 7c467c: jne 0x7c46d6
        pc = 0x7c467e; continue;
      case 0x7c467e:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7c467e: xor ecx, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7c4680: test esi, esi
        if (R.cLE) { pc = 0x7c46ef; continue; } // 7c4682: jle 0x7c46ef
        pc = 0x7c4684; continue;
      case 0x7c4684:
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 7c4684: cmp ebp, ecx
        if (R.zf) { pc = 0x7c46a7; continue; } // 7c4686: je 0x7c46a7
        pc = 0x7c4688; continue;
      case 0x7c4688:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 7c4688: mov edx, dword ptr [eax + 2]
        R.sub((R.edx >>> 0), 0xffffffff, 32); // 7c468b: cmp edx, -1
        if (R.zf) { pc = 0x7c46bd; continue; } // 7c468e: je 0x7c46bd
        pc = 0x7c4690; continue;
      case 0x7c4690:
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7c4690: mov di, word ptr [eax]
        R.sub(R.m.u16(((R.ebx) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 7c4693: cmp word ptr [ebx], di
        if (!R.zf) { pc = 0x7c46a7; continue; } // 7c4696: jne 0x7c46a7
        pc = 0x7c4698; continue;
      case 0x7c4698:
        R.edi = (((R.ebp + 0x6) | 0)) | 0; // 7c4698: lea edi, [ebp + 6]
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7c469b: cmp edi, esi
        if (!R.cL) { pc = 0x7c46a7; continue; } // 7c469d: jge 0x7c46a7
        pc = 0x7c469f; continue;
      case 0x7c469f:
        R.sub(R.m.u32(((R.eax + 0x104) | 0) >>> 0), (R.edx >>> 0), 32); // 7c469f: cmp dword ptr [eax + 0x104], edx
        if (R.zf) { pc = 0x7c46bd; continue; } // 7c46a5: je 0x7c46bd
        pc = 0x7c46a7; continue;
      case 0x7c46a7:
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 7c46a7: add ecx, 6
        R.ebx = (R.add((R.ebx >>> 0), 0x102, 32)) | 0; // 7c46aa: add ebx, 0x102
        R.sub((R.ecx >>> 0), (R.esi >>> 0), 32); // 7c46b0: cmp ecx, esi
        if (R.cL) { pc = 0x7c4684; continue; } // 7c46b2: jl 0x7c4684
        pc = 0x7c46b4; continue;
      case 0x7c46b4:
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c46b4: mov edi, dword ptr [esp + 0x260]
        pc = 0x7c46ef; continue; // 7c46bb: jmp 0x7c46ef
      case 0x7c46bd:
        R.ecx = (0x6) | 0; // 7c46bd: mov ecx, 6
        pc = 0x7c46c2; continue;
      case 0x7c46c2:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 7c46c2: mov word ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0x2b, 32)) | 0; // 7c46c7: add eax, 0x2b
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c46ca: dec ecx
        if (!R.zf) { pc = 0x7c46c2; continue; } // 7c46cb: jne 0x7c46c2
        pc = 0x7c46cd; continue;
      case 0x7c46cd:
        R.edi = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c46cd: mov edi, dword ptr [esp + 0x260]
        pc = 0x7c46ef; continue; // 7c46d4: jmp 0x7c46ef
      case 0x7c46d6:
        R.sub(R.m.u32(((R.eax + 0xd9) | 0) >>> 0), 0xffffffff, 32); // 7c46d6: cmp dword ptr [eax + 0xd9], -1
        if (!R.zf) { pc = 0x7c46ef; continue; } // 7c46dd: jne 0x7c46ef
        pc = 0x7c46df; continue;
      case 0x7c46df:
        R.ecx = (0x6) | 0; // 7c46df: mov ecx, 6
        pc = 0x7c46e4; continue;
      case 0x7c46e4:
        R.m.w16(((R.eax) | 0) >>> 0, 0x0); // 7c46e4: mov word ptr [eax], 0
        R.eax = (R.add((R.eax >>> 0), 0x2b, 32)) | 0; // 7c46e9: add eax, 0x2b
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7c46ec: dec ecx
        if (!R.zf) { pc = 0x7c46e4; continue; } // 7c46ed: jne 0x7c46e4
        pc = 0x7c46ef; continue;
      case 0x7c46ef:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c46ef: mov esi, dword ptr [edi]
        R.ebp = (R.add((R.ebp >>> 0), 0x6, 32)) | 0; // 7c46f1: add ebp, 6
        R.sub((R.ebp >>> 0), (R.esi >>> 0), 32); // 7c46f4: cmp ebp, esi
        if (R.cL) { pc = 0x7c4630; continue; } // 7c46f6: jl 0x7c4630
        pc = 0x7c46fc; continue;
      case 0x7c46fc:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c46fc: mov eax, dword ptr [edi]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 7c46fe: xor ebx, ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7c4700: test eax, eax
        if (R.cLE) { pc = 0x7c479b; continue; } // 7c4702: jle 0x7c479b
        pc = 0x7c4708; continue;
      case 0x7c4708:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c4708: mov ecx, dword ptr [esp + 0x10]
        R.ebp = (0x6) | 0; // 7c470c: mov ebp, 6
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c4711: mov dword ptr [esp + 0x1c], ecx
        R.esi = (((R.ecx + 0x102) | 0)) | 0; // 7c4715: lea esi, [ecx + 0x102]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7c471b: mov dword ptr [esp + 0x14], esi
        pc = 0x7c471f; continue;
      case 0x7c471f:
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 7c471f: cmp word ptr [ecx], 0
        if (!R.zf) { pc = 0x7c477b; continue; } // 7c4723: jne 0x7c477b
        pc = 0x7c4725; continue;
      case 0x7c4725:
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 7c4725: cmp ebp, eax
        R.edx = ((R.ebp >>> 0)) | 0; // 7c4727: mov edx, ebp
        if (!R.cL) { pc = 0x7c4759; continue; } // 7c4729: jge 0x7c4759
        pc = 0x7c472b; continue;
      case 0x7c472b:
        R.eax = ((R.esi >>> 0)) | 0; // 7c472b: mov eax, esi
        pc = 0x7c472d; continue;
      case 0x7c472d:
        R.edi = (((R.eax + -0x102) | 0)) | 0; // 7c472d: lea edi, [eax - 0x102]
        R.ecx = (0x40) | 0; // 7c4733: mov ecx, 0x40
        R.esi = ((R.eax >>> 0)) | 0; // 7c4738: mov esi, eax
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 7c473a: add edx, 6
        R.str('rep movsd'); // 7c473d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c473f: mov ecx, dword ptr [esp + 0x260]
        R.eax = (R.add((R.eax >>> 0), 0x102, 32)) | 0; // 7c4746: add eax, 0x102
        R.str('movsw'); // 7c474b: movsw word ptr es:[edi], word ptr [esi]
        R.sub((R.edx >>> 0), R.m.u32(((R.ecx) | 0) >>> 0), 32); // 7c474d: cmp edx, dword ptr [ecx]
        if (R.cL) { pc = 0x7c472d; continue; } // 7c474f: jl 0x7c472d
        pc = 0x7c4751; continue;
      case 0x7c4751:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7c4751: mov esi, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7c4755: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x7c4759; continue;
      case 0x7c4759:
        R.eax = (R.m.u32(((R.esp + 0x260) | 0) >>> 0)) | 0; // 7c4759: mov eax, dword ptr [esp + 0x260]
        R.ebx = (R.sub((R.ebx >>> 0), 0x6, 32)) | 0; // 7c4760: sub ebx, 6
        R.ecx = (R.sub((R.ecx >>> 0), 0x102, 32)) | 0; // 7c4763: sub ecx, 0x102
        R.ebp = (R.sub((R.ebp >>> 0), 0x6, 32)) | 0; // 7c4769: sub ebp, 6
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7c476c: mov edx, dword ptr [eax]
        R.edi = ((R.eax >>> 0)) | 0; // 7c476e: mov edi, eax
        R.edx = (R.add((R.edx >>> 0), 0xfffffffa, 32)) | 0; // 7c4770: add edx, -6
        R.esi = (R.sub((R.esi >>> 0), 0x102, 32)) | 0; // 7c4773: sub esi, 0x102
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 7c4779: mov dword ptr [eax], edx
        pc = 0x7c477b; continue;
      case 0x7c477b:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7c477b: mov eax, dword ptr [edi]
        R.ebx = (R.add((R.ebx >>> 0), 0x6, 32)) | 0; // 7c477d: add ebx, 6
        R.ecx = (R.add((R.ecx >>> 0), 0x102, 32)) | 0; // 7c4780: add ecx, 0x102
        R.ebp = (R.add((R.ebp >>> 0), 0x6, 32)) | 0; // 7c4786: add ebp, 6
        R.esi = (R.add((R.esi >>> 0), 0x102, 32)) | 0; // 7c4789: add esi, 0x102
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7c478f: cmp ebx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 7c4791: mov dword ptr [esp + 0x1c], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7c4795: mov dword ptr [esp + 0x14], esi
        if (R.cL) { pc = 0x7c471f; continue; } // 7c4799: jl 0x7c471f
        pc = 0x7c479b; continue;
      case 0x7c479b:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7c479b: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 7c479f: pop edi
        R.esi = (R.pop()) | 0; // 7c47a0: pop esi
        R.ebp = (R.pop()) | 0; // 7c47a1: pop ebp
        R.ebx = (R.pop()) | 0; // 7c47a2: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x248, 32)) | 0; // 7c47a3: add esp, 0x248
        return R.ret(2); // 7c47a9: ret 8
      default: throw new Error(`f_7c3e40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
