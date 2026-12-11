// 0x8c6e60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 54c770=2tc, 7c3e40=2tc, 8c7070=5tc, 8c7560=3tc, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c6e60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c6e60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8c6e60:
        R.push(0xffffffff); // 8c6e60: push -1
        R.push(0x963d68); // 8c6e62: push 0x963d68
        R.eax = (0) | 0; // 8c6e67: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8c6e6d: push eax
        /* fs */ // 8c6e6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x3c, 32)) | 0; // 8c6e75: sub esp, 0x3c
        R.push((R.ebx >>> 0)); // 8c6e78: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c6e79: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8c6e7b: push esi
        R.push((R.edi >>> 0)); // 8c6e7c: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8c6e7d: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c6e81: mov dword ptr [esp + 0x10], ebx
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8c6e85: call 0x54a110
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c6e8a: mov eax, dword ptr [0xae2364]
        R.esi = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c6e8f: mov esi, dword ptr [0xae23bc]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c6e95: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 8c6e97: cmp eax, edi
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edi >>> 0)); // 8c6e99: mov dword ptr [esp + 0x50], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 8c6e9d: mov dword ptr [esp + 0x14], edi
        if (R.cLE) { pc = 0x8c7037; continue; } // 8c6ea1: jle 0x8c7037
        pc = 0x8c6ea7; continue;
      case 0x8c6ea7:
        R.push((R.ebp >>> 0)); // 8c6ea7: push ebp
        pc = 0x8c6ea8; continue;
      case 0x8c6ea8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x22) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8c6ea8: mov al, byte ptr [esi + 0x22]
        R.sub(((R.eax >>> 0) & 0xff), 0xd, 8); // 8c6eab: cmp al, 0xd
        if (R.cBE) { pc = 0x8c6ebe; continue; } // 8c6ead: jbe 0x8c6ebe
        pc = 0x8c6eaf; continue;
      case 0x8c6eaf:
        R.eax = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8c6eaf: mov eax, dword ptr [ebx + 0x86e]
        R.m.w16(((R.eax + R.edi * 8 + 0x3) | 0) >>> 0, 0x3fff); // 8c6eb5: mov word ptr [eax + edi*8 + 3], 0x3fff
        pc = 0x8c6ecf; continue; // 8c6ebc: jmp 0x8c6ecf
      case 0x8c6ebe:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8c6ebe: cmp al, 5
        if (R.cBE) { pc = 0x8c6ecf; continue; } // 8c6ec0: jbe 0x8c6ecf
        pc = 0x8c6ec2; continue;
      case 0x8c6ec2:
        R.ecx = (R.m.u32(((R.ebx + 0x86e) | 0) >>> 0)) | 0; // 8c6ec2: mov ecx, dword ptr [ebx + 0x86e]
        R.m.w16(((R.ecx + R.edi * 8 + 0x3) | 0) >>> 0, 0x1fff); // 8c6ec8: mov word ptr [ecx + edi*8 + 3], 0x1fff
        pc = 0x8c6ecf; continue;
      case 0x8c6ecf:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c6ecf: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6ed2: test eax, eax
        if (R.zf) { pc = 0x8c7021; continue; } // 8c6ed4: je 0x8c7021
        pc = 0x8c6eda; continue;
      case 0x8c6eda:
        R.sub(R.m.u8(((R.esi + 0x3d) | 0) >>> 0), 0xb, 8); // 8c6eda: cmp byte ptr [esi + 0x3d], 0xb
        if (!R.zf) { pc = 0x8c7021; continue; } // 8c6ede: jne 0x8c7021
        pc = 0x8c6ee4; continue;
      case 0x8c6ee4:
        R.push(0x0); // 8c6ee4: push 0
        R.push((R.eax >>> 0)); // 8c6ee6: push eax
        R.push((R.esi >>> 0)); // 8c6ee7: push esi
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c6ee8: mov ecx, ebx
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c6eea: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6eef: test eax, eax
        if (R.zf) { pc = 0x8c7021; continue; } // 8c6ef1: je 0x8c7021
        pc = 0x8c6ef7; continue;
      case 0x8c6ef7:
        R.ebx = ((R.ebx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6ef7: mov bx, word ptr [esi + 0x40]
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 8c6efb: mov ecx, dword ptr [0xb74350]
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 8c6f01: lea edx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c6f05: mov dword ptr [esp + 0x10], ebx
        R.push((R.edx >>> 0)); // 8c6f09: push edx
        R.push((R.esi >>> 0)); // 8c6f0a: push esi
        R.call(0x7c3e40, { n: 2, thisEcx: true, calleeClean: true }); // 8c6f0b: call 0x7c3e40
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8c6f10: mov ebp, dword ptr [esp + 0x1c]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 8c6f14: xor edi, edi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 8c6f16: test ebp, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 8c6f18: mov dword ptr [esp + 0x20], eax
        if (R.cLE) { pc = 0x8c6f71; continue; } // 8c6f1c: jle 0x8c6f71
        pc = 0x8c6f1e; continue;
      case 0x8c6f1e:
        R.edx = (((R.eax + 0x2) | 0)) | 0; // 8c6f1e: lea edx, [eax + 2]
        pc = 0x8c6f21; continue;
      case 0x8c6f21:
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 8c6f21: mov ecx, dword ptr [edx]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8c6f23: test ecx, ecx
        if (R.cL) { pc = 0x8c6f5e; continue; } // 8c6f25: jl 0x8c6f5e
        pc = 0x8c6f27; continue;
      case 0x8c6f27:
        R.sub((R.ecx >>> 0), R.m.u32(((0xae235c) | 0) >>> 0), 32); // 8c6f27: cmp ecx, dword ptr [0xae235c]
        if (!R.cL) { pc = 0x8c6f5e; continue; } // 8c6f2d: jge 0x8c6f5e
        pc = 0x8c6f2f; continue;
      case 0x8c6f2f:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c6f2f: mov ebx, dword ptr [0xae23b4]
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8c6f35: lea eax, [ecx + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 8c6f38: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c6f3b: add eax, ecx
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8c6f3d: add ebx, ecx
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c6f3f: mov ecx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.ebx + R.eax * 4 + 0x53) | 0) >>> 0)) | 0; // 8c6f42: mov eax, dword ptr [ebx + eax*4 + 0x53]
        R.sub((R.eax >>> 0), R.m.u32(((R.ecx + 0x53) | 0) >>> 0), 32); // 8c6f46: cmp eax, dword ptr [ecx + 0x53]
        if (!R.zf) { pc = 0x8c6f6d; continue; } // 8c6f49: jne 0x8c6f6d
        pc = 0x8c6f4b; continue;
      case 0x8c6f4b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + -0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6f4b: mov cx, word ptr [edx - 2]
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c6f4f: mov ebx, dword ptr [esp + 0x10]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 8c6f53: cmp cx, bx
        if (!R.cf) { pc = 0x8c6f5e; continue; } // 8c6f56: jae 0x8c6f5e
        pc = 0x8c6f58; continue;
      case 0x8c6f58:
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c6f58: mov ebx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 8c6f5a: mov dword ptr [esp + 0x10], ebx
        pc = 0x8c6f5e; continue;
      case 0x8c6f5e:
        R.edi = (R.add((R.edi >>> 0), 0x6, 32)) | 0; // 8c6f5e: add edi, 6
        R.edx = (R.add((R.edx >>> 0), 0x102, 32)) | 0; // 8c6f61: add edx, 0x102
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 8c6f67: cmp edi, ebp
        if (R.cL) { pc = 0x8c6f21; continue; } // 8c6f69: jl 0x8c6f21
        pc = 0x8c6f6b; continue;
      case 0x8c6f6b:
        pc = 0x8c6f71; continue; // 8c6f6b: jmp 0x8c6f71
      case 0x8c6f6d:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8c6f6d: mov ebx, dword ptr [esp + 0x10]
        pc = 0x8c6f71; continue;
      case 0x8c6f71:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8c6f71: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6f75: test eax, eax
        if (R.zf) { pc = 0x8c6f82; continue; } // 8c6f77: je 0x8c6f82
        pc = 0x8c6f79; continue;
      case 0x8c6f79:
        R.push((R.eax >>> 0)); // 8c6f79: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8c6f7a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8c6f7f: add esp, 4
        pc = 0x8c6f82; continue;
      case 0x8c6f82:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8c6f82: xor ecx, ecx
        R.edx = ((R.ebx >>> 0)) | 0; // 8c6f84: mov edx, ebx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6f86: mov cx, word ptr [0xae2c92]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 8c6f8d: and edx, 0xffff
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 8c6f93: sub ecx, edx
        R.sub((R.ecx >>> 0), 0x5, 32); // 8c6f95: cmp ecx, 5
        if (R.cL) { pc = 0x8c6fa5; continue; } // 8c6f98: jl 0x8c6fa5
        pc = 0x8c6f9a; continue;
      case 0x8c6f9a:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c6f9a: mov eax, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 8c6f9d: mov ecx, dword ptr [eax + 0x53]
        R.m.w32(((R.esi + 0x1e) | 0) >>> 0, (R.ecx >>> 0)); // 8c6fa0: mov dword ptr [esi + 0x1e], ecx
        pc = 0x8c7019; continue; // 8c6fa3: jmp 0x8c7019
      case 0x8c6fa5:
        R.edx = (((R.esi + 0x3e) | 0)) | 0; // 8c6fa5: lea edx, [esi + 0x3e]
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 8c6fa8: lea eax, [esp + 0x34]
        R.push((R.edx >>> 0)); // 8c6fac: push edx
        R.push((R.eax >>> 0)); // 8c6fad: push eax
        pc = 0x8c6fae; continue;
      case 0x8c6fae:
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8c6fae: lea ecx, [esp + 0x2c]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 8c6fb2: call 0x417c10
        R.eax = (R.m.u32(((0xdd6ec8) | 0) >>> 0)) | 0; // 8c6fb7: mov eax, dword ptr [0xdd6ec8]
        R.ecx = (R.m.u32(((0xdd6ecc) | 0) >>> 0)) | 0; // 8c6fbc: mov ecx, dword ptr [0xdd6ecc]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6fc2: mov dx, word ptr [esp + 0x26]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 8c6fc7: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 8c6fcb: mov dword ptr [esp + 0x30], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8c6fcf: mov cx, word ptr [esp + 0x2e]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8c6fd4: cmp cx, dx
        if (!R.cBE) { pc = 0x8c6feb; continue; } // 8c6fd7: ja 0x8c6feb
        pc = 0x8c6fd9; continue;
      case 0x8c6fd9:
        if (R.cf) { pc = 0x8c7003; continue; } // 8c6fd9: jb 0x8c7003
        pc = 0x8c6fdb; continue;
      case 0x8c6fdb:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 8c6fdb: xor edx, edx
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x24) | 0) >>> 0), 16); // 8c6fdd: cmp ax, word ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 8c6fe2: setg dl
        R.eax = ((R.edx >>> 0)) | 0; // 8c6fe5: mov eax, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c6fe7: test eax, eax
        if (R.zf) { pc = 0x8c7003; continue; } // 8c6fe9: je 0x8c7003
        pc = 0x8c6feb; continue;
      case 0x8c6feb:
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 8c6feb: lea eax, [esp + 0x3c]
        R.push(0x34); // 8c6fef: push 0x34
        R.push((R.eax >>> 0)); // 8c6ff1: push eax
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 8c6ff2: lea ecx, [esp + 0x2c]
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 8c6ff6: call 0x54c770
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 8c6ffb: lea ecx, [esp + 0x44]
        R.push((R.eax >>> 0)); // 8c6fff: push eax
        R.push((R.ecx >>> 0)); // 8c7000: push ecx
        pc = 0x8c6fae; continue; // 8c7001: jmp 0x8c6fae
      case 0x8c7003:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 8c7003: mov edx, dword ptr [esi + 0x39]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c7006: mov ecx, dword ptr [esp + 0x14]
        R.push(0x0); // 8c700a: push 0
        R.push(0x1); // 8c700c: push 1
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8c700e: mov eax, dword ptr [edx + 0x53]
        R.push((R.ebx >>> 0)); // 8c7011: push ebx
        R.push((R.eax >>> 0)); // 8c7012: push eax
        R.push((R.esi >>> 0)); // 8c7013: push esi
        R.call(0x8c7070, { n: 5, thisEcx: true, calleeClean: true }); // 8c7014: call 0x8c7070
        pc = 0x8c7019; continue;
      case 0x8c7019:
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8c7019: mov ebx, dword ptr [esp + 0x14]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8c701d: mov edi, dword ptr [esp + 0x18]
        pc = 0x8c7021; continue;
      case 0x8c7021:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 8c7021: mov eax, dword ptr [0xae2364]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 8c7026: inc edi
        R.esi = (R.add((R.esi >>> 0), 0x6e, 32)) | 0; // 8c7027: add esi, 0x6e
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 8c702a: cmp edi, eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 8c702c: mov dword ptr [esp + 0x18], edi
        if (R.cL) { pc = 0x8c6ea8; continue; } // 8c7030: jl 0x8c6ea8
        pc = 0x8c7036; continue;
      case 0x8c7036:
        R.ebp = (R.pop()) | 0; // 8c7036: pop ebp
        pc = 0x8c7037; continue;
      case 0x8c7037:
        R.ecx = (R.m.u32(((R.ebx + 0x93e) | 0) >>> 0)) | 0; // 8c7037: mov ecx, dword ptr [ebx + 0x93e]
        R.edx = (R.m.u32(((R.ebx + 0x93a) | 0) >>> 0)) | 0; // 8c703d: mov edx, dword ptr [ebx + 0x93a]
        R.push(0x8e55c0); // 8c7043: push 0x8e55c0
        R.push(0xe); // 8c7048: push 0xe
        R.push((R.ecx >>> 0)); // 8c704a: push ecx
        R.push((R.edx >>> 0)); // 8c704b: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 8c704c: call 0x945333
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 8c7051: mov ecx, dword ptr [esp + 0x58]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8c7055: add esp, 0x10
        /* fs */ // 8c7058: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 8c705f: pop edi
        R.esi = (R.pop()) | 0; // 8c7060: pop esi
        R.ebx = (R.pop()) | 0; // 8c7061: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 8c7062: add esp, 0x48
        return R.ret(0); // 8c7065: ret 
      default: throw new Error(`f_8c6e60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
