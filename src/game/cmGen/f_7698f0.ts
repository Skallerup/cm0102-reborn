// 0x7698f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a4dc0=4tc, 5e8290=9, 8afa40=4tc, 8afd90=0t, 8aff50=1tc, 8affb0=134t, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7698f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7698f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7698f0:
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 7698f0: sub esp, 0x218
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 7698f6: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7698fd: mov ecx, dword ptr [0xadadfc]
        R.push((R.esi >>> 0)); // 769903: push esi
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, 0x3f28f5c3); // 769904: mov dword ptr [esp + 4], 0x3f28f5c3
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 76990c: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76990f: test eax, eax
        if (R.zf) { pc = 0x769a7b; continue; } // 769911: je 0x769a7b
        pc = 0x769917; continue;
      case 0x769917:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0x1, 8); // 769917: cmp byte ptr [eax + 0x43], 1
        if (R.zf) { pc = 0x769a7b; continue; } // 76991b: je 0x769a7b
        pc = 0x769921; continue;
      case 0x769921:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0xa7) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 769921: mov si, word ptr [eax + 0xa7]
        R.sub(((R.esi >>> 0) & 0xffff), 0xffff, 16); // 769928: cmp si, -1
        if (!R.zf) { pc = 0x769939; continue; } // 76992c: jne 0x769939
        pc = 0x76992e; continue;
      case 0x76992e:
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.eax + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 76992e: mov si, word ptr [eax + 0x3e]
        R.esi = ((R.esi & 0xffff0000) | (((R.incdec(((R.esi >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 769932: dec si
        { const p = BigInt(((R.m.u16(((R.eax + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.esi >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.esi = ((R.esi & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 769934: imul si, word ptr [eax + 0x3c]
        pc = 0x769939; continue;
      case 0x769939:
        R.ecx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 769939: mov ecx, dword ptr [eax + 8]
        R.push(0xffffffff); // 76993c: push -1
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 76993e: lea edx, [esp + 0x10]
        R.push(0xffffffff); // 769942: push -1
        R.push((R.edx >>> 0)); // 769944: push edx
        R.push(0x11); // 769945: push 0x11
        R.call(0x4a4dc0, { n: 4, thisEcx: true, calleeClean: true }); // 769947: call 0x4a4dc0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 76994c: mov dword ptr [esp + 0x10], eax
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 769950: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 769954: test eax, eax
        if (R.zf) { pc = 0x769ade; continue; } // 769956: je 0x769ade
        pc = 0x76995c; continue;
      case 0x76995c:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 76995c: mov ecx, dword ptr [0xadadfc]
        R.edx = ((R.edx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 769962: mov dl, 3
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 769964: test ecx, ecx
        if (R.zf) { pc = 0x769982; continue; } // 769966: je 0x769982
        pc = 0x769968; continue;
      case 0x769968:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 769968: mov eax, dword ptr [esp + 0x224]
        R.eax = (R.m.u32(((R.eax + 0x9) | 0) >>> 0)) | 0; // 76996f: mov eax, dword ptr [eax + 9]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 769972: test eax, eax
        if (R.zf) { pc = 0x769982; continue; } // 769974: je 0x769982
        pc = 0x769976; continue;
      case 0x769976:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 769976: mov eax, dword ptr [eax]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 769978: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76997b: test eax, eax
        if (R.zf) { pc = 0x769982; continue; } // 76997d: je 0x769982
        pc = 0x76997f; continue;
      case 0x76997f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76997f: mov dl, byte ptr [eax + 0x49]
        pc = 0x769982; continue;
      case 0x769982:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 769982: mov ecx, dword ptr [esp + 0x224]
        R.push((R.ebx >>> 0)); // 769989: push ebx
        R.push((R.ebp >>> 0)); // 76998a: push ebp
        R.push((R.edi >>> 0)); // 76998b: push edi
        R.m.w8(((R.ecx + 0x253) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 76998c: mov byte ptr [ecx + 0x253], dl
        R.call(0x8afd90, { n: 0, thisEcx: true, calleeClean: false }); // 769992: call 0x8afd90
        R.ecx = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 769997: movsx ecx, si
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76999a: mov ebx, dword ptr [esp + 0x18]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 76999e: mov dword ptr [esp + 0x14], ecx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 7699a2: fild dword ptr [esp + 0x14]
        R.m.wf32(((R.esp + 0x14) | 0) >>> 0, R.st[0]); R.fpop(); // 7699a6: fstp dword ptr [esp + 0x14]
        pc = 0x7699aa; continue;
      case 0x7699aa:
        R.fpush(R.f32(((R.esp + 0x14) | 0))); // 7699aa: fld dword ptr [esp + 0x14]
        R.st[0] = R.st[0] * R.f32(((R.esp + 0x10) | 0)); // 7699ae: fmul dword ptr [esp + 0x10]
        R.ftol(); // 7699b2: call 0x945640
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7699b7: xor ebp, ebp
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7699b9: test ebx, ebx
        if (R.cLE) { pc = 0x769a25; continue; } // 7699bb: jle 0x769a25
        pc = 0x7699bd; continue;
      case 0x7699bd:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7699bd: mov edx, dword ptr [esp + 0x1c]
        R.edi = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7699c1: movsx edi, ax
        R.esi = (((R.edx + 0xd) | 0)) | 0; // 7699c4: lea esi, [edx + 0xd]
        pc = 0x7699c7; continue;
      case 0x7699c7:
        R.eax = (R.m.u32(((R.esi + -0x9) | 0) >>> 0)) | 0; // 7699c7: mov eax, dword ptr [esi - 9]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7699ca: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7699cd: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7699d0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7699d3: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7699d8: lea ecx, [eax + edx*2]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7699db: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7699dd: mov al, byte ptr [esi - 1]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7699e0: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7699e2: mov dl, byte ptr [esi]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7699e4: mov dword ptr [esp + 0x24], eax
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 7699e8: sub eax, edx
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 7699ea: cmp eax, edi
        if (R.cLE) { pc = 0x769a1d; continue; } // 7699ec: jle 0x769a1d
        pc = 0x7699ee; continue;
      case 0x7699ee:
        R.eax = (((R.m.u16(((R.esi + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 7699ee: movsx eax, word ptr [esi + 0xd]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7699f2: mov dword ptr [esp + 0x20], eax
        R.edx = (R.m.u32(((R.ecx + 0x39) | 0) >>> 0)) | 0; // 7699f6: mov edx, dword ptr [ecx + 0x39]
        R.fpush(R.m.s32(((R.esp + 0x20) | 0) >>> 0)); // 7699f9: fild dword ptr [esp + 0x20]
        R.push(0x0); // 7699fd: push 0
        R.push((R.ecx >>> 0)); // 7699ff: push ecx
        R.st[0] = R.st[0] / R.m.s32(((R.esp + 0x2c) | 0) >>> 0); // 769a00: fidiv dword ptr [esp + 0x2c]
        R.m.wf32(((R.esp) | 0) >>> 0, R.st[0]); R.fpop(); // 769a04: fstp dword ptr [esp]
        R.push((R.edx >>> 0)); // 769a07: push edx
        R.push((R.ecx >>> 0)); // 769a08: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 769a09: mov ecx, dword ptr [esp + 0x240]
        R.call(0x8afa40, { n: 4, thisEcx: true, calleeClean: true }); // 769a10: call 0x8afa40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 769a15: test eax, eax
        if (!R.zf) { pc = 0x769a44; continue; } // 769a17: jne 0x769a44
        pc = 0x769a19; continue;
      case 0x769a19:
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 769a19: mov ebx, dword ptr [esp + 0x18]
        pc = 0x769a1d; continue;
      case 0x769a1d:
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 769a1d: inc ebp
        R.esi = (R.add((R.esi >>> 0), 0x2d, 32)) | 0; // 769a1e: add esi, 0x2d
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 769a21: cmp ebp, ebx
        if (R.cL) { pc = 0x7699c7; continue; } // 769a23: jl 0x7699c7
        pc = 0x769a25; continue;
      case 0x769a25:
        R.fpush(R.f32(((R.esp + 0x10) | 0))); // 769a25: fld dword ptr [esp + 0x10]
        R.st[0] = R.st[0] - 0.1; // 769a29: fsub qword ptr [0x967880]
        R.m.wf32(((R.esp + 0x10) | 0) >>> 0, R.st[0]); // 769a2f: fst dword ptr [esp + 0x10]
        R.fcom(R.st[0], 0.0); R.fpop(); // 769a33: fcomp qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 769a39: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 769a3b: test ah, 0x41
        if (R.zf) { pc = 0x7699aa; continue; } // 769a3e: je 0x7699aa
        pc = 0x769a44; continue;
      case 0x769a44:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 769a44: mov eax, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 769a48: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 769a49: call 0x9452ca
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 769a4e: mov cx, word ptr [0xae2c92]
        R.esi = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 769a55: mov esi, dword ptr [esp + 0x234]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 769a5c: add esp, 4
        R.push((R.ecx >>> 0)); // 769a5f: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 769a60: mov ecx, esi
        R.call(0x8aff50, { n: 1, thisEcx: true, calleeClean: true }); // 769a62: call 0x8aff50
        R.ecx = ((R.esi >>> 0)) | 0; // 769a67: mov ecx, esi
        R.call(0x8affb0, { n: 134, thisEcx: true, calleeClean: false }); // 769a69: call 0x8affb0
        R.edi = (R.pop()) | 0; // 769a6e: pop edi
        R.ebp = (R.pop()) | 0; // 769a6f: pop ebp
        R.ebx = (R.pop()) | 0; // 769a70: pop ebx
        R.esi = (R.pop()) | 0; // 769a71: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 769a72: add esp, 0x218
        return R.ret(2); // 769a78: ret 8
      case 0x769a7b:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 769a7b: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 769a7f: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 769a86: push edx
        R.push((R.eax >>> 0)); // 769a87: push eax
        R.push(0x0); // 769a88: push 0
        R.push(0x0); // 769a8a: push 0
        R.push(0xa5b26c); // 769a8c: push 0xa5b26c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 769a91: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 769a96: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 769a99: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 769a9d: lea edx, [esp + 0x11c]
        R.push(0x658); // 769aa4: push 0x658
        R.push((R.ecx >>> 0)); // 769aa9: push ecx
        R.push((R.edx >>> 0)); // 769aaa: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 769aab: call 0x90d130
        R.push((R.eax >>> 0)); // 769ab0: push eax
        R.push(0x9870e8); // 769ab1: push 0x9870e8
        R.push(0xae24d0); // 769ab6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 769abb: call 0x944c9f
        R.push(0x0); // 769ac0: push 0
        R.push(0xae24d0); // 769ac2: push 0xae24d0
        R.push(0x9870e0); // 769ac7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 769acc: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 769ad1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 769ad4: mov dword ptr [0xb67a34], 0
        pc = 0x769ade; continue;
      case 0x769ade:
        R.esi = (R.pop()) | 0; // 769ade: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x218, 32)) | 0; // 769adf: add esp, 0x218
        return R.ret(2); // 769ae5: ret 8
      default: throw new Error(`f_7698f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
