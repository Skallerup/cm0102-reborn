// 0x904e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 903890=0t, 9050d0=6c, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_904e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x904e30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x904e30:
        R.esp = (R.sub((R.esp >>> 0), 0x10, 32)) | 0; // 904e30: sub esp, 0x10
        R.push((R.ebx >>> 0)); // 904e33: push ebx
        R.push((R.ebp >>> 0)); // 904e34: push ebp
        R.push((R.esi >>> 0)); // 904e35: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 904e36: mov esi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 904e38: xor cl, cl
        R.push((R.edi >>> 0)); // 904e3a: push edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 904e3b: mov dword ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904e43: mov byte ptr [esp + 0x12], cl
        pc = 0x904e47; continue;
      case 0x904e47:
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 904e47: cmp cl, 8
        if (!R.cL) { pc = 0x904e56; continue; } // 904e4a: jge 0x904e56
        pc = 0x904e4c; continue;
      case 0x904e4c:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 904e4c: mov dword ptr [esp + 0x18], 1
        pc = 0x904e65; continue; // 904e54: jmp 0x904e65
      case 0x904e56:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 904e56: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0xc, 8); // 904e58: cmp cl, 0xc
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 904e5b: setge al
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 904e5e: add eax, 2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 904e61: mov dword ptr [esp + 0x18], eax
        pc = 0x904e65; continue;
      case 0x904e65:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esi + 0x438) | 0) >>> 0), 8); // 904e65: cmp cl, byte ptr [esi + 0x438]
        if (!R.zf) { pc = 0x904e72; continue; } // 904e6b: jne 0x904e72
        pc = 0x904e6d; continue;
      case 0x904e6d:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x0); // 904e6d: mov byte ptr [esp + 0x12], 0
        pc = 0x904e72; continue;
      case 0x904e72:
        R.edi = (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) | 0; // 904e72: movsx edi, byte ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 904e77: mov dword ptr [esp + 0x1c], edi
        R.eax = (((R.edi + R.edi * 8) | 0)) | 0; // 904e7b: lea eax, [edi + edi*8]
        R.ecx = (R.m.u32(((R.esi + R.eax * 2) | 0) >>> 0)) | 0; // 904e7e: mov ecx, dword ptr [esi + eax*2]
        R.ebx = (((R.esi + R.eax * 2) | 0)) | 0; // 904e81: lea ebx, [esi + eax*2]
        R.sub((R.ecx >>> 0), R.m.u32(((0x9cf2e4) | 0) >>> 0), 32); // 904e84: cmp ecx, dword ptr [0x9cf2e4]
        if (!R.zf) { pc = 0x904fed; continue; } // 904e8a: jne 0x904fed
        pc = 0x904e90; continue;
      case 0x904e90:
        R.ecx = ((R.esi >>> 0)) | 0; // 904e90: mov ecx, esi
        R.call(0x903890, { n: 0, thisEcx: true, calleeClean: false }); // 904e92: call 0x903890
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904e97: test eax, eax
        if (!R.zf) { pc = 0x904eb9; continue; } // 904e99: jne 0x904eb9
        pc = 0x904e9b; continue;
      case 0x904e9b:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 904e9b: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 904e9d: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 904ea1: mov ecx, dword ptr [esp + 0x24]
        R.push(0x1); // 904ea5: push 1
        R.push(0x1); // 904ea7: push 1
        R.push(0x1); // 904ea9: push 1
        R.push((R.edx >>> 0)); // 904eab: push edx
        R.push((R.eax >>> 0)); // 904eac: push eax
        R.push((R.ecx >>> 0)); // 904ead: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 904eae: mov ecx, esi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904eb0: call 0x9050d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904eb5: test eax, eax
        if (R.zf) { pc = 0x904f24; continue; } // 904eb7: je 0x904f24
        pc = 0x904eb9; continue;
      case 0x904eb9:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904eb9: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 904ebc: test ecx, ecx
        if (R.zf) { pc = 0x904f24; continue; } // 904ebe: je 0x904f24
        pc = 0x904ec0; continue;
      case 0x904ec0:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904ec0: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x904f24; continue; } // 904ec7: jne 0x904f24
        pc = 0x904ec9; continue;
      case 0x904ec9:
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 904ec9: mov edx, dword ptr [0x9cf6f8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904ecf: mov cl, byte ptr [esp + 0x18]
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 904ed3: mov dword ptr [eax + 0x1db], edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 904ed9: mov edx, dword ptr [esp + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 904edd: inc edx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 904ede: cmp edi, -1
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904ee1: mov byte ptr [eax + 0x1df], cl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 904ee7: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x904f11; continue; } // 904eeb: jne 0x904f11
        pc = 0x904eed; continue;
      case 0x904eed:
        R.edx = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904eed: movsx edx, byte ptr [esi + 0x438]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 904ef4: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904ef6: test edx, edx
        if (R.cLE) { pc = 0x904f11; continue; } // 904ef8: jle 0x904f11
        pc = 0x904efa; continue;
      case 0x904efa:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904efa: mov eax, dword ptr [eax + 0x53]
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 904efd: mov ebp, dword ptr [eax]
        R.eax = ((R.esi >>> 0)) | 0; // 904eff: mov eax, esi
        pc = 0x904f01; continue;
      case 0x904f01:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 904f01: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x904f0f; continue; } // 904f03: je 0x904f0f
        pc = 0x904f05; continue;
      case 0x904f05:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 904f05: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 904f06: add eax, 0x12
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 904f09: cmp ecx, edx
        if (R.cL) { pc = 0x904f01; continue; } // 904f0b: jl 0x904f01
        pc = 0x904f0d; continue;
      case 0x904f0d:
        pc = 0x904f11; continue; // 904f0d: jmp 0x904f11
      case 0x904f0f:
        R.edi = ((R.ecx >>> 0)) | 0; // 904f0f: mov edi, ecx
        pc = 0x904f11; continue;
      case 0x904f11:
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 904f11: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904f14: mov edi, dword ptr [esp + 0x1c]
        R.eax = (((R.esi + R.ecx * 2 + 0x11) | 0)) | 0; // 904f18: lea eax, [esi + ecx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904f1c: mov cl, byte ptr [esi + ecx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904f20: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904f22: mov byte ptr [eax], cl
        pc = 0x904f24; continue;
      case 0x904f24:
        R.sub(R.m.u8(((R.ebx + 0xe) | 0) >>> 0), 0x2, 8); // 904f24: cmp byte ptr [ebx + 0xe], 2
        if (!R.zf) { pc = 0x904fc0; continue; } // 904f28: jne 0x904fc0
        pc = 0x904f2e; continue;
      case 0x904f2e:
        R.ecx = ((R.esi >>> 0)) | 0; // 904f2e: mov ecx, esi
        R.call(0x903890, { n: 0, thisEcx: true, calleeClean: false }); // 904f30: call 0x903890
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904f35: test eax, eax
        if (!R.zf) { pc = 0x904f57; continue; } // 904f37: jne 0x904f57
        pc = 0x904f39; continue;
      case 0x904f39:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 904f39: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 904f3b: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 904f3f: mov ecx, dword ptr [esp + 0x24]
        R.push(0x1); // 904f43: push 1
        R.push(0x1); // 904f45: push 1
        R.push(0x1); // 904f47: push 1
        R.push((R.edx >>> 0)); // 904f49: push edx
        R.push((R.eax >>> 0)); // 904f4a: push eax
        R.push((R.ecx >>> 0)); // 904f4b: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 904f4c: mov ecx, esi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 904f4e: call 0x9050d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904f53: test eax, eax
        if (R.zf) { pc = 0x904fc0; continue; } // 904f55: je 0x904fc0
        pc = 0x904f57; continue;
      case 0x904f57:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904f57: mov ecx, dword ptr [eax + 0x53]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 904f5a: test ecx, ecx
        if (R.zf) { pc = 0x904fc0; continue; } // 904f5c: je 0x904fc0
        pc = 0x904f5e; continue;
      case 0x904f5e:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 904f5e: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x904fc0; continue; } // 904f65: jne 0x904fc0
        pc = 0x904f67; continue;
      case 0x904f67:
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 904f67: mov edx, dword ptr [0x9cf6f8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904f6d: mov cl, byte ptr [esp + 0x18]
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 904f71: mov dword ptr [eax + 0x1db], edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 904f77: mov edx, dword ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904f7b: inc cl
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 904f7d: inc edx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 904f7e: cmp edi, -1
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904f81: mov byte ptr [eax + 0x1df], cl
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 904f87: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x904fb1; continue; } // 904f8b: jne 0x904fb1
        pc = 0x904f8d; continue;
      case 0x904f8d:
        R.edx = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 904f8d: movsx edx, byte ptr [esi + 0x438]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 904f94: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 904f96: test edx, edx
        if (R.cLE) { pc = 0x904fb1; continue; } // 904f98: jle 0x904fb1
        pc = 0x904f9a; continue;
      case 0x904f9a:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 904f9a: mov eax, dword ptr [eax + 0x53]
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 904f9d: mov ebp, dword ptr [eax]
        R.eax = ((R.esi >>> 0)) | 0; // 904f9f: mov eax, esi
        pc = 0x904fa1; continue;
      case 0x904fa1:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ebp >>> 0), 32); // 904fa1: cmp dword ptr [eax], ebp
        if (R.zf) { pc = 0x904faf; continue; } // 904fa3: je 0x904faf
        pc = 0x904fa5; continue;
      case 0x904fa5:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 904fa5: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x12, 32)) | 0; // 904fa6: add eax, 0x12
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 904fa9: cmp ecx, edx
        if (R.cL) { pc = 0x904fa1; continue; } // 904fab: jl 0x904fa1
        pc = 0x904fad; continue;
      case 0x904fad:
        pc = 0x904fb1; continue; // 904fad: jmp 0x904fb1
      case 0x904faf:
        R.edi = ((R.ecx >>> 0)) | 0; // 904faf: mov edi, ecx
        pc = 0x904fb1; continue;
      case 0x904fb1:
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 904fb1: lea ecx, [edi + edi*8]
        R.eax = (((R.esi + R.ecx * 2 + 0x11) | 0)) | 0; // 904fb4: lea eax, [esi + ecx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.ecx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904fb8: mov cl, byte ptr [esi + ecx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 904fbc: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 904fbe: mov byte ptr [eax], cl
        pc = 0x904fc0; continue;
      case 0x904fc0:
        R.eax = (R.m.u32(((R.esi + 0x43b) | 0) >>> 0)) | 0; // 904fc0: mov eax, dword ptr [esi + 0x43b]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 904fc6: test eax, eax
        if (R.zf) { pc = 0x9050ad; continue; } // 904fc8: je 0x9050ad
        pc = 0x904fce; continue;
      case 0x904fce:
        R.push((R.eax >>> 0)); // 904fce: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 904fcf: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 904fd4: add esp, 4
        R.m.w32(((R.esi + 0x43b) | 0) >>> 0, 0x0); // 904fd7: mov dword ptr [esi + 0x43b], 0
        R.m.w8(((R.esi + 0x43f) | 0) >>> 0, 0x0); // 904fe1: mov byte ptr [esi + 0x43f], 0
        pc = 0x9050ad; continue; // 904fe8: jmp 0x9050ad
      case 0x904fed:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 904fed: mov al, byte ptr [ebx + 0xe]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 904ff0: mov byte ptr [esp + 0x13], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 904ff5: test al, al
        if (R.cLE) { pc = 0x9050ad; continue; } // 904ff7: jle 0x9050ad
        pc = 0x904ffd; continue;
      case 0x904ffd:
        pc = 0x905003; continue; // 904ffd: jmp 0x905003
      case 0x904fff:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 904fff: mov edi, dword ptr [esp + 0x1c]
        pc = 0x905003; continue;
      case 0x905003:
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x3c, 16); // 905003: cmp word ptr [esp + 0x14], 0x3c
        if (!R.cL) { pc = 0x9050ad; continue; } // 905009: jge 0x9050ad
        pc = 0x90500f; continue;
      case 0x90500f:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 90500f: mov edx, dword ptr [ebx]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 905011: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 905015: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 905019: push 0
        R.push(0x1); // 90501b: push 1
        R.push(0x1); // 90501d: push 1
        R.push((R.edx >>> 0)); // 90501f: push edx
        R.push((R.eax >>> 0)); // 905020: push eax
        R.push((R.ecx >>> 0)); // 905021: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 905022: mov ecx, esi
        R.call(0x9050d0, { n: 6, thisEcx: false, calleeClean: true }); // 905024: call 0x9050d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 905029: test eax, eax
        if (R.zf) { pc = 0x905098; continue; } // 90502b: je 0x905098
        pc = 0x90502d; continue;
      case 0x90502d:
        R.ebp = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 90502d: mov ebp, dword ptr [eax + 0x53]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 905030: test ebp, ebp
        if (R.zf) { pc = 0x905098; continue; } // 905032: je 0x905098
        pc = 0x905034; continue;
      case 0x905034:
        R.sub(R.m.u32(((R.eax + 0x1db) | 0) >>> 0), 0xffffffff, 32); // 905034: cmp dword ptr [eax + 0x1db], -1
        if (!R.zf) { pc = 0x905098; continue; } // 90503b: jne 0x905098
        pc = 0x90503d; continue;
      case 0x90503d:
        R.edx = (R.m.u32(((0x9cf6f8) | 0) >>> 0)) | 0; // 90503d: mov edx, dword ptr [0x9cf6f8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905043: mov cl, byte ptr [esp + 0x13]
        R.m.w32(((R.eax + 0x1db) | 0) >>> 0, (R.edx >>> 0)); // 905047: mov dword ptr [eax + 0x1db], edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90504d: mov dl, byte ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 905051: add cl, dl
        R.m.w8(((R.eax + 0x1df) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 905053: mov byte ptr [eax + 0x1df], cl
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 905059: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 90505d: inc ecx
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 90505e: cmp edi, -1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 905061: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x905089; continue; } // 905065: jne 0x905089
        pc = 0x905067; continue;
      case 0x905067:
        R.edx = (((R.m.u8(((R.esi + 0x438) | 0) >>> 0)) << 24 >> 24)) | 0; // 905067: movsx edx, byte ptr [esi + 0x438]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90506e: xor eax, eax
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 905070: test edx, edx
        if (R.cLE) { pc = 0x905089; continue; } // 905072: jle 0x905089
        pc = 0x905074; continue;
      case 0x905074:
        R.ebp = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 905074: mov ebp, dword ptr [ebp]
        R.ecx = ((R.esi >>> 0)) | 0; // 905077: mov ecx, esi
        pc = 0x905079; continue;
      case 0x905079:
        R.sub(R.m.u32(((R.ecx) | 0) >>> 0), (R.ebp >>> 0), 32); // 905079: cmp dword ptr [ecx], ebp
        if (R.zf) { pc = 0x905087; continue; } // 90507b: je 0x905087
        pc = 0x90507d; continue;
      case 0x90507d:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 90507d: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x12, 32)) | 0; // 90507e: add ecx, 0x12
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 905081: cmp eax, edx
        if (R.cL) { pc = 0x905079; continue; } // 905083: jl 0x905079
        pc = 0x905085; continue;
      case 0x905085:
        pc = 0x905089; continue; // 905085: jmp 0x905089
      case 0x905087:
        R.edi = ((R.eax >>> 0)) | 0; // 905087: mov edi, eax
        pc = 0x905089; continue;
      case 0x905089:
        R.edx = (((R.edi + R.edi * 8) | 0)) | 0; // 905089: lea edx, [edi + edi*8]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + R.edx * 2 + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90508c: mov cl, byte ptr [esi + edx*2 + 0x11]
        R.eax = (((R.esi + R.edx * 2 + 0x11) | 0)) | 0; // 905090: lea eax, [esi + edx*2 + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 905094: inc cl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 905096: mov byte ptr [eax], cl
        pc = 0x905098; continue;
      case 0x905098:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 905098: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebx + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90509c: mov cl, byte ptr [ebx + 0xe]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90509f: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 9050a1: cmp al, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9050a3: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x904fff; continue; } // 9050a7: jl 0x904fff
        pc = 0x9050ad; continue;
      case 0x9050ad:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9050ad: mov cl, byte ptr [esp + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9050b1: inc cl
        R.sub(R.m.u16(((R.esp + 0x14) | 0) >>> 0), 0x3c, 16); // 9050b3: cmp word ptr [esp + 0x14], 0x3c
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 9050b9: mov byte ptr [esp + 0x12], cl
        if (R.cL) { pc = 0x904e47; continue; } // 9050bd: jl 0x904e47
        pc = 0x9050c3; continue;
      case 0x9050c3:
        R.edi = (R.pop()) | 0; // 9050c3: pop edi
        R.esi = (R.pop()) | 0; // 9050c4: pop esi
        R.ebp = (R.pop()) | 0; // 9050c5: pop ebp
        R.ebx = (R.pop()) | 0; // 9050c6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9050c7: add esp, 0x10
        return R.ret(2); // 9050ca: ret 8
      default: throw new Error(`f_904e30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
