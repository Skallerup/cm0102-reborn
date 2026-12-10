// 0x8d8e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cc9e0=2tc, 68d1b0=0t, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 846920=6tcf, 8d1130=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d8e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d8e90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8d8e90:
        R.push(0xffffffff); // 8d8e90: push -1
        R.push(0x96444b); // 8d8e92: push 0x96444b
        R.eax = (0) | 0; // 8d8e97: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8d8e9d: push eax
        /* fs */ // 8d8e9e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x17c, 32)) | 0; // 8d8ea5: sub esp, 0x17c
        R.push((R.ebx >>> 0)); // 8d8eab: push ebx
        R.push((R.ebp >>> 0)); // 8d8eac: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x1a4) | 0) >>> 0)) | 0; // 8d8ead: mov ebp, dword ptr [esp + 0x1a4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8d8eb4: mov dword ptr [esp + 0xc], ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d8eb8: xor bl, bl
        R.push((R.esi >>> 0)); // 8d8eba: push esi
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8d8ebb: mov eax, dword ptr [ebp + 0xc]
        R.push((R.edi >>> 0)); // 8d8ebe: push edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x2f); // 8d8ebf: mov dword ptr [esp + 0x24], 0x2f
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d8ec7: mov byte ptr [esp + 0x13], bl
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d8ecb: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8d8ece: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8d8ed1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8d8ed4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8d8ed9: lea ecx, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1a8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d8edc: mov al, byte ptr [esp + 0x1a8]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 8d8ee3: cmp al, 2
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 8d8ee5: mov dword ptr [esp + 0x1c], ecx
        if (!R.zf) { pc = 0x8d9053; continue; } // 8d8ee9: jne 0x8d9053
        pc = 0x8d8eef; continue;
      case 0x8d8eef:
        R.esi = (R.m.u32(((R.esp + 0x1b4) | 0) >>> 0)) | 0; // 8d8eef: mov esi, dword ptr [esp + 0x1b4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8d8ef6: test esi, esi
        if (R.zf) { pc = 0x8d8fb2; continue; } // 8d8ef8: je 0x8d8fb2
        pc = 0x8d8efe; continue;
      case 0x8d8efe:
        R.sub(R.m.u16(((R.esi) | 0) >>> 0), 0x0, 16); // 8d8efe: cmp word ptr [esi], 0
        if (R.zf) { pc = 0x8d8fb2; continue; } // 8d8f02: je 0x8d8fb2
        pc = 0x8d8f08; continue;
      case 0x8d8f08:
        R.edx = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 8d8f08: mov edx, dword ptr [esi + 2]
        R.ecx = ((R.esi >>> 0)) | 0; // 8d8f0b: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8d8f0d: mov dword ptr [esi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d8f10: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d8f15: test eax, eax
        if (R.zf) { pc = 0x8d8fb2; continue; } // 8d8f17: je 0x8d8fb2
        pc = 0x8d8f1d; continue;
      case 0x8d8f1d:
        pc = 0x8d8f23; continue; // 8d8f1d: jmp 0x8d8f23
      case 0x8d8f1f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d8f1f: mov bl, byte ptr [esp + 0x13]
        pc = 0x8d8f23; continue;
      case 0x8d8f23:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 8d8f23: cmp bl, 3
        if (!R.cL) { pc = 0x8d8f4c; continue; } // 8d8f26: jge 0x8d8f4c
        pc = 0x8d8f28; continue;
      case 0x8d8f28:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d8f28: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d8f2a: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d8f30: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d8f32: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d8f35: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d8f38: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8d8f3a: lea eax, [edx + ecx*4]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d8f3d: movsx ecx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d8f40: inc bl
        R.m.w32(((R.esp + R.ecx * 4 + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8d8f42: mov dword ptr [esp + ecx*4 + 0x28], eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8d8f46: mov byte ptr [esp + 0x13], bl
        pc = 0x8d8fa3; continue; // 8d8f4a: jmp 0x8d8fa3
      case 0x8d8f4c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 8d8f4c: or bl, 0xff
        R.edx = (0x2711) | 0; // 8d8f4f: mov edx, 0x2711
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d8f54: xor cl, cl
        R.edi = (((R.esp + 0x28) | 0)) | 0; // 8d8f56: lea edi, [esp + 0x28]
        pc = 0x8d8f5a; continue;
      case 0x8d8f5a:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d8f5a: mov esi, dword ptr [edi]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8d8f5c: mov si, word ptr [esi + 0x80]
        R.sub(((R.esi >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 8d8f63: cmp si, dx
        if (!R.cL) { pc = 0x8d8f6c; continue; } // 8d8f66: jge 0x8d8f6c
        pc = 0x8d8f68; continue;
      case 0x8d8f68:
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d8f68: mov bl, cl
        R.edx = ((R.esi >>> 0)) | 0; // 8d8f6a: mov edx, esi
        pc = 0x8d8f6c; continue;
      case 0x8d8f6c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d8f6c: inc cl
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8d8f6e: add edi, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 8d8f71: cmp cl, 3
        if (R.cL) { pc = 0x8d8f5a; continue; } // 8d8f74: jl 0x8d8f5a
        pc = 0x8d8f76; continue;
      case 0x8d8f76:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d8f76: mov eax, dword ptr [eax]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8d8f78: mov esi, dword ptr [0xae23b4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 8d8f7e: add esi, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8d8f80: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8d8f83: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8d8f86: add ecx, eax
        R.sub(R.m.u16(((R.esi + R.ecx * 4 + 0x80) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16); // 8d8f88: cmp word ptr [esi + ecx*4 + 0x80], dx
        R.eax = (((R.esi + R.ecx * 4) | 0)) | 0; // 8d8f90: lea eax, [esi + ecx*4]
        if (R.cLE) { pc = 0x8d8f9c; continue; } // 8d8f93: jle 0x8d8f9c
        pc = 0x8d8f95; continue;
      case 0x8d8f95:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d8f95: movsx edx, bl
        R.m.w32(((R.esp + R.edx * 4 + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 8d8f98: mov dword ptr [esp + edx*4 + 0x28], eax
        pc = 0x8d8f9c; continue;
      case 0x8d8f9c:
        R.esi = (R.m.u32(((R.esp + 0x1b4) | 0) >>> 0)) | 0; // 8d8f9c: mov esi, dword ptr [esp + 0x1b4]
        pc = 0x8d8fa3; continue;
      case 0x8d8fa3:
        R.ecx = ((R.esi >>> 0)) | 0; // 8d8fa3: mov ecx, esi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8d8fa5: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d8faa: test eax, eax
        if (!R.zf) { pc = 0x8d8f1f; continue; } // 8d8fac: jne 0x8d8f1f
        pc = 0x8d8fb2; continue;
      case 0x8d8fb2:
        R.ebx = (R.m.u32(((R.esp + 0x1a0) | 0) >>> 0)) | 0; // 8d8fb2: mov ebx, dword ptr [esp + 0x1a0]
        pc = 0x8d8fb9; continue;
      case 0x8d8fb9:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8d8fb9: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d8fbd: mov ecx, dword ptr [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 8d8fc1: lea edx, [esp + 0x114]
        R.push(0x1e); // 8d8fc8: push 0x1e
        R.push((R.edx >>> 0)); // 8d8fca: push edx
        R.push((R.eax >>> 0)); // 8d8fcb: push eax
        R.push((R.ebp >>> 0)); // 8d8fcc: push ebp
        R.call(0x8d1130, { n: 4, thisEcx: true, calleeClean: true }); // 8d8fcd: call 0x8d1130
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d8fd2: test al, al
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8d8fd4: mov byte ptr [esp + 0x1b], al
        if (R.zf) { pc = 0x8d945d; continue; } // 8d8fd8: je 0x8d945d
        pc = 0x8d8fde; continue;
      case 0x8d8fde:
        R.push(0x0); // 8d8fde: push 0
        R.push(0xfa4); // 8d8fe0: push 0xfa4
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d8fe5: lea ecx, [esp + 0x3c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 8d8fe9: call 0x77bbe0
        R.esi = (R.m.u32(((R.esp + 0x19c) | 0) >>> 0)) | 0; // 8d8fee: mov esi, dword ptr [esp + 0x19c]
        R.m.w32(((R.esp + 0x194) | 0) >>> 0, 0x0); // 8d8ff5: mov dword ptr [esp + 0x194], 0
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d9000: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8d9002: push ecx
        R.push(0x0); // 8d9003: push 0
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9005: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9009: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8d900e: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d9011: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d9015: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d9018: push eax
        R.push(0x1); // 8d9019: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d901b: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8d9020: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 8d9023: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d9026: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 8d902a: push edx
        R.push(0x2); // 8d902b: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d902d: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8d9032: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d9035: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d9038: push ecx
        R.push(0x3); // 8d9039: push 3
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d903b: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d903f: call 0x785790
        R.edi = (R.m.u32(((R.esp + 0x1a4) | 0) >>> 0)) | 0; // 8d9044: mov edi, dword ptr [esp + 0x1a4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d904b: test edi, edi
        if (R.zf) { pc = 0x8d9092; continue; } // 8d904d: je 0x8d9092
        pc = 0x8d904f; continue;
      case 0x8d904f:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8d904f: mov eax, dword ptr [edi]
        pc = 0x8d9095; continue; // 8d9051: jmp 0x8d9095
      case 0x8d9053:
        R.ecx = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 8d9053: mov ecx, dword ptr [esp + 0x1b0]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8d905a: test ecx, ecx
        if (R.zf) { pc = 0x8d906b; continue; } // 8d905c: je 0x8d906b
        pc = 0x8d905e; continue;
      case 0x8d905e:
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x2d); // 8d905e: mov dword ptr [esp + 0x24], 0x2d
        pc = 0x8d8fb2; continue; // 8d9066: jmp 0x8d8fb2
      case 0x8d906b:
        R.ebx = (R.m.u32(((R.esp + 0x1a0) | 0) >>> 0)) | 0; // 8d906b: mov ebx, dword ptr [esp + 0x1a0]
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8d9072: cmp al, 3
        if (!R.zf) { pc = 0x8d8fb9; continue; } // 8d9074: jne 0x8d8fb9
        pc = 0x8d907a; continue;
      case 0x8d907a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d907a: mov eax, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8d907c: mov edx, dword ptr [ebp + 8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 8d907f: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 8d9081: cmp eax, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8d9083: setne cl
        R.ecx = (R.add((R.ecx >>> 0), 0x2d, 32)) | 0; // 8d9086: add ecx, 0x2d
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 8d9089: mov dword ptr [esp + 0x24], ecx
        pc = 0x8d8fb9; continue; // 8d908d: jmp 0x8d8fb9
      case 0x8d9092:
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 8d9092: or eax, 0xffffffff
        pc = 0x8d9095; continue;
      case 0x8d9095:
        R.push((R.eax >>> 0)); // 8d9095: push eax
        R.push(0x4); // 8d9096: push 4
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9098: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d909c: call 0x785790
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d90a1: mov edx, dword ptr [ebx]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d90a3: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 8d90a7: push edx
        R.push(0x5); // 8d90a8: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d90aa: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x1a8) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d90af: movsx eax, byte ptr [esp + 0x1a8]
        R.push((R.eax >>> 0)); // 8d90b7: push eax
        R.push(0x6); // 8d90b8: push 6
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d90ba: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d90be: call 0x785790
        R.ecx = (R.m.u32(((R.ebp + 0x20) | 0) >>> 0)) | 0; // 8d90c3: mov ecx, dword ptr [ebp + 0x20]
        R.push((R.ecx >>> 0)); // 8d90c6: push ecx
        R.push(0x7); // 8d90c7: push 7
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d90c9: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d90cd: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 8d90d2: mov edx, dword ptr [ebp + 0x24]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d90d5: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 8d90d9: push edx
        R.push(0x8); // 8d90da: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d90dc: call 0x785790
        R.eax = (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 8d90e1: movsx eax, byte ptr [ebp + 0x1f]
        R.push((R.eax >>> 0)); // 8d90e5: push eax
        R.push(0x9); // 8d90e6: push 9
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d90e8: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d90ec: call 0x785790
        R.ecx = (R.m.u32(((R.esp + 0x1b8) | 0) >>> 0)) | 0; // 8d90f1: mov ecx, dword ptr [esp + 0x1b8]
        R.push((R.ecx >>> 0)); // 8d90f8: push ecx
        R.push(0xa); // 8d90f9: push 0xa
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d90fb: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d90ff: call 0x785790
        R.edx = (R.m.u32(((R.ebp + 0x1b) | 0) >>> 0)) | 0; // 8d9104: mov edx, dword ptr [ebp + 0x1b]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d9107: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 8d910b: push edx
        R.push(0xb); // 8d910c: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d910e: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d9113: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d9117: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 8d9119: push ecx
        R.push(0xc); // 8d911a: push 0xc
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d911c: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9120: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d9125: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8d9129: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d912c: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d912f: push ecx
        R.push(0xd); // 8d9130: push 0xd
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9132: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9136: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d913b: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 8d913f: mov eax, dword ptr [edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d9142: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d9145: push ecx
        R.push(0xe); // 8d9146: push 0xe
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9148: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d914c: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8d9151: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 8d9155: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d9158: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d915b: push ecx
        R.push(0xf); // 8d915c: push 0xf
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d915e: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9162: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 8d9167: mov eax, dword ptr [esp + 0x1b0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d916e: test eax, eax
        if (R.zf) { pc = 0x8d9197; continue; } // 8d9170: je 0x8d9197
        pc = 0x8d9172; continue;
      case 0x8d9172:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8d9172: mov edx, dword ptr [eax + 4]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d9175: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 8d9179: push edx
        R.push(0x10); // 8d917a: push 0x10
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d917c: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 8d9181: mov eax, dword ptr [esp + 0x1b0]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d9188: mov cl, byte ptr [eax + 0x35]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.shl(((R.ecx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 8d918b: shl cl, 2
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d918e: movsx edx, cl
        R.edx = (R.sar((R.edx >>> 0), 0x2, 32)) | 0; // 8d9191: sar edx, 2
        R.push((R.edx >>> 0)); // 8d9194: push edx
        pc = 0x8d91a6; continue; // 8d9195: jmp 0x8d91a6
      case 0x8d9197:
        R.push(0xffffffff); // 8d9197: push -1
        R.push(0x10); // 8d9199: push 0x10
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d919b: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d919f: call 0x785790
        R.push(0x0); // 8d91a4: push 0
        pc = 0x8d91a6; continue;
      case 0x8d91a6:
        R.push(0x11); // 8d91a6: push 0x11
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d91a8: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d91ac: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8d91b1: test edi, edi
        if (R.zf) { pc = 0x8d920c; continue; } // 8d91b3: je 0x8d920c
        pc = 0x8d91b5; continue;
      case 0x8d91b5:
        R.eax = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8d91b5: mov eax, dword ptr [edi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d91bb: test eax, eax
        if (R.zf) { pc = 0x8d920c; continue; } // 8d91bd: je 0x8d920c
        pc = 0x8d91bf; continue;
      case 0x8d91bf:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d91bf: mov eax, dword ptr [eax]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d91c1: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 8d91c5: push eax
        R.push(0x12); // 8d91c6: push 0x12
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d91c8: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8d91cd: mov ecx, dword ptr [edi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 8d91d3: mov edx, dword ptr [ecx + 4]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d91d6: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d91da: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d91dd: push eax
        R.push(0x13); // 8d91de: push 0x13
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d91e0: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8d91e5: mov ecx, dword ptr [edi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0x8) | 0) >>> 0)) | 0; // 8d91eb: mov edx, dword ptr [ecx + 8]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d91ee: lea ecx, [esp + 0x34]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d91f2: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d91f5: push eax
        R.push(0x14); // 8d91f6: push 0x14
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d91f8: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xcf) | 0) >>> 0)) | 0; // 8d91fd: mov ecx, dword ptr [edi + 0xcf]
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 8d9203: mov edx, dword ptr [ecx + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 8d9206: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 8d9209: push eax
        pc = 0x8d9235; continue; // 8d920a: jmp 0x8d9235
      case 0x8d920c:
        R.push(0xffffffff); // 8d920c: push -1
        R.push(0x12); // 8d920e: push 0x12
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9210: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9214: call 0x785790
        R.push(0xffffffff); // 8d9219: push -1
        R.push(0x13); // 8d921b: push 0x13
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d921d: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9221: call 0x785790
        R.push(0xffffffff); // 8d9226: push -1
        R.push(0x14); // 8d9228: push 0x14
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d922a: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d922e: call 0x785790
        R.push(0xffffffff); // 8d9233: push -1
        pc = 0x8d9235; continue;
      case 0x8d9235:
        R.push(0x15); // 8d9235: push 0x15
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9237: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d923b: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 8d9240: mov eax, dword ptr [ebx + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d9246: test eax, eax
        if (R.zf) { pc = 0x8d9297; continue; } // 8d9248: je 0x8d9297
        pc = 0x8d924a; continue;
      case 0x8d924a:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d924a: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 8d924c: push ecx
        R.push(0x16); // 8d924d: push 0x16
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d924f: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9253: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 8d9258: mov edx, dword ptr [ebx + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 8d925e: mov eax, dword ptr [edx + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d9261: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d9264: push ecx
        R.push(0x17); // 8d9265: push 0x17
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9267: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d926b: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 8d9270: mov edx, dword ptr [ebx + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 8d9276: mov eax, dword ptr [edx + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d9279: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d927c: push ecx
        R.push(0x18); // 8d927d: push 0x18
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d927f: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9283: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 8d9288: mov edx, dword ptr [ebx + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0xc) | 0) >>> 0)) | 0; // 8d928e: mov eax, dword ptr [edx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 8d9291: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 8d9294: push ecx
        pc = 0x8d92c0; continue; // 8d9295: jmp 0x8d92c0
      case 0x8d9297:
        R.push(0xffffffff); // 8d9297: push -1
        R.push(0x16); // 8d9299: push 0x16
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d929b: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d929f: call 0x785790
        R.push(0xffffffff); // 8d92a4: push -1
        R.push(0x17); // 8d92a6: push 0x17
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d92a8: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d92ac: call 0x785790
        R.push(0xffffffff); // 8d92b1: push -1
        R.push(0x18); // 8d92b3: push 0x18
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d92b5: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d92b9: call 0x785790
        R.push(0xffffffff); // 8d92be: push -1
        pc = 0x8d92c0; continue;
      case 0x8d92c0:
        R.push(0x19); // 8d92c0: push 0x19
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d92c2: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d92c6: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1b0) | 0) >>> 0)) | 0; // 8d92cb: mov eax, dword ptr [esp + 0x1b0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d92d2: test eax, eax
        if (R.zf) { pc = 0x8d9309; continue; } // 8d92d4: je 0x8d9309
        pc = 0x8d92d6; continue;
      case 0x8d92d6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d92d6: mov al, byte ptr [eax + 0x4f]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 8d92d9: lea edx, [esp + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.shr(((R.eax >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8d92dd: shr al, 4
        R.push((R.edx >>> 0)); // 8d92e0: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8d92e1: mov edx, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 8d92e5: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d92e6: mov al, byte ptr [ebp + 0x1f]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8d92e9: cmp al, 1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8d92eb: sete cl
        R.push((R.ecx >>> 0)); // 8d92ee: push ecx
        R.ecx = (R.m.u32(((R.edx + 0x856) | 0) >>> 0)) | 0; // 8d92ef: mov ecx, dword ptr [edx + 0x856]
        R.push(0x0); // 8d92f5: push 0
        R.push((R.ebx >>> 0)); // 8d92f7: push ebx
        R.push((R.esi >>> 0)); // 8d92f8: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8d92f9: call 0x846920
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d92fe: mov eax, dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8d9302: fstp dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 8d9306: push eax
        pc = 0x8d9350; continue; // 8d9307: jmp 0x8d9350
      case 0x8d9309:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 8d9309: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d930b: mov edx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 8d930d: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8d930e: mov ecx, dword ptr [0xae1050]
        R.push((R.edx >>> 0)); // 8d9314: push edx
        R.call(0x4cc9e0, { n: 2, thisEcx: true, calleeClean: true }); // 8d9315: call 0x4cc9e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d931a: test eax, eax
        if (R.zf) { pc = 0x8d936d; continue; } // 8d931c: je 0x8d936d
        pc = 0x8d931e; continue;
      case 0x8d931e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d931e: mov dl, byte ptr [eax + 0x4f]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 8d9321: lea ecx, [esp + 0x20]
        R.edx = ((R.edx & 0xffffff00) | (((R.shr(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 8d9325: shr dl, 4
        R.push((R.ecx >>> 0)); // 8d9328: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8d9329: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 8d932d: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d932e: mov dl, byte ptr [ebp + 0x1f]
        R.ecx = (R.m.u32(((R.ecx + 0x856) | 0) >>> 0)) | 0; // 8d9331: mov ecx, dword ptr [ecx + 0x856]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 8d9337: cmp dl, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 8d933a: sete al
        R.push((R.eax >>> 0)); // 8d933d: push eax
        R.push(0x0); // 8d933e: push 0
        R.push((R.ebx >>> 0)); // 8d9340: push ebx
        R.push((R.esi >>> 0)); // 8d9341: push esi
        R.call(0x846920, { n: 6, thisEcx: true, calleeClean: true, float: true }); // 8d9342: call 0x846920
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 8d9347: mov edx, dword ptr [esp + 0x20]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 8d934b: fstp dword ptr [esp + 0x14]
        R.push((R.edx >>> 0)); // 8d934f: push edx
        pc = 0x8d9350; continue;
      case 0x8d9350:
        R.push(0x1a); // 8d9350: push 0x1a
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9352: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9356: call 0x785790
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 8d935b: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * 1000.0; // 8d935f: fmul qword ptr [0x968908]
        R.ftol(); // 8d9365: call 0x945640
        R.push((R.eax >>> 0)); // 8d936a: push eax
        pc = 0x8d937c; continue; // 8d936b: jmp 0x8d937c
      case 0x8d936d:
        R.push(0x0); // 8d936d: push 0
        R.push(0x1a); // 8d936f: push 0x1a
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d9371: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9375: call 0x785790
        R.push(0x0); // 8d937a: push 0
        pc = 0x8d937c; continue;
      case 0x8d937c:
        R.push(0x1b); // 8d937c: push 0x1b
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d937e: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d9382: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x1b4) | 0) >>> 0)) | 0; // 8d9387: mov eax, dword ptr [esp + 0x1b4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d938e: test eax, eax
        if (R.zf) { pc = 0x8d9397; continue; } // 8d9390: je 0x8d9397
        pc = 0x8d9392; continue;
      case 0x8d9392:
        R.eax = (((R.m.u16(((R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 8d9392: movsx eax, word ptr [eax]
        pc = 0x8d9399; continue; // 8d9395: jmp 0x8d9399
      case 0x8d9397:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d9397: xor eax, eax
        pc = 0x8d9399; continue;
      case 0x8d9399:
        R.push((R.eax >>> 0)); // 8d9399: push eax
        R.push(0x1c); // 8d939a: push 0x1c
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d939c: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d93a0: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d93a5: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d93a9: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d93ab: test al, al
        if (R.cLE) { pc = 0x8d93d4; continue; } // 8d93ad: jle 0x8d93d4
        pc = 0x8d93af; continue;
      case 0x8d93af:
        R.esi = (((R.esp + 0x28) | 0)) | 0; // 8d93af: lea esi, [esp + 0x28]
        pc = 0x8d93b3; continue;
      case 0x8d93b3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d93b3: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8d93b5: mov dl, bl
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x1d, 8)) & 0xff) << 0)) | 0; // 8d93b7: add dl, 0x1d
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d93ba: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 8d93bc: push ecx
        R.push((R.edx >>> 0)); // 8d93bd: push edx
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 8d93be: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 8d93c2: call 0x785790
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d93c7: mov al, byte ptr [esp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d93cb: inc bl
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d93cd: add esi, 4
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8d93d0: cmp bl, al
        if (R.cL) { pc = 0x8d93b3; continue; } // 8d93d2: jl 0x8d93b3
        pc = 0x8d93d4; continue;
      case 0x8d93d4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d93d4: mov al, byte ptr [esp + 0x1b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d93d8: test al, al
        if (R.cLE) { pc = 0x8d9431; continue; } // 8d93da: jle 0x8d9431
        pc = 0x8d93dc; continue;
      case 0x8d93dc:
        R.esi = (((R.esp + 0x114) | 0)) | 0; // 8d93dc: lea esi, [esp + 0x114]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d93e3: movsx edi, al
        pc = 0x8d93e6; continue;
      case 0x8d93e6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d93e6: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 8d93e8: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 8d93ec: push eax
        R.push((R.ecx >>> 0)); // 8d93ed: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d93ee: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d93f4: call 0x7861e0
        R.sub(R.m.u8(((R.esp + 0x1a8) | 0) >>> 0), 0x2, 8); // 8d93f9: cmp byte ptr [esp + 0x1a8], 2
        if (!R.zf) { pc = 0x8d942b; continue; } // 8d9401: jne 0x8d942b
        pc = 0x8d9403; continue;
      case 0x8d9403:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d9403: mov dl, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8d9407: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8d9409: test dl, dl
        if (R.cLE) { pc = 0x8d942b; continue; } // 8d940b: jle 0x8d942b
        pc = 0x8d940d; continue;
      case 0x8d940d:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d940d: mov ecx, dword ptr [esi]
        pc = 0x8d940f; continue;
      case 0x8d940f:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d940f: movsx ebx, al
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + R.ebx * 4 + 0x28) | 0) >>> 0), 32); // 8d9412: cmp ecx, dword ptr [esp + ebx*4 + 0x28]
        if (R.zf) { pc = 0x8d9420; continue; } // 8d9416: je 0x8d9420
        pc = 0x8d9418; continue;
      case 0x8d9418:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8d9418: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 8d941a: cmp al, dl
        if (R.cL) { pc = 0x8d940f; continue; } // 8d941c: jl 0x8d940f
        pc = 0x8d941e; continue;
      case 0x8d941e:
        pc = 0x8d942b; continue; // 8d941e: jmp 0x8d942b
      case 0x8d9420:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d9420: movsx edx, al
        R.m.w32(((R.esp + R.edx * 4 + 0x28) | 0) >>> 0, 0x0); // 8d9423: mov dword ptr [esp + edx*4 + 0x28], 0
        pc = 0x8d942b; continue;
      case 0x8d942b:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d942b: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d942e: dec edi
        if (!R.zf) { pc = 0x8d93e6; continue; } // 8d942f: jne 0x8d93e6
        pc = 0x8d9431; continue;
      case 0x8d9431:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8d9431: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d9435: test al, al
        if (R.cLE) { pc = 0x8d945d; continue; } // 8d9437: jle 0x8d945d
        pc = 0x8d9439; continue;
      case 0x8d9439:
        R.esi = (((R.esp + 0x28) | 0)) | 0; // 8d9439: lea esi, [esp + 0x28]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d943d: movsx edi, al
        pc = 0x8d9440; continue;
      case 0x8d9440:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8d9440: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d9442: test eax, eax
        if (R.zf) { pc = 0x8d9457; continue; } // 8d9444: je 0x8d9457
        pc = 0x8d9446; continue;
      case 0x8d9446:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 8d9446: mov ecx, dword ptr [0xb7431c]
        R.push((R.eax >>> 0)); // 8d944c: push eax
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 8d944d: lea eax, [esp + 0x38]
        R.push((R.eax >>> 0)); // 8d9451: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 8d9452: call 0x7861e0
        pc = 0x8d9457; continue;
      case 0x8d9457:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 8d9457: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 8d945a: dec edi
        if (!R.zf) { pc = 0x8d9440; continue; } // 8d945b: jne 0x8d9440
        pc = 0x8d945d; continue;
      case 0x8d945d:
        R.ecx = (R.m.u32(((R.esp + 0x18c) | 0) >>> 0)) | 0; // 8d945d: mov ecx, dword ptr [esp + 0x18c]
        R.edi = (R.pop()) | 0; // 8d9464: pop edi
        R.esi = (R.pop()) | 0; // 8d9465: pop esi
        R.ebp = (R.pop()) | 0; // 8d9466: pop ebp
        R.ebx = (R.pop()) | 0; // 8d9467: pop ebx
        /* fs */ // 8d9468: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x188, 32)) | 0; // 8d946f: add esp, 0x188
        return R.ret(8); // 8d9475: ret 0x20
      default: throw new Error(`f_8d8e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
