// 0x452a90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4528d0=2tc, 540a50=3, 5e8290=9, 7c2150=3cf, 7c3920=2c, 7e4920=2, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_452a90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x452a90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x452a90:
        R.esp = (R.sub((R.esp >>> 0), 0x214, 32)) | 0; // 452a90: sub esp, 0x214
        R.push((R.ebx >>> 0)); // 452a96: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 452a97: mov ebx, dword ptr [esp + 0x21c]
        R.push((R.esi >>> 0)); // 452a9e: push esi
        R.push((R.edi >>> 0)); // 452a9f: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 452aa0: xor edi, edi
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 452aa2: cmp ebx, edi
        if (!R.zf) { pc = 0x452b10; continue; } // 452aa4: jne 0x452b10
        pc = 0x452aa6; continue;
      case 0x452aa6:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 452aa6: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 452aaa: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 452ab1: push eax
        R.push((R.ecx >>> 0)); // 452ab2: push ecx
        R.push((R.edi >>> 0)); // 452ab3: push edi
        R.push((R.edi >>> 0)); // 452ab4: push edi
        R.push(0x98b6a0); // 452ab5: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 452aba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 452abf: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 452ac2: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 452ac6: lea eax, [esp + 0x120]
        R.push(0x16f2); // 452acd: push 0x16f2
        R.push((R.edx >>> 0)); // 452ad2: push edx
        R.push((R.eax >>> 0)); // 452ad3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 452ad4: call 0x90d130
        R.push((R.eax >>> 0)); // 452ad9: push eax
        R.push(0x9870e8); // 452ada: push 0x9870e8
        R.push(0xae24d0); // 452adf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 452ae4: call 0x944c9f
        R.push((R.edi >>> 0)); // 452ae9: push edi
        R.push(0xae24d0); // 452aea: push 0xae24d0
        R.push(0x9870e0); // 452aef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 452af4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 452af9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 452afc: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452b02: xor eax, eax
        R.edi = (R.pop()) | 0; // 452b04: pop edi
        R.esi = (R.pop()) | 0; // 452b05: pop esi
        R.ebx = (R.pop()) | 0; // 452b06: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 452b07: add esp, 0x214
        return R.ret(1); // 452b0d: ret 4
      case 0x452b10:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 452b10: mov eax, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 452b12: lea edx, [eax + eax*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 452b15: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x1, 32)) | 0; // 452b18: shl edx, 1
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 452b1a: sub edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 452b1c: mov eax, dword ptr [ecx + 0x1c]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 452b1f: lea eax, [eax + edx*2]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 452b22: mov dword ptr [esp + 0x18], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 452b26: mov dl, byte ptr [eax + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 452b29: test dl, dl
        if (!R.zf) { pc = 0x452b3b; continue; } // 452b2b: jne 0x452b3b
        pc = 0x452b2d; continue;
      case 0x452b2d:
        R.edi = (R.pop()) | 0; // 452b2d: pop edi
        R.esi = (R.pop()) | 0; // 452b2e: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452b2f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 452b31: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 452b32: add esp, 0x214
        return R.ret(1); // 452b38: ret 4
      case 0x452b3b:
        R.push((R.edi >>> 0)); // 452b3b: push edi
        R.push((R.ebx >>> 0)); // 452b3c: push ebx
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 452b3d: call 0x4528d0
        R.esi = ((R.eax >>> 0)) | 0; // 452b42: mov esi, eax
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 452b44: cmp esi, edi
        if (!R.zf) { pc = 0x452b56; continue; } // 452b46: jne 0x452b56
        pc = 0x452b48; continue;
      case 0x452b48:
        R.edi = (R.pop()) | 0; // 452b48: pop edi
        R.esi = (R.pop()) | 0; // 452b49: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 452b4a: xor eax, eax
        R.ebx = (R.pop()) | 0; // 452b4c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 452b4d: add esp, 0x214
        return R.ret(1); // 452b53: ret 4
      case 0x452b56:
        R.ecx = (((R.ebx + 0xd7) | 0)) | 0; // 452b56: lea ecx, [ebx + 0xd7]
        R.push((R.ebp >>> 0)); // 452b5c: push ebp
        R.m.w32(((R.esi + 0x1f1) | 0) >>> 0, 0xbf800000); // 452b5d: mov dword ptr [esi + 0x1f1], 0xbf800000
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 452b67: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 452b6b: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x32); // 452b6f: mov dword ptr [esp + 0x14], 0x32
        pc = 0x452b77; continue;
      case 0x452b77:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 452b77: mov edx, dword ptr [esp + 0x10]
        R.ebp = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 452b7b: mov ebp, dword ptr [edx]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 452b7d: test ebp, ebp
        if (R.zf) { pc = 0x452c7a; continue; } // 452b7f: je 0x452c7a
        pc = 0x452b85; continue;
      case 0x452b85:
        R.edi = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 452b85: mov edi, dword ptr [ebp + 0x61]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 452b88: test edi, edi
        if (R.zf) { pc = 0x452c7a; continue; } // 452b8a: je 0x452c7a
        pc = 0x452b90; continue;
      case 0x452b90:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 452b90: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 452b93: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 452b99: cmp eax, ecx
        if (!R.cL) { pc = 0x452c7a; continue; } // 452b9b: jge 0x452c7a
        pc = 0x452ba1; continue;
      case 0x452ba1:
        R.sub(R.m.u32(((R.ebp + 0x39) | 0) >>> 0), (R.ebx >>> 0), 32); // 452ba1: cmp dword ptr [ebp + 0x39], ebx
        if (R.zf) { pc = 0x452bbe; continue; } // 452ba4: je 0x452bbe
        pc = 0x452ba6; continue;
      case 0x452ba6:
        R.push(0x1); // 452ba6: push 1
        R.push(0x0); // 452ba8: push 0
        R.push((R.ebx >>> 0)); // 452baa: push ebx
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 452bab: call 0x540a50
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 452bb0: mov ecx, dword ptr [ebp + 0x39]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 452bb3: add esp, 0xc
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 452bb6: cmp ecx, eax
        if (!R.zf) { pc = 0x452c7a; continue; } // 452bb8: jne 0x452c7a
        pc = 0x452bbe; continue;
      case 0x452bbe:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 452bbe: mov ecx, dword ptr [0xb74350]
        R.push(0x6); // 452bc4: push 6
        R.push((R.edi >>> 0)); // 452bc6: push edi
        R.call(0x7c3920, { n: 2, thisEcx: false, calleeClean: true }); // 452bc7: call 0x7c3920
        R.edi = ((R.eax >>> 0)) | 0; // 452bcc: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 452bce: test edi, edi
        if (R.zf) { pc = 0x452c7a; continue; } // 452bd0: je 0x452c7a
        pc = 0x452bd6; continue;
      case 0x452bd6:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 452bd6: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 452bdc: push 0x40d00000
        R.push(0x1); // 452be1: push 1
        R.push((R.edi >>> 0)); // 452be3: push edi
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 452be4: call 0x7c2150
        R.ftol(); // 452be9: call 0x945640
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 452bee: mov ecx, dword ptr [esp + 0x1c]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 452bf2: mov bl, al
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 452bf4: mov byte ptr [esp + 0x20], bl
        R.eax = (((R.m.u8(((R.ecx + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 452bf8: movsx eax, byte ptr [ecx + 0x10]
        R.edx = R.eax < 0 ? -1 : 0; // 452bfc: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 452bfd: sub eax, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 452bff: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 452c03: sar eax, 1
        R.edx = (R.logic((R.edx >>> 0) & 0xff, 32)) | 0; // 452c05: and edx, 0xff
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 452c0b: cmp edx, eax
        if (R.cL) { pc = 0x452c73; continue; } // 452c0d: jl 0x452c73
        pc = 0x452c0f; continue;
      case 0x452c0f:
        R.ecx = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 452c0f: mov ecx, dword ptr [0xb74350]
        R.push(0x40d00000); // 452c15: push 0x40d00000
        R.push(0x11); // 452c1a: push 0x11
        R.push((R.edi >>> 0)); // 452c1c: push edi
        R.call(0x7c2150, { n: 3, thisEcx: false, calleeClean: true, float: true }); // 452c1d: call 0x7c2150
        R.fpush(R.f32(((R.esi + 0x1f1) | 0))); // 452c22: fld dword ptr [esi + 0x1f1]
        R.fcom(R.st[0], -1.0); R.fpop(); // 452c28: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 452c2e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 452c30: test ah, 0x40
        if (!R.zf) { pc = 0x452c42; continue; } // 452c33: jne 0x452c42
        pc = 0x452c35; continue;
      case 0x452c35:
        R.fcom(R.st[0], R.f32(((R.esi + 0x1f1) | 0))); // 452c35: fcom dword ptr [esi + 0x1f1]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 452c3b: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 452c3d: test ah, 0x41
        if (!R.zf) { pc = 0x452c71; continue; } // 452c40: jne 0x452c71
        pc = 0x452c42; continue;
      case 0x452c42:
        R.m.wf32(((R.esi + 0x1f1) | 0) >>> 0, R.st[0]); R.fpop(); // 452c42: fstp dword ptr [esi + 0x1f1]
        R.eax = (((R.esi + 0x1f5) | 0)) | 0; // 452c48: lea eax, [esi + 0x1f5]
        R.m.w8(((R.esi + 0x20d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 452c4e: mov byte ptr [esi + 0x20d], bl
        R.push((R.eax >>> 0)); // 452c54: push eax
        R.push((R.ebp >>> 0)); // 452c55: push ebp
        R.call(0x7e4920, { n: 2, thisEcx: false, calleeClean: false }); // 452c56: call 0x7e4920
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 452c5b: add esp, 8
        R.m.w16(((R.esi + 0x20e) | 0) >>> 0, 0x0); // 452c5e: mov word ptr [esi + 0x20e], 0
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x1); // 452c67: mov dword ptr [esp + 0x18], 1
        pc = 0x452c73; continue; // 452c6f: jmp 0x452c73
      case 0x452c71:
        R.fpop(); // 452c71: fstp st(0)
        pc = 0x452c73; continue;
      case 0x452c73:
        R.ebx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 452c73: mov ebx, dword ptr [esp + 0x228]
        pc = 0x452c7a; continue;
      case 0x452c7a:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 452c7a: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 452c7e: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 452c82: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 452c85: dec eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 452c86: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 452c8a: mov dword ptr [esp + 0x14], eax
        if (!R.zf) { pc = 0x452b77; continue; } // 452c8e: jne 0x452b77
        pc = 0x452c94; continue;
      case 0x452c94:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 452c94: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.pop()) | 0; // 452c98: pop ebp
        R.edi = (R.pop()) | 0; // 452c99: pop edi
        R.esi = (R.pop()) | 0; // 452c9a: pop esi
        R.ebx = (R.pop()) | 0; // 452c9b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x214, 32)) | 0; // 452c9c: add esp, 0x214
        return R.ret(1); // 452ca2: ret 4
      default: throw new Error(`f_452a90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
