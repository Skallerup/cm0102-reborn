// 0x896e90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_896e90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x896e90;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x896e90:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 896e90: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 896e96: push ebx
        R.push((R.ebp >>> 0)); // 896e97: push ebp
        R.push((R.esi >>> 0)); // 896e98: push esi
        R.push((R.edi >>> 0)); // 896e99: push edi
        R.edi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 896e9a: mov edi, dword ptr [esp + 0x214]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 896ea1: xor ebp, ebp
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 896ea3: cmp edi, ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 896ea5: mov esi, ecx
        if (!R.zf) { pc = 0x896edb; continue; } // 896ea7: jne 0x896edb
        pc = 0x896ea9; continue;
      case 0x896ea9:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 896ea9: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 896ead: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 896eb4: push eax
        R.push((R.ecx >>> 0)); // 896eb5: push ecx
        R.push((R.ebp >>> 0)); // 896eb6: push ebp
        R.push((R.ebp >>> 0)); // 896eb7: push ebp
        R.push(0xa8b908); // 896eb8: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896ebd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896ec2: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 896ec5: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 896ec9: lea eax, [esp + 0x110]
        R.push(0x3a8); // 896ed0: push 0x3a8
        R.push((R.edx >>> 0)); // 896ed5: push edx
        pc = 0x896fa2; continue; // 896ed6: jmp 0x896fa2
      case 0x896edb:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896edb: mov bl, byte ptr [esp + 0x218]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 896ee2: test bl, bl
        if (R.cL) { pc = 0x896f75; continue; } // 896ee4: jl 0x896f75
        pc = 0x896eea; continue;
      case 0x896eea:
        R.sub(((R.ebx >>> 0) & 0xff), 0x13, 8); // 896eea: cmp bl, 0x13
        if (!R.cLE) { pc = 0x896f75; continue; } // 896eed: jg 0x896f75
        pc = 0x896ef3; continue;
      case 0x896ef3:
        R.ebp = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 896ef3: mov ebp, dword ptr [esp + 0x21c]
        R.ecx = ((R.esi >>> 0)) | 0; // 896efa: mov ecx, esi
        R.push((R.ebp >>> 0)); // 896efc: push ebp
        R.push((R.edi >>> 0)); // 896efd: push edi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 896efe: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 896f03: cmp eax, -1
        if (R.zf) { pc = 0x896fd1; continue; } // 896f06: je 0x896fd1
        pc = 0x896f0c; continue;
      case 0x896f0c:
        R.edx = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 896f0c: mov edx, dword ptr [esi + 0x601]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 896f12: movsx ecx, bl
        R.ecx = (((R.edx + R.ecx * 4) | 0)) | 0; // 896f15: lea ecx, [edx + ecx*4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 896f18: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 896f1b: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 896f1e: add edx, eax
        R.m.w32(((R.ecx + R.edx + 0x2) | 0) >>> 0, 0xffffffff); // 896f20: mov dword ptr [ecx + edx + 2], 0xffffffff
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896f28: mov al, byte ptr [esi + 0x5f0]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 896f2e: test al, al
        if (R.zf) { pc = 0x896f63; continue; } // 896f30: je 0x896f63
        pc = 0x896f32; continue;
      case 0x896f32:
        R.eax = (((R.esi + 0x38) | 0)) | 0; // 896f32: lea eax, [esi + 0x38]
        R.ecx = (0x10) | 0; // 896f35: mov ecx, 0x10
        pc = 0x896f3a; continue;
      case 0x896f3a:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 896f3a: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x896f5d; continue; } // 896f3d: je 0x896f5d
        pc = 0x896f3f; continue;
      case 0x896f3f:
        R.sub(R.m.u32(((R.eax + -0x8) | 0) >>> 0), (R.edi >>> 0), 32); // 896f3f: cmp dword ptr [eax - 8], edi
        if (!R.zf) { pc = 0x896f5d; continue; } // 896f42: jne 0x896f5d
        pc = 0x896f44; continue;
      case 0x896f44:
        R.sub(R.m.u32(((R.eax + -0x4) | 0) >>> 0), (R.ebp >>> 0), 32); // 896f44: cmp dword ptr [eax - 4], ebp
        if (!R.zf) { pc = 0x896f5d; continue; } // 896f47: jne 0x896f5d
        pc = 0x896f49; continue;
      case 0x896f49:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 896f49: mov dword ptr [eax], 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5f0) | 0) >>> 0)) & 0xff) << 0)) | 0; // 896f4f: mov dl, byte ptr [esi + 0x5f0]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 896f55: dec dl
        R.m.w8(((R.esi + 0x5f0) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 896f57: mov byte ptr [esi + 0x5f0], dl
        pc = 0x896f5d; continue;
      case 0x896f5d:
        R.eax = (R.add((R.eax >>> 0), 0x5c, 32)) | 0; // 896f5d: add eax, 0x5c
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 896f60: dec ecx
        if (!R.zf) { pc = 0x896f3a; continue; } // 896f61: jne 0x896f3a
        pc = 0x896f63; continue;
      case 0x896f63:
        R.edi = (R.pop()) | 0; // 896f63: pop edi
        R.esi = (R.pop()) | 0; // 896f64: pop esi
        R.ebp = (R.pop()) | 0; // 896f65: pop ebp
        R.eax = (0x1) | 0; // 896f66: mov eax, 1
        R.ebx = (R.pop()) | 0; // 896f6b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896f6c: add esp, 0x200
        return R.ret(3); // 896f72: ret 0xc
      case 0x896f75:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 896f75: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 896f7c: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 896f80: push eax
        R.push((R.ecx >>> 0)); // 896f81: push ecx
        R.push((R.ebp >>> 0)); // 896f82: push ebp
        R.push((R.ebp >>> 0)); // 896f83: push ebp
        R.push(0xa8b908); // 896f84: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 896f89: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896f8e: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 896f91: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 896f98: lea eax, [esp + 0x10]
        R.push(0x3b0); // 896f9c: push 0x3b0
        R.push((R.edx >>> 0)); // 896fa1: push edx
        pc = 0x896fa2; continue;
      case 0x896fa2:
        R.push((R.eax >>> 0)); // 896fa2: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 896fa3: call 0x90d130
        R.push((R.eax >>> 0)); // 896fa8: push eax
        R.push(0x9870e8); // 896fa9: push 0x9870e8
        R.push(0xae24d0); // 896fae: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 896fb3: call 0x944c9f
        R.push((R.ebp >>> 0)); // 896fb8: push ebp
        R.push(0xae24d0); // 896fb9: push 0xae24d0
        R.push(0x9870e0); // 896fbe: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 896fc3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896fc8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 896fcb: mov dword ptr [0xb67a34], ebp
        pc = 0x896fd1; continue;
      case 0x896fd1:
        R.edi = (R.pop()) | 0; // 896fd1: pop edi
        R.esi = (R.pop()) | 0; // 896fd2: pop esi
        R.ebp = (R.pop()) | 0; // 896fd3: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896fd4: xor eax, eax
        R.ebx = (R.pop()) | 0; // 896fd6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 896fd7: add esp, 0x200
        return R.ret(3); // 896fdd: ret 0xc
      default: throw new Error(`f_896e90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
