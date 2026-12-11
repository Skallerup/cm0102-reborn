// 0x4a4dc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a3250=2tcf, 4ae4f0=1, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a4dc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a4dc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a4dc0:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 4a4dc0: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 4a4dc6: push ebx
        R.push((R.ebp >>> 0)); // 4a4dc7: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 4a4dc8: mov ebp, ecx
        R.push((R.esi >>> 0)); // 4a4dca: push esi
        R.push((R.edi >>> 0)); // 4a4dcb: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4a4dcc: xor edi, edi
        R.sub(R.m.u32(((R.ebp + 0x19) | 0) >>> 0), (R.edi >>> 0), 32); // 4a4dce: cmp dword ptr [ebp + 0x19], edi
        if (!R.zf) { pc = 0x4a4deb; continue; } // 4a4dd1: jne 0x4a4deb
        pc = 0x4a4dd3; continue;
      case 0x4a4dd3:
        R.eax = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 4a4dd3: mov eax, dword ptr [esp + 0x228]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 4a4dda: mov dword ptr [eax], edi
        pc = 0x4a4ddc; continue;
      case 0x4a4ddc:
        R.edi = (R.pop()) | 0; // 4a4ddc: pop edi
        R.esi = (R.pop()) | 0; // 4a4ddd: pop esi
        R.ebp = (R.pop()) | 0; // 4a4dde: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4ddf: xor eax, eax
        R.ebx = (R.pop()) | 0; // 4a4de1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 4a4de2: add esp, 0x210
        return R.ret(4); // 4a4de8: ret 0x10
      case 0x4a4deb:
        R.sub(R.m.u32(((R.esp + 0x22c) | 0) >>> 0), (R.edi >>> 0), 32); // 4a4deb: cmp dword ptr [esp + 0x22c], edi
        if (!R.cL) { pc = 0x4a4dfe; continue; } // 4a4df2: jge 0x4a4dfe
        pc = 0x4a4df4; continue;
      case 0x4a4df4:
        R.ecx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 4a4df4: mov ecx, dword ptr [ebp + 0x21]
        R.m.w32(((R.esp + 0x22c) | 0) >>> 0, (R.ecx >>> 0)); // 4a4df7: mov dword ptr [esp + 0x22c], ecx
        pc = 0x4a4dfe; continue;
      case 0x4a4dfe:
        R.ebx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4a4dfe: mov ebx, dword ptr [esp + 0x224]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x25) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4e05: mov al, byte ptr [ebp + 0x25]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4a4e08: cmp al, bl
        if (R.zf) { pc = 0x4a4e58; continue; } // 4a4e0a: je 0x4a4e58
        pc = 0x4a4e0c; continue;
      case 0x4a4e0c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x11, 8); // 4a4e0c: cmp bl, 0x11
        if (!R.zf) { pc = 0x4a4e38; continue; } // 4a4e0f: jne 0x4a4e38
        pc = 0x4a4e11; continue;
      case 0x4a4e11:
        R.sub(R.m.u8(((R.ebp + 0x18) | 0) >>> 0), 0xff, 8); // 4a4e11: cmp byte ptr [ebp + 0x18], 0xff
        if (R.zf) { pc = 0x4a4e38; continue; } // 4a4e15: je 0x4a4e38
        pc = 0x4a4e17; continue;
      case 0x4a4e17:
        R.m.w8(((R.ebp + 0x18) | 0) >>> 0, 0xff); // 4a4e17: mov byte ptr [ebp + 0x18], 0xff
        R.m.w32(((0xadae10) | 0) >>> 0, (R.ebp >>> 0)); // 4a4e1b: mov dword ptr [0xadae10], ebp
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4a4e21: mov edx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4a4e24: mov eax, dword ptr [ebp + 0xc]
        R.push(0x4ad1a0); // 4a4e27: push 0x4ad1a0
        R.push(0x76); // 4a4e2c: push 0x76
        R.push((R.edx >>> 0)); // 4a4e2e: push edx
        R.push((R.eax >>> 0)); // 4a4e2f: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a4e30: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a4e35: add esp, 0x10
        pc = 0x4a4e38; continue;
      case 0x4a4e38:
        R.m.w8(((R.ebp + 0x25) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a4e38: mov byte ptr [ebp + 0x25], bl
        R.m.w32(((0xadae10) | 0) >>> 0, (R.ebp >>> 0)); // 4a4e3b: mov dword ptr [0xadae10], ebp
        R.ecx = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 4a4e41: mov ecx, dword ptr [ebp + 0x21]
        R.edx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 4a4e44: mov edx, dword ptr [ebp + 0x19]
        R.push(0x4ad250); // 4a4e47: push 0x4ad250
        R.push(0x2d); // 4a4e4c: push 0x2d
        R.push((R.ecx >>> 0)); // 4a4e4e: push ecx
        R.push((R.edx >>> 0)); // 4a4e4f: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a4e50: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a4e55: add esp, 0x10
        pc = 0x4a4e58; continue;
      case 0x4a4e58:
        R.eax = (R.m.u32(((R.ebp + 0x21) | 0) >>> 0)) | 0; // 4a4e58: mov eax, dword ptr [ebp + 0x21]
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 4a4e5b: mov esi, dword ptr [esp + 0x228]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4e62: cmp eax, edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4a4e64: mov dword ptr [esi], eax
        if (R.cLE) { pc = 0x4a4e98; continue; } // 4a4e66: jle 0x4a4e98
        pc = 0x4a4e68; continue;
      case 0x4a4e68:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4e68: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 4a4e6a: mov ecx, dword ptr [ebp + 0x19]
        R.push((R.ebx >>> 0)); // 4a4e6d: push ebx
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4a4e6e: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 4a4e71: lea eax, [eax + eax*8]
        R.edx = (((R.eax + R.ecx + -0x2d) | 0)) | 0; // 4a4e74: lea edx, [eax + ecx - 0x2d]
        R.ecx = ((R.ebp >>> 0)) | 0; // 4a4e78: mov ecx, ebp
        R.push((R.edx >>> 0)); // 4a4e7a: push edx
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 4a4e7b: call 0x4a3250
        R.fcom(R.st[0], 0.0); R.fpop(); // 4a4e80: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a4e86: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4a4e88: test ah, 0x40
        if (R.zf) { pc = 0x4a4e98; continue; } // 4a4e8b: je 0x4a4e98
        pc = 0x4a4e8d; continue;
      case 0x4a4e8d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4e8d: mov ecx, dword ptr [esi]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4a4e8f: dec ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4a4e90: mov eax, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 4a4e92: mov dword ptr [esi], ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4e94: cmp eax, edi
        if (!R.cLE) { pc = 0x4a4e68; continue; } // 4a4e96: jg 0x4a4e68
        pc = 0x4a4e98; continue;
      case 0x4a4e98:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4e98: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4e9a: cmp eax, edi
        if (R.zf) { pc = 0x4a4ddc; continue; } // 4a4e9c: je 0x4a4ddc
        pc = 0x4a4ea2; continue;
      case 0x4a4ea2:
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 4a4ea2: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 4a4ea5: lea eax, [eax + eax*8]
        R.push((R.eax >>> 0)); // 4a4ea8: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4a4ea9: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a4eae: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4eb1: cmp eax, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4a4eb3: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x4a4f26; continue; } // 4a4eb7: jne 0x4a4f26
        pc = 0x4a4eb9; continue;
      case 0x4a4eb9:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4a4eb9: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 4a4ebd: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 4a4ec4: push ecx
        R.push((R.edx >>> 0)); // 4a4ec5: push edx
        R.push((R.edi >>> 0)); // 4a4ec6: push edi
        R.push((R.edi >>> 0)); // 4a4ec7: push edi
        R.push(0x99ca94); // 4a4ec8: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a4ecd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a4ed2: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4a4ed5: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 4a4ed9: lea ecx, [esp + 0x120]
        R.push(0xdc6); // 4a4ee0: push 0xdc6
        R.push((R.eax >>> 0)); // 4a4ee5: push eax
        R.push((R.ecx >>> 0)); // 4a4ee6: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a4ee7: call 0x90d130
        R.push((R.eax >>> 0)); // 4a4eec: push eax
        R.push(0x9870e8); // 4a4eed: push 0x9870e8
        R.push(0xae24d0); // 4a4ef2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a4ef7: call 0x944c9f
        R.push((R.edi >>> 0)); // 4a4efc: push edi
        R.push(0xae24d0); // 4a4efd: push 0xae24d0
        R.push(0x9870e0); // 4a4f02: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a4f07: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a4f0c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4a4f0f: mov dword ptr [0xb67a34], edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 4a4f15: mov dword ptr [esi], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4f17: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a4f19: pop edi
        R.esi = (R.pop()) | 0; // 4a4f1a: pop esi
        R.ebp = (R.pop()) | 0; // 4a4f1b: pop ebp
        R.ebx = (R.pop()) | 0; // 4a4f1c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 4a4f1d: add esp, 0x210
        return R.ret(4); // 4a4f23: ret 0x10
      case 0x4a4f26:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4f26: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 4a4f28: mov dword ptr [esp + 0x10], edi
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4a4f2c: cmp ecx, edi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4a4f2e: mov dword ptr [esp + 0x18], edi
        if (R.cLE) { pc = 0x4a4ff1; continue; } // 4a4f32: jle 0x4a4ff1
        pc = 0x4a4f38; continue;
      case 0x4a4f38:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a4f38: xor ebx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a4f3a: mov dword ptr [esp + 0x14], eax
        pc = 0x4a4f3e; continue;
      case 0x4a4f3e:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a4f3e: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 4a4f42: mov eax, dword ptr [esp + 0x22c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4a4f49: cmp edx, eax
        if (!R.cL) { pc = 0x4a4ff1; continue; } // 4a4f4b: jge 0x4a4ff1
        pc = 0x4a4f51; continue;
      case 0x4a4f51:
        R.edi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 4a4f51: mov edi, dword ptr [esp + 0x230]
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 4a4f58: cmp di, -1
        if (R.zf) { pc = 0x4a4f89; continue; } // 4a4f5c: je 0x4a4f89
        pc = 0x4a4f5e; continue;
      case 0x4a4f5e:
        R.eax = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 4a4f5e: mov eax, dword ptr [ebp + 0x19]
        R.edx = (R.m.u32(((0xae23c4) | 0) >>> 0)) | 0; // 4a4f61: mov edx, dword ptr [0xae23c4]
        R.ecx = (R.m.u32(((R.ebx + R.eax) | 0) >>> 0)) | 0; // 4a4f67: mov ecx, dword ptr [ebx + eax]
        R.eax = (((R.ecx * 8) | 0)) | 0; // 4a4f6a: lea eax, [ecx*8]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a4f71: sub eax, ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 4a4f73: lea ecx, [eax + eax*4]
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 4a4f76: lea eax, [edx + ecx*2]
        R.push((R.eax >>> 0)); // 4a4f79: push eax
        R.call(0x4ae4f0, { n: 1, thisEcx: false, calleeClean: false }); // 4a4f7a: call 0x4ae4f0
        R.eax = (R.logic((R.eax >>> 0) & (R.edi >>> 0), 32)) | 0; // 4a4f7f: and eax, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a4f81: add esp, 4
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 4a4f84: test ax, ax
        if (R.zf) { pc = 0x4a4fdb; continue; } // 4a4f87: je 0x4a4fdb
        pc = 0x4a4f89; continue;
      case 0x4a4f89:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4a4f89: mov ecx, dword ptr [esp + 0x224]
        R.edx = ((R.ebx >>> 0)) | 0; // 4a4f90: mov edx, ebx
        R.push((R.ecx >>> 0)); // 4a4f92: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 4a4f93: mov ecx, dword ptr [ebp + 0x19]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 4a4f96: add edx, ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 4a4f98: mov ecx, ebp
        R.push((R.edx >>> 0)); // 4a4f9a: push edx
        R.call(0x4a3250, { n: 2, thisEcx: true, calleeClean: true, float: true }); // 4a4f9b: call 0x4a3250
        R.fcom(R.st[0], 0.0); R.fpop(); // 4a4fa0: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a4fa6: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4a4fa8: test ah, 0x40
        if (!R.zf) { pc = 0x4a4fdb; continue; } // 4a4fab: jne 0x4a4fdb
        pc = 0x4a4fad; continue;
      case 0x4a4fad:
        R.edx = (R.m.u32(((R.ebp + 0x19) | 0) >>> 0)) | 0; // 4a4fad: mov edx, dword ptr [ebp + 0x19]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a4fb0: mov edi, dword ptr [esp + 0x14]
        R.esi = ((R.ebx >>> 0)) | 0; // 4a4fb4: mov esi, ebx
        R.ecx = (0xb) | 0; // 4a4fb6: mov ecx, 0xb
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 4a4fbb: add esi, edx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a4fbd: mov eax, dword ptr [esp + 0x14]
        R.str('rep movsd'); // 4a4fc1: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a4fc3: mov ecx, dword ptr [esp + 0x10]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4a4fc7: inc ecx
        R.eax = (R.add((R.eax >>> 0), 0x2d, 32)) | 0; // 4a4fc8: add eax, 0x2d
        R.str('movsb'); // 4a4fcb: movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 4a4fcc: mov esi, dword ptr [esp + 0x228]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 4a4fd3: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a4fd7: mov dword ptr [esp + 0x14], eax
        pc = 0x4a4fdb; continue;
      case 0x4a4fdb:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a4fdb: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4fdf: mov ecx, dword ptr [esi]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a4fe1: inc eax
        R.ebx = (R.add((R.ebx >>> 0), 0x2d, 32)) | 0; // 4a4fe2: add ebx, 0x2d
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a4fe5: cmp eax, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 4a4fe7: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x4a4f3e; continue; } // 4a4feb: jl 0x4a4f3e
        pc = 0x4a4ff1; continue;
      case 0x4a4ff1:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a4ff1: mov eax, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 4a4ff5: pop edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4a4ff6: mov dword ptr [esi], eax
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a4ff8: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.pop()) | 0; // 4a4ffc: pop esi
        R.ebp = (R.pop()) | 0; // 4a4ffd: pop ebp
        R.ebx = (R.pop()) | 0; // 4a4ffe: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 4a4fff: add esp, 0x210
        return R.ret(4); // 4a5005: ret 0x10
      default: throw new Error(`f_4a4dc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
