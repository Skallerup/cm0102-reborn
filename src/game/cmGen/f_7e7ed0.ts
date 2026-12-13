// 0x7e7ed0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 556d00=2tc, 55cb20=4tc, 55cb60=2tc, 7e9050=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e7ed0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e7ed0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e7ed0:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 7e7ed0: sub esp, 8
        R.push((R.esi >>> 0)); // 7e7ed3: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7e7ed4: mov esi, ecx
        R.push((R.edi >>> 0)); // 7e7ed6: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, 0x0); // 7e7ed7: mov dword ptr [esp + 8], 0
        R.eax = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e7edf: mov eax, dword ptr [esi + 0x13]
        R.edi = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e7ee2: mov edi, dword ptr [esi + 0xb]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7ee5: test eax, eax
        if (R.cLE) { pc = 0x7e7fd9; continue; } // 7e7ee7: jle 0x7e7fd9
        pc = 0x7e7eed; continue;
      case 0x7e7eed:
        R.push((R.ebx >>> 0)); // 7e7eed: push ebx
        R.push((R.ebp >>> 0)); // 7e7eee: push ebp
        pc = 0x7e7eef; continue;
      case 0x7e7eef:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7e7eef: mov eax, dword ptr [edi]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 7e7ef1: cmp eax, -1
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 7e7ef4: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x7e7fc0; continue; } // 7e7ef8: je 0x7e7fc0
        pc = 0x7e7efe; continue;
      case 0x7e7efe:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7efe: mov dx, word ptr [edi + 6]
        R.sub(((R.edx >>> 0) & 0xffff), 0xffff, 16); // 7e7f02: cmp dx, -1
        if (!R.zf) { pc = 0x7e7f58; continue; } // 7e7f06: jne 0x7e7f58
        pc = 0x7e7f08; continue;
      case 0x7e7f08:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7f08: mov cl, byte ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 7e7f0b: push ecx
        R.push((R.eax >>> 0)); // 7e7f0c: push eax
        pc = 0x7e7f0d; continue;
      case 0x7e7f0d:
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7f0d: mov ecx, dword ptr [0xae28f0]
        R.call(0x55cb60, { n: 2, thisEcx: true, calleeClean: true }); // 7e7f13: call 0x55cb60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e7f18: test eax, eax
        if (R.zf) { pc = 0x7e7f38; continue; } // 7e7f1a: je 0x7e7f38
        pc = 0x7e7f1c; continue;
      case 0x7e7f1c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7f1c: mov dl, byte ptr [eax + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7f1f: mov cl, byte ptr [esi + 5]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 7e7f22: cmp dl, cl
        if (!R.zf) { pc = 0x7e7f38; continue; } // 7e7f24: jne 0x7e7f38
        pc = 0x7e7f26; continue;
      case 0x7e7f26:
        R.m.w32(((R.eax + 0x6) | 0) >>> 0, 0xffffffff); // 7e7f26: mov dword ptr [eax + 6], 0xffffffff
        R.m.w32(((R.edi) | 0) >>> 0, 0xffffffff); // 7e7f2d: mov dword ptr [edi], 0xffffffff
        pc = 0x7e7fc0; continue; // 7e7f33: jmp 0x7e7fc0
      case 0x7e7f38:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7f38: mov al, byte ptr [esi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7f3b: mov cl, byte ptr [esi + 4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7e7f3e: mov edx, dword ptr [edi]
        R.push(0xffffffff); // 7e7f40: push -1
        R.push((R.eax >>> 0)); // 7e7f42: push eax
        R.push((R.ecx >>> 0)); // 7e7f43: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7f44: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e7f4a: push edx
        R.call(0x55cb20, { n: 4, thisEcx: true, calleeClean: true }); // 7e7f4b: call 0x55cb20
        R.m.w32(((R.edi) | 0) >>> 0, 0xffffffff); // 7e7f50: mov dword ptr [edi], 0xffffffff
        pc = 0x7e7fc0; continue; // 7e7f56: jmp 0x7e7fc0
      case 0x7e7f58:
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e7f58: mov ecx, dword ptr [0xae28f0]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7e7f5e: mov bl, 2
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e7f60: movsx eax, dx
        R.ebp = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 7e7f63: mov ebp, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7e7f66: lea eax, [eax + eax*4]
        R.eax = (((R.ebp + R.eax * 4) | 0)) | 0; // 7e7f69: lea eax, [ebp + eax*4]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 7e7f6d: or ebp, 0xffffffff
        R.sub(R.m.u32(((R.esi + 0x17) | 0) >>> 0), (R.ebp >>> 0), 32); // 7e7f70: cmp dword ptr [esi + 0x17], ebp
        if (!R.zf) { pc = 0x7e7f7c; continue; } // 7e7f73: jne 0x7e7f7c
        pc = 0x7e7f75; continue;
      case 0x7e7f75:
        R.sub(R.m.u32(((R.esi + 0x1b) | 0) >>> 0), (R.ebp >>> 0), 32); // 7e7f75: cmp dword ptr [esi + 0x1b], ebp
        if (!R.zf) { pc = 0x7e7f7c; continue; } // 7e7f78: jne 0x7e7f7c
        pc = 0x7e7f7a; continue;
      case 0x7e7f7a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 7e7f7a: mov bl, 4
        pc = 0x7e7f7c; continue;
      case 0x7e7f7c:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7e7f7c: xor ebp, ebp
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u16(((R.eax + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7f7e: mov bp, word ptr [eax + 6]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e7f82: xor eax, eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e7f84: mov ax, word ptr [0xae2c92]
        R.ebx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7e7f8a: movsx ebx, bl
        R.eax = (R.sub((R.eax >>> 0), (R.ebp >>> 0), 32)) | 0; // 7e7f8d: sub eax, ebp
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7e7f8f: cmp eax, ebx
        if (R.cL) { pc = 0x7e7faa; continue; } // 7e7f91: jl 0x7e7faa
        pc = 0x7e7f93; continue;
      case 0x7e7f93:
        R.push((R.edx >>> 0)); // 7e7f93: push edx
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7e7f94: mov edx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 7e7f98: push edx
        R.call(0x556d00, { n: 2, thisEcx: true, calleeClean: true }); // 7e7f99: call 0x556d00
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7f9e: mov al, byte ptr [esi + 4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7e7fa1: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 7e7fa3: push eax
        R.push((R.ecx >>> 0)); // 7e7fa4: push ecx
        pc = 0x7e7f0d; continue; // 7e7fa5: jmp 0x7e7f0d
      case 0x7e7faa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e7faa: mov al, byte ptr [edi + 0xd]
        R.m.w8(((R.edi + 0x4) | 0) >>> 0, 0x0); // 7e7fad: mov byte ptr [edi + 4], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xc0, 8)) & 0xff) << 0)) | 0; // 7e7fb1: and al, 0xc0
        R.m.w8(((R.edi + 0x5) | 0) >>> 0, 0x0); // 7e7fb3: mov byte ptr [edi + 5], 0
        R.m.w16(((R.edi + 0x8) | 0) >>> 0, 0x0); // 7e7fb7: mov word ptr [edi + 8], 0
        R.m.w8(((R.edi + 0xd) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 7e7fbd: mov byte ptr [edi + 0xd], al
        pc = 0x7e7fc0; continue;
      case 0x7e7fc0:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7e7fc0: mov eax, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x13) | 0) >>> 0)) | 0; // 7e7fc4: mov ecx, dword ptr [esi + 0x13]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7e7fc7: inc eax
        R.edi = (R.add((R.edi >>> 0), 0xe, 32)) | 0; // 7e7fc8: add edi, 0xe
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e7fcb: cmp eax, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7e7fcd: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x7e7eef; continue; } // 7e7fd1: jl 0x7e7eef
        pc = 0x7e7fd7; continue;
      case 0x7e7fd7:
        R.ebp = (R.pop()) | 0; // 7e7fd7: pop ebp
        R.ebx = (R.pop()) | 0; // 7e7fd8: pop ebx
        pc = 0x7e7fd9; continue;
      case 0x7e7fd9:
        R.ecx = ((R.esi >>> 0)) | 0; // 7e7fd9: mov ecx, esi
        R.call(0x7e9050, { n: 2, thisEcx: true, calleeClean: false }); // 7e7fdb: call 0x7e9050
        R.edi = (R.pop()) | 0; // 7e7fe0: pop edi
        R.esi = (R.pop()) | 0; // 7e7fe1: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7e7fe2: add esp, 8
        return R.ret(0); // 7e7fe5: ret 
      default: throw new Error(`f_7e7ed0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
