// 0x4a4b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448170=1tc, 4a2ec0=2cf, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4a4b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4a4b20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4a4b20:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 4a4b20: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 4a4b26: push ebx
        R.push((R.ebp >>> 0)); // 4a4b27: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 4a4b28: mov ebp, ecx
        R.push((R.esi >>> 0)); // 4a4b2a: push esi
        R.push((R.edi >>> 0)); // 4a4b2b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4a4b2c: xor edi, edi
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4a4b2e: mov eax, dword ptr [ebp + 0xc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 4a4b31: mov dword ptr [esp + 0x18], ebp
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4b35: cmp eax, edi
        if (!R.zf) { pc = 0x4a4b51; continue; } // 4a4b37: jne 0x4a4b51
        pc = 0x4a4b39; continue;
      case 0x4a4b39:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4a4b39: mov eax, dword ptr [esp + 0x224]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 4a4b40: mov dword ptr [eax], edi
        pc = 0x4a4b42; continue;
      case 0x4a4b42:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4b42: xor eax, eax
        pc = 0x4a4b44; continue;
      case 0x4a4b44:
        R.edi = (R.pop()) | 0; // 4a4b44: pop edi
        R.esi = (R.pop()) | 0; // 4a4b45: pop esi
        R.ebp = (R.pop()) | 0; // 4a4b46: pop ebp
        R.ebx = (R.pop()) | 0; // 4a4b47: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4a4b48: add esp, 0x20c
        return R.ret(3); // 4a4b4e: ret 0xc
      case 0x4a4b51:
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 4a4b51: mov esi, dword ptr [esp + 0x228]
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 4a4b58: cmp esi, edi
        if (!R.cL) { pc = 0x4a4b5f; continue; } // 4a4b5a: jge 0x4a4b5f
        pc = 0x4a4b5c; continue;
      case 0x4a4b5c:
        R.esi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4a4b5c: mov esi, dword ptr [ebp + 0x14]
        pc = 0x4a4b5f; continue;
      case 0x4a4b5f:
        R.ebx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 4a4b5f: mov ebx, dword ptr [esp + 0x220]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4b66: mov al, byte ptr [ebp + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4a4b69: cmp al, bl
        if (R.zf) { pc = 0x4a4b8d; continue; } // 4a4b6b: je 0x4a4b8d
        pc = 0x4a4b6d; continue;
      case 0x4a4b6d:
        R.m.w8(((R.ebp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 4a4b6d: mov byte ptr [ebp + 0x18], bl
        R.m.w32(((0xadae10) | 0) >>> 0, (R.ebp >>> 0)); // 4a4b70: mov dword ptr [0xadae10], ebp
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4a4b76: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4a4b79: mov edx, dword ptr [ebp + 0xc]
        R.push(0x4ad1a0); // 4a4b7c: push 0x4ad1a0
        R.push(0x76); // 4a4b81: push 0x76
        R.push((R.ecx >>> 0)); // 4a4b83: push ecx
        R.push((R.edx >>> 0)); // 4a4b84: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a4b85: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a4b8a: add esp, 0x10
        pc = 0x4a4b8d; continue;
      case 0x4a4b8d:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 4a4b8d: mov eax, dword ptr [ebp + 0x14]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 4a4b90: cmp eax, esi
        if (R.cL) { pc = 0x4a4b96; continue; } // 4a4b92: jl 0x4a4b96
        pc = 0x4a4b94; continue;
      case 0x4a4b94:
        R.eax = ((R.esi >>> 0)) | 0; // 4a4b94: mov eax, esi
        pc = 0x4a4b96; continue;
      case 0x4a4b96:
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4a4b96: mov esi, dword ptr [esp + 0x224]
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 4a4b9d: cmp bl, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4a4ba0: mov dword ptr [esi], eax
        if (R.zf) { pc = 0x4a4beb; continue; } // 4a4ba2: je 0x4a4beb
        pc = 0x4a4ba4; continue;
      case 0x4a4ba4:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 4a4ba4: cmp bl, 5
        if (R.zf) { pc = 0x4a4beb; continue; } // 4a4ba7: je 0x4a4beb
        pc = 0x4a4ba9; continue;
      case 0x4a4ba9:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 4a4ba9: cmp bl, 3
        if (R.zf) { pc = 0x4a4beb; continue; } // 4a4bac: je 0x4a4beb
        pc = 0x4a4bae; continue;
      case 0x4a4bae:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4bae: cmp eax, edi
        if (R.cLE) { pc = 0x4a4beb; continue; } // 4a4bb0: jle 0x4a4beb
        pc = 0x4a4bb2; continue;
      case 0x4a4bb2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4bb2: mov eax, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 4a4bb4: push ebx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4a4bb5: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a4bbc: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 4a4bbe: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4a4bc1: mov ecx, dword ptr [ebp + 0xc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4a4bc4: lea eax, [eax + edx*2]
        R.edx = (((R.ecx + R.eax * 2 + -0x76) | 0)) | 0; // 4a4bc7: lea edx, [ecx + eax*2 - 0x76]
        R.ecx = ((R.ebp >>> 0)) | 0; // 4a4bcb: mov ecx, ebp
        R.push((R.edx >>> 0)); // 4a4bcd: push edx
        R.call(0x4a2ec0, { n: 2, thisEcx: false, calleeClean: true, float: true }); // 4a4bce: call 0x4a2ec0
        R.fcom(R.st[0], 0.0); R.fpop(); // 4a4bd3: fcomp dword ptr [0x968970]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 4a4bd9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 4a4bdb: test ah, 0x40
        if (R.zf) { pc = 0x4a4beb; continue; } // 4a4bde: je 0x4a4beb
        pc = 0x4a4be0; continue;
      case 0x4a4be0:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4be0: mov ecx, dword ptr [esi]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4a4be2: dec ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4a4be3: mov eax, ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ecx >>> 0)); // 4a4be5: mov dword ptr [esi], ecx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4be7: cmp eax, edi
        if (!R.cLE) { pc = 0x4a4bb2; continue; } // 4a4be9: jg 0x4a4bb2
        pc = 0x4a4beb; continue;
      case 0x4a4beb:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4beb: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4bed: cmp eax, edi
        if (R.zf) { pc = 0x4a4b42; continue; } // 4a4bef: je 0x4a4b42
        pc = 0x4a4bf5; continue;
      case 0x4a4bf5:
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4a4bf5: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4a4bfc: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 4a4bfe: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4a4c01: lea eax, [eax + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 4a4c04: shl eax, 1
        R.push((R.eax >>> 0)); // 4a4c06: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 4a4c07: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4a4c0c: add esp, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4a4c0f: cmp eax, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4a4c11: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x4a4c84; continue; } // 4a4c15: jne 0x4a4c84
        pc = 0x4a4c17; continue;
      case 0x4a4c17:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 4a4c17: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 4a4c1b: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 4a4c22: push ecx
        R.push((R.edx >>> 0)); // 4a4c23: push edx
        R.push((R.edi >>> 0)); // 4a4c24: push edi
        R.push((R.edi >>> 0)); // 4a4c25: push edi
        R.push(0x99ca94); // 4a4c26: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a4c2b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a4c30: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 4a4c33: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 4a4c37: lea ecx, [esp + 0x11c]
        R.push(0xd6c); // 4a4c3e: push 0xd6c
        R.push((R.eax >>> 0)); // 4a4c43: push eax
        R.push((R.ecx >>> 0)); // 4a4c44: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a4c45: call 0x90d130
        R.push((R.eax >>> 0)); // 4a4c4a: push eax
        R.push(0x9870e8); // 4a4c4b: push 0x9870e8
        R.push(0xae24d0); // 4a4c50: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a4c55: call 0x944c9f
        R.push((R.edi >>> 0)); // 4a4c5a: push edi
        R.push(0xae24d0); // 4a4c5b: push 0xae24d0
        R.push(0x9870e0); // 4a4c60: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a4c65: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a4c6a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4a4c6d: mov dword ptr [0xb67a34], edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 4a4c73: mov dword ptr [esi], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4c75: xor eax, eax
        R.edi = (R.pop()) | 0; // 4a4c77: pop edi
        R.esi = (R.pop()) | 0; // 4a4c78: pop esi
        R.ebp = (R.pop()) | 0; // 4a4c79: pop ebp
        R.ebx = (R.pop()) | 0; // 4a4c7a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4a4c7b: add esp, 0x20c
        return R.ret(3); // 4a4c81: ret 0xc
      case 0x4a4c84:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4a4c84: mov ecx, dword ptr [esi]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 4a4c86: mov dword ptr [esp + 0x10], edi
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 4a4c8a: cmp ecx, edi
        if (R.cLE) { pc = 0x4a4b44; continue; } // 4a4c8c: jle 0x4a4b44
        pc = 0x4a4c92; continue;
      case 0x4a4c92:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4a4c92: xor ebx, ebx
        R.esi = ((R.eax >>> 0)) | 0; // 4a4c94: mov esi, eax
        pc = 0x4a4c9c; continue; // 4a4c96: jmp 0x4a4c9c
      case 0x4a4c98:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 4a4c98: mov ebp, dword ptr [esp + 0x18]
        pc = 0x4a4c9c; continue;
      case 0x4a4c9c:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 4a4c9c: mov eax, dword ptr [ebp + 0xc]
        R.edi = ((R.ebx >>> 0)) | 0; // 4a4c9f: mov edi, ebx
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 4a4ca1: add edi, eax
        R.ebp = (0xfffffff6) | 0; // 4a4ca3: mov ebp, 0xfffffff6
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4a4ca8: mov edx, dword ptr [edi]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 4a4caa: mov dword ptr [esi], edx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4cac: mov al, byte ptr [edi + 4]
        R.m.w8(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a4caf: mov byte ptr [esi + 4], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4cb2: mov cl, byte ptr [edi + 5]
        R.m.w8(((R.esi + 0x5) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a4cb5: mov byte ptr [esi + 5], cl
        R.edx = (R.m.u32(((R.edi + 0x6) | 0) >>> 0)) | 0; // 4a4cb8: mov edx, dword ptr [edi + 6]
        R.ecx = ((R.edi >>> 0)) | 0; // 4a4cbb: mov ecx, edi
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 4a4cbd: mov dword ptr [esi + 6], edx
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 4a4cc0: sub ecx, esi
        R.eax = (((R.esi + 0xa) | 0)) | 0; // 4a4cc2: lea eax, [esi + 0xa]
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 4a4cc5: sub ebp, esi
        pc = 0x4a4cc7; continue;
      case 0x4a4cc7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4cc7: mov dl, byte ptr [ecx + eax]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4cca: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a4ccc: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4a4ccd: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4a4cd0: cmp edx, 5
        if (R.cf) { pc = 0x4a4cc7; continue; } // 4a4cd3: jb 0x4a4cc7
        pc = 0x4a4cd5; continue;
      case 0x4a4cd5:
        R.ebp = (0xfffffff1) | 0; // 4a4cd5: mov ebp, 0xfffffff1
        R.eax = (((R.esi + 0xf) | 0)) | 0; // 4a4cda: lea eax, [esi + 0xf]
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 4a4cdd: sub ebp, esi
        pc = 0x4a4cdf; continue;
      case 0x4a4cdf:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4cdf: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4ce2: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a4ce4: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4a4ce5: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4a4ce8: cmp edx, 5
        if (R.cf) { pc = 0x4a4cdf; continue; } // 4a4ceb: jb 0x4a4cdf
        pc = 0x4a4ced; continue;
      case 0x4a4ced:
        R.ebp = (0xffffffec) | 0; // 4a4ced: mov ebp, 0xffffffec
        R.eax = (((R.esi + 0x14) | 0)) | 0; // 4a4cf2: lea eax, [esi + 0x14]
        R.ebp = (R.sub((R.ebp >>> 0), (R.esi >>> 0), 32)) | 0; // 4a4cf5: sub ebp, esi
        pc = 0x4a4cf7; continue;
      case 0x4a4cf7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4cf7: mov dl, byte ptr [eax + ecx]
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4cfa: mov byte ptr [eax], dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a4cfc: inc eax
        R.edx = (((R.eax + R.ebp) | 0)) | 0; // 4a4cfd: lea edx, [eax + ebp]
        R.sub((R.edx >>> 0), 0x5, 32); // 4a4d00: cmp edx, 5
        if (R.cf) { pc = 0x4a4cf7; continue; } // 4a4d03: jb 0x4a4cf7
        pc = 0x4a4d05; continue;
      case 0x4a4d05:
        R.eax = (((R.edi + 0x19) | 0)) | 0; // 4a4d05: lea eax, [edi + 0x19]
        R.ecx = (((R.esi + 0x19) | 0)) | 0; // 4a4d08: lea ecx, [esi + 0x19]
        R.push((R.eax >>> 0)); // 4a4d0b: push eax
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a4d0c: call 0x448170
        R.ecx = (((R.edi + 0x2d) | 0)) | 0; // 4a4d11: lea ecx, [edi + 0x2d]
        R.push((R.ecx >>> 0)); // 4a4d14: push ecx
        R.ecx = (((R.esi + 0x2d) | 0)) | 0; // 4a4d15: lea ecx, [esi + 0x2d]
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a4d18: call 0x448170
        R.edx = (((R.edi + 0x41) | 0)) | 0; // 4a4d1d: lea edx, [edi + 0x41]
        R.ecx = (((R.esi + 0x41) | 0)) | 0; // 4a4d20: lea ecx, [esi + 0x41]
        R.push((R.edx >>> 0)); // 4a4d23: push edx
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a4d24: call 0x448170
        R.eax = (((R.edi + 0x55) | 0)) | 0; // 4a4d29: lea eax, [edi + 0x55]
        R.ecx = (((R.esi + 0x55) | 0)) | 0; // 4a4d2c: lea ecx, [esi + 0x55]
        R.push((R.eax >>> 0)); // 4a4d2f: push eax
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 4a4d30: call 0x448170
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x69) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d35: mov cl, byte ptr [edi + 0x69]
        R.ebx = (R.add((R.ebx >>> 0), 0x76, 32)) | 0; // 4a4d38: add ebx, 0x76
        R.m.w8(((R.esi + 0x69) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a4d3b: mov byte ptr [esi + 0x69], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6a) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d3e: mov dl, byte ptr [edi + 0x6a]
        R.m.w8(((R.esi + 0x6a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4d41: mov byte ptr [esi + 0x6a], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d44: mov al, byte ptr [edi + 0x6b]
        R.m.w8(((R.esi + 0x6b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a4d47: mov byte ptr [esi + 0x6b], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d4a: mov cl, byte ptr [edi + 0x6c]
        R.m.w8(((R.esi + 0x6c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a4d4d: mov byte ptr [esi + 0x6c], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d50: mov dl, byte ptr [edi + 0x6d]
        R.m.w8(((R.esi + 0x6d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4d53: mov byte ptr [esi + 0x6d], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x6e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d56: mov al, byte ptr [edi + 0x6e]
        R.m.w8(((R.esi + 0x6e) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a4d59: mov byte ptr [esi + 0x6e], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x6f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d5c: mov cl, byte ptr [edi + 0x6f]
        R.m.w8(((R.esi + 0x6f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a4d5f: mov byte ptr [esi + 0x6f], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x70) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d62: mov dl, byte ptr [edi + 0x70]
        R.m.w8(((R.esi + 0x70) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4d65: mov byte ptr [esi + 0x70], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x71) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d68: mov al, byte ptr [edi + 0x71]
        R.m.w8(((R.esi + 0x71) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a4d6b: mov byte ptr [esi + 0x71], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x72) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d6e: mov cl, byte ptr [edi + 0x72]
        R.m.w8(((R.esi + 0x72) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a4d71: mov byte ptr [esi + 0x72], cl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x73) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d74: mov dl, byte ptr [edi + 0x73]
        R.m.w8(((R.esi + 0x73) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 4a4d77: mov byte ptr [esi + 0x73], dl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x74) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d7a: mov al, byte ptr [edi + 0x74]
        R.edx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 4a4d7d: mov edx, dword ptr [esp + 0x224]
        R.m.w8(((R.esi + 0x74) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a4d84: mov byte ptr [esi + 0x74], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x75) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4d87: mov cl, byte ptr [edi + 0x75]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 4a4d8a: mov eax, dword ptr [esp + 0x10]
        R.m.w8(((R.esi + 0x75) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 4a4d8e: mov byte ptr [esi + 0x75], cl
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 4a4d91: mov ecx, dword ptr [edx]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 4a4d93: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x76, 32)) | 0; // 4a4d94: add esi, 0x76
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4a4d97: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4a4d99: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x4a4c98; continue; } // 4a4d9d: jl 0x4a4c98
        pc = 0x4a4da3; continue;
      case 0x4a4da3:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 4a4da3: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 4a4da7: pop edi
        R.esi = (R.pop()) | 0; // 4a4da8: pop esi
        R.ebp = (R.pop()) | 0; // 4a4da9: pop ebp
        R.ebx = (R.pop()) | 0; // 4a4daa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 4a4dab: add esp, 0x20c
        return R.ret(3); // 4a4db1: ret 0xc
      default: throw new Error(`f_4a4b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
