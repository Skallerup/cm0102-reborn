// 0x584990 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_584990(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x584990;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x584990:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 584990: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 584996: push ebx
        R.push((R.esi >>> 0)); // 584997: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 584998: mov esi, ecx
        R.push(0x14a); // 58499a: push 0x14a
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, 0x37); // 58499f: mov word ptr [esi + 0x3e], 0x37
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 5849a5: call 0x944e46
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5849aa: xor ebx, ebx
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5849ac: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5849af: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 5849b1: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x584a21; continue; } // 5849b7: jne 0x584a21
        pc = 0x5849b9; continue;
      case 0x5849b9:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5849b9: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5849bd: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5849c4: push eax
        R.push((R.ecx >>> 0)); // 5849c5: push ecx
        R.push((R.ebx >>> 0)); // 5849c6: push ebx
        R.push((R.ebx >>> 0)); // 5849c7: push ebx
        R.push(0x9c4900); // 5849c8: push 0x9c4900
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5849cd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5849d2: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5849d5: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5849d9: lea eax, [esp + 0x108]
        R.push(0x2f6); // 5849e0: push 0x2f6
        R.push((R.edx >>> 0)); // 5849e5: push edx
        R.push((R.eax >>> 0)); // 5849e6: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5849e7: call 0x90d130
        R.push((R.eax >>> 0)); // 5849ec: push eax
        R.push(0x9870e8); // 5849ed: push 0x9870e8
        R.push(0xae24d0); // 5849f2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5849f7: call 0x944c9f
        R.push((R.ebx >>> 0)); // 5849fc: push ebx
        R.push(0xae24d0); // 5849fd: push 0xae24d0
        R.push(0x9870e0); // 584a02: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 584a07: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 584a0c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 584a0f: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 584a15: or eax, 0xffffffff
        R.esi = (R.pop()) | 0; // 584a18: pop esi
        R.ebx = (R.pop()) | 0; // 584a19: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 584a1a: add esp, 0x200
        return R.ret(0); // 584a20: ret 
      case 0x584a21:
        R.push((R.edi >>> 0)); // 584a21: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 584a22: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3e) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 584a24: cmp word ptr [esi + 0x3e], bx
        if (R.cLE) { pc = 0x584ab2; continue; } // 584a28: jle 0x584ab2
        pc = 0x584a2e; continue;
      case 0x584a2e:
        R.push((R.ebp >>> 0)); // 584a2e: push ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 584a2f: xor edx, edx
        pc = 0x584a31; continue;
      case 0x584a31:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 584a31: mov cx, word ptr [esi + 0x36]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 584a35: cmp cx, bx
        if (R.zf) { pc = 0x584a54; continue; } // 584a38: je 0x584a54
        pc = 0x584a3a; continue;
      case 0x584a3a:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 584a3a: movsx ecx, cx
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 584a3d: mov eax, dword ptr [esi + 0x14]
        R.ebp = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584a40: mov ebp, dword ptr [esi + 0xa7]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 584a46: sub ecx, edi
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 584a48: dec ecx
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 584a49: lea ecx, [ecx + ecx*2]
        R.ecx = (R.m.u32(((R.eax + R.ecx * 2) | 0) >>> 0)) | 0; // 584a4c: mov ecx, dword ptr [eax + ecx*2]
        R.m.w32(((R.edx + R.ebp) | 0) >>> 0, (R.ecx >>> 0)); // 584a4f: mov dword ptr [edx + ebp], ecx
        pc = 0x584a5d; continue; // 584a52: jmp 0x584a5d
      case 0x584a54:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584a54: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.edx + R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 584a5a: mov dword ptr [edx + eax], ebx
        pc = 0x584a5d; continue;
      case 0x584a5d:
        R.ecx = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 584a5d: movsx ecx, word ptr [esi + 0x36]
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 584a61: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 584a64: sub ecx, edi
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 584a66: lea ecx, [ecx + ecx*2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx * 2 + -0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 584a69: mov cl, byte ptr [eax + ecx*2 - 2]
        R.sub(((R.ecx >>> 0) & 0xff), 0x8, 8); // 584a6d: cmp cl, 8
        if (!R.zf) { pc = 0x584a7f; continue; } // 584a70: jne 0x584a7f
        pc = 0x584a72; continue;
      case 0x584a72:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584a72: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.ecx + 0x4) | 0) >>> 0, 0x2); // 584a78: mov byte ptr [edx + ecx + 4], 2
        pc = 0x584a9b; continue; // 584a7d: jmp 0x584a9b
      case 0x584a7f:
        R.sub(((R.ecx >>> 0) & 0xff), 0xd, 8); // 584a7f: cmp cl, 0xd
        if (!R.zf) { pc = 0x584a91; continue; } // 584a82: jne 0x584a91
        pc = 0x584a84; continue;
      case 0x584a84:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584a84: mov eax, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.eax + 0x4) | 0) >>> 0, 0x1); // 584a8a: mov byte ptr [edx + eax + 4], 1
        pc = 0x584a9b; continue; // 584a8f: jmp 0x584a9b
      case 0x584a91:
        R.ecx = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584a91: mov ecx, dword ptr [esi + 0xa7]
        R.m.w8(((R.edx + R.ecx + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 584a97: mov byte ptr [edx + ecx + 4], bl
        pc = 0x584a9b; continue;
      case 0x584a9b:
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 584a9b: mov eax, dword ptr [esi + 0xa7]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 584aa1: inc edi
        R.m.w8(((R.edx + R.eax + 0x5) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 584aa2: mov byte ptr [edx + eax + 5], bl
        R.edx = (R.add((R.edx >>> 0), 0x6, 32)) | 0; // 584aa6: add edx, 6
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 584aa9: movsx ecx, word ptr [esi + 0x3e]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 584aad: cmp edi, ecx
        if (R.cL) { pc = 0x584a31; continue; } // 584aaf: jl 0x584a31
        pc = 0x584ab1; continue;
      case 0x584ab1:
        R.ebp = (R.pop()) | 0; // 584ab1: pop ebp
        pc = 0x584ab2; continue;
      case 0x584ab2:
        R.edi = (R.pop()) | 0; // 584ab2: pop edi
        R.esi = (R.pop()) | 0; // 584ab3: pop esi
        R.eax = (0x1) | 0; // 584ab4: mov eax, 1
        R.ebx = (R.pop()) | 0; // 584ab9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 584aba: add esp, 0x200
        return R.ret(0); // 584ac0: ret 
      default: throw new Error(`f_584990: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
