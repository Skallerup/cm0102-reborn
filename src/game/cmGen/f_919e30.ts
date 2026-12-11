// 0x919e30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_919e30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x919e30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x919e30:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 919e30: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 919e36: push ebx
        R.push((R.ebp >>> 0)); // 919e37: push ebp
        R.push((R.esi >>> 0)); // 919e38: push esi
        R.push((R.edi >>> 0)); // 919e39: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 919e3a: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 919e3c: xor ebx, ebx
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 919e3e: or edi, 0xffffffff
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, 0x32); // 919e41: mov dword ptr [esi + 0xf2], 0x32
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 919e4b: mov byte ptr [esi + 0xf6], bl
        R.m.w16(((R.esi + 0xa7) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 919e51: mov word ptr [esi + 0xa7], di
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 919e58: mov ecx, dword ptr [0xb5e134]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 919e5e: cmp ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 919e60: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 919e64: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x919ec8; continue; } // 919e68: jne 0x919ec8
        pc = 0x919e6a; continue;
      case 0x919e6a:
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 919e6a: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 919e6e: lea ecx, [esp + 0x11c]
        R.push((R.eax >>> 0)); // 919e75: push eax
        R.push((R.ecx >>> 0)); // 919e76: push ecx
        R.push((R.ebx >>> 0)); // 919e77: push ebx
        R.push((R.ebx >>> 0)); // 919e78: push ebx
        R.push(0xad4a6c); // 919e79: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 919e7e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 919e83: add esp, 0x14
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 919e86: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 919e8a: lea eax, [esp + 0x11c]
        R.push(0x4c1); // 919e91: push 0x4c1
        R.push((R.edx >>> 0)); // 919e96: push edx
        R.push((R.eax >>> 0)); // 919e97: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 919e98: call 0x90d130
        R.push((R.eax >>> 0)); // 919e9d: push eax
        R.push(0x9870e8); // 919e9e: push 0x9870e8
        R.push(0xae24d0); // 919ea3: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 919ea8: call 0x944c9f
        R.push((R.ebx >>> 0)); // 919ead: push ebx
        R.push(0xae24d0); // 919eae: push 0xae24d0
        R.push(0x9870e0); // 919eb3: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 919eb8: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 919ebd: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 919ec0: mov dword ptr [0xb67a34], ebx
        pc = 0x919f27; continue; // 919ec6: jmp 0x919f27
      case 0x919ec8:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 919ec8: lea edx, [esp + 0x14]
        R.push(0x1); // 919ecc: push 1
        R.push((R.edx >>> 0)); // 919ece: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 919ecf: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 919ed3: lea eax, [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 919ed7: add dx, 2
        R.push((R.eax >>> 0)); // 919edb: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 919edc: mov eax, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 919ee1: push edx
        R.push((R.eax >>> 0)); // 919ee2: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 919ee3: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 919ee8: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 919eea: test al, al
        if (R.cLE) { pc = 0x919f27; continue; } // 919eec: jle 0x919f27
        pc = 0x919eee; continue;
      case 0x919eee:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 919eee: movsx ecx, dl
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 919ef1: mov ecx, dword ptr [esp + ecx*4 + 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 919ef5: cmp ecx, edi
        if (R.zf) { pc = 0x919f27; continue; } // 919ef7: je 0x919f27
        pc = 0x919ef9; continue;
      case 0x919ef9:
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 919ef9: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 919efc: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 919eff: add ebp, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 919f01: mov ecx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.ecx + R.ebp * 2 + 0x71) | 0) >>> 0)) | 0; // 919f07: mov ecx, dword ptr [ecx + ebp*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 919f0b: test ecx, ecx
        if (R.zf) { pc = 0x919f21; continue; } // 919f0d: je 0x919f21
        pc = 0x919f0f; continue;
      case 0x919f0f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 919f0f: mov ecx, dword ptr [ecx]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 919f11: mov ebp, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 919f17: cmp ecx, ebp
        if (!R.zf) { pc = 0x919f21; continue; } // 919f19: jne 0x919f21
        pc = 0x919f1b; continue;
      case 0x919f1b:
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xf6) | 0) >>> 0), 1, 8)); // 919f1b: inc byte ptr [esi + 0xf6]
        pc = 0x919f21; continue;
      case 0x919f21:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 919f21: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 919f23: cmp dl, al
        if (R.cL) { pc = 0x919eee; continue; } // 919f25: jl 0x919eee
        pc = 0x919f27; continue;
      case 0x919f27:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 919f27: mov eax, dword ptr [0x9cf79c]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 919f2c: xor ebp, ebp
        R.push((R.ebp >>> 0)); // 919f2e: push ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 919f2f: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 919f32: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 919f35: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 919f38: sub edx, eax
        R.eax = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 919f3a: mov eax, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 919f3f: add edx, eax
        R.push((R.edx >>> 0)); // 919f41: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 919f42: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 919f47: add esp, 8
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 919f4a: cmp eax, ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 919f4c: mov dword ptr [esp + 0x18], eax
        if (R.zf) { pc = 0x919f82; continue; } // 919f50: je 0x919f82
        pc = 0x919f52; continue;
      case 0x919f52:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 919f52: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 919f55: cmp eax, ebp
        if (R.zf) { pc = 0x919f82; continue; } // 919f57: je 0x919f82
        pc = 0x919f59; continue;
      case 0x919f59:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 919f59: mov ecx, dword ptr [eax + 0x71]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 919f5c: cmp ecx, ebp
        if (R.zf) { pc = 0x919f82; continue; } // 919f5e: je 0x919f82
        pc = 0x919f60; continue;
      case 0x919f60:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 919f60: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 919f62: mov edx, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 919f68: cmp ecx, edx
        if (!R.zf) { pc = 0x919f82; continue; } // 919f6a: jne 0x919f82
        pc = 0x919f6c; continue;
      case 0x919f6c:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 919f6c: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 919f6e: mov ecx, dword ptr [esp + 0x10]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 919f72: cmp eax, ecx
        if (R.zf) { pc = 0x919f82; continue; } // 919f74: je 0x919f82
        pc = 0x919f76; continue;
      case 0x919f76:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 919f76: cmp eax, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x919f82; continue; } // 919f7a: je 0x919f82
        pc = 0x919f7c; continue;
      case 0x919f7c:
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xf6) | 0) >>> 0), 1, 8)); // 919f7c: inc byte ptr [esi + 0xf6]
        pc = 0x919f82; continue;
      case 0x919f82:
        R.edx = (((R.m.u8(((R.esi + 0xf6) | 0) >>> 0)) << 24 >> 24)) | 0; // 919f82: movsx edx, byte ptr [esi + 0xf6]
        R.eax = (0x32) | 0; // 919f89: mov eax, 0x32
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 919f8e: sub eax, edx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.eax >>> 0)); // 919f90: mov dword ptr [esi + 0xf2], eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 919f96: mov eax, dword ptr [esi + 0xee]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 919f9c: cmp eax, ebp
        if (R.zf) { pc = 0x919fa9; continue; } // 919f9e: je 0x919fa9
        pc = 0x919fa0; continue;
      case 0x919fa0:
        R.push((R.eax >>> 0)); // 919fa0: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 919fa1: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 919fa6: add esp, 4
        pc = 0x919fa9; continue;
      case 0x919fa9:
        R.push(0xc8); // 919fa9: push 0xc8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 919fae: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 919fb3: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 919fb6: cmp eax, ebp
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 919fb8: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x91a029; continue; } // 919fbe: jne 0x91a029
        pc = 0x919fc0; continue;
      case 0x919fc0:
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 919fc0: lea ecx, [esp + 0x11c]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 919fc7: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 919fcb: push ecx
        R.push((R.edx >>> 0)); // 919fcc: push edx
        R.push((R.ebp >>> 0)); // 919fcd: push ebp
        R.push((R.ebp >>> 0)); // 919fce: push ebp
        R.push(0xad4a6c); // 919fcf: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 919fd4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 919fd9: add esp, 0x14
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 919fdc: lea eax, [esp + 0x11c]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 919fe3: lea ecx, [esp + 0x1c]
        R.push(0x4f4); // 919fe7: push 0x4f4
        R.push((R.eax >>> 0)); // 919fec: push eax
        R.push((R.ecx >>> 0)); // 919fed: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 919fee: call 0x90d130
        R.push((R.eax >>> 0)); // 919ff3: push eax
        R.push(0x9870e8); // 919ff4: push 0x9870e8
        R.push(0xae24d0); // 919ff9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 919ffe: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91a003: push ebp
        R.push(0xae24d0); // 91a004: push 0xae24d0
        R.push(0x9870e0); // 91a009: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91a00e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91a013: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 91a016: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91a01c: xor eax, eax
        R.edi = (R.pop()) | 0; // 91a01e: pop edi
        R.esi = (R.pop()) | 0; // 91a01f: pop esi
        R.ebp = (R.pop()) | 0; // 91a020: pop ebp
        R.ebx = (R.pop()) | 0; // 91a021: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91a022: add esp, 0x20c
        return R.ret(0); // 91a028: ret 
      case 0x91a029:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 91a029: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 91a02e: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a034: test eax, eax
        if (R.cLE) { pc = 0x91a08c; continue; } // 91a036: jle 0x91a08c
        pc = 0x91a038; continue;
      case 0x91a038:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 91a038: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a03b: test eax, eax
        if (R.zf) { pc = 0x91a079; continue; } // 91a03d: je 0x91a079
        pc = 0x91a03f; continue;
      case 0x91a03f:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 91a03f: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 91a041: mov eax, dword ptr [0x9cfa10]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 91a046: cmp edx, eax
        if (!R.zf) { pc = 0x91a079; continue; } // 91a048: jne 0x91a079
        pc = 0x91a04a; continue;
      case 0x91a04a:
        R.sub((R.ebx >>> 0), 0x32, 32); // 91a04a: cmp ebx, 0x32
        if (!R.cL) { pc = 0x91a079; continue; } // 91a04d: jge 0x91a079
        pc = 0x91a04f; continue;
      case 0x91a04f:
        R.push((R.edi >>> 0)); // 91a04f: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 91a050: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 91a055: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 91a057: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a05b: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 91a05e: cmp ecx, edx
        if (R.zf) { pc = 0x91a079; continue; } // 91a060: je 0x91a079
        pc = 0x91a062; continue;
      case 0x91a062:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 91a062: cmp ecx, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x91a079; continue; } // 91a066: je 0x91a079
        pc = 0x91a068; continue;
      case 0x91a068:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 91a068: cmp eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x91a079; continue; } // 91a06c: je 0x91a079
        pc = 0x91a06e; continue;
      case 0x91a06e:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 91a06e: mov ecx, dword ptr [esi + 0xee]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 91a074: inc ebx
        R.m.w32(((R.ecx + R.ebx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 91a075: mov dword ptr [ecx + ebx*4 - 4], eax
        pc = 0x91a079; continue;
      case 0x91a079:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 91a079: mov eax, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 91a07e: inc ebp
        R.edx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91a07f: movsx edx, bp
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 91a082: add edi, 0x122
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 91a088: cmp edx, eax
        if (R.cL) { pc = 0x91a038; continue; } // 91a08a: jl 0x91a038
        pc = 0x91a08c; continue;
      case 0x91a08c:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xf2) | 0) >>> 0), 32); // 91a08c: cmp ebx, dword ptr [esi + 0xf2]
        if (!R.cL) { pc = 0x91a0a1; continue; } // 91a092: jge 0x91a0a1
        pc = 0x91a094; continue;
      case 0x91a094:
        R.edi = (R.pop()) | 0; // 91a094: pop edi
        R.esi = (R.pop()) | 0; // 91a095: pop esi
        R.ebp = (R.pop()) | 0; // 91a096: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 91a097: xor eax, eax
        R.ebx = (R.pop()) | 0; // 91a099: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91a09a: add esp, 0x20c
        return R.ret(0); // 91a0a0: ret 
      case 0x91a0a1:
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 91a0a1: mov eax, dword ptr [esi + 0xee]
        R.push(0x4b07d0); // 91a0a7: push 0x4b07d0
        R.push(0x4); // 91a0ac: push 4
        R.push((R.ebx >>> 0)); // 91a0ae: push ebx
        R.push((R.eax >>> 0)); // 91a0af: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 91a0b0: call 0x945333
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a0b5: mov al, byte ptr [esi + 0xf6]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 91a0bb: add esp, 0x10
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 91a0be: test al, al
        if (!R.zf) { pc = 0x91a0e7; continue; } // 91a0c0: jne 0x91a0e7
        pc = 0x91a0c2; continue;
      case 0x91a0c2:
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, 0x8); // 91a0c2: mov byte ptr [esi + 0xff], 8
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, 0x9); // 91a0c9: mov byte ptr [esi + 0x100], 9
        R.m.w8(((R.esi + 0x101) | 0) >>> 0, 0xa); // 91a0d0: mov byte ptr [esi + 0x101], 0xa
        R.edi = (R.pop()) | 0; // 91a0d7: pop edi
        R.esi = (R.pop()) | 0; // 91a0d8: pop esi
        R.ebp = (R.pop()) | 0; // 91a0d9: pop ebp
        R.eax = (0x1) | 0; // 91a0da: mov eax, 1
        R.ebx = (R.pop()) | 0; // 91a0df: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91a0e0: add esp, 0x20c
        return R.ret(0); // 91a0e6: ret 
      case 0x91a0e7:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91a0e7: cmp al, 1
        if (!R.zf) { pc = 0x91a110; continue; } // 91a0e9: jne 0x91a110
        pc = 0x91a0eb; continue;
      case 0x91a0eb:
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, 0x7); // 91a0eb: mov byte ptr [esi + 0xff], 7
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, 0x8); // 91a0f2: mov byte ptr [esi + 0x100], 8
        R.m.w8(((R.esi + 0x101) | 0) >>> 0, 0x9); // 91a0f9: mov byte ptr [esi + 0x101], 9
        R.edi = (R.pop()) | 0; // 91a100: pop edi
        R.esi = (R.pop()) | 0; // 91a101: pop esi
        R.ebp = (R.pop()) | 0; // 91a102: pop ebp
        R.eax = (0x1) | 0; // 91a103: mov eax, 1
        R.ebx = (R.pop()) | 0; // 91a108: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91a109: add esp, 0x20c
        return R.ret(0); // 91a10f: ret 
      case 0x91a110:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91a110: cmp al, 2
        if (R.zf) { pc = 0x91a0eb; continue; } // 91a112: je 0x91a0eb
        pc = 0x91a114; continue;
      case 0x91a114:
        R.m.w8(((R.esi + 0xff) | 0) >>> 0, 0x6); // 91a114: mov byte ptr [esi + 0xff], 6
        R.m.w8(((R.esi + 0x100) | 0) >>> 0, 0x7); // 91a11b: mov byte ptr [esi + 0x100], 7
        R.m.w8(((R.esi + 0x101) | 0) >>> 0, 0x8); // 91a122: mov byte ptr [esi + 0x101], 8
        R.edi = (R.pop()) | 0; // 91a129: pop edi
        R.esi = (R.pop()) | 0; // 91a12a: pop esi
        R.ebp = (R.pop()) | 0; // 91a12b: pop ebp
        R.eax = (0x1) | 0; // 91a12c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 91a131: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 91a132: add esp, 0x20c
        return R.ret(0); // 91a138: ret 
      default: throw new Error(`f_919e30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
