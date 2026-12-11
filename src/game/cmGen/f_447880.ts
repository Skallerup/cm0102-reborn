// 0x447880 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 448110=1tc, 448170=1tc, 448230=1tc, 448260=0t, 448490=1tc, 4484d0=1tc, 448500=1tc, 448530=1tc, 448550=1tc, 4485b0=1tc, 449590=3c, 452710=2tc, 4528d0=2tc, 452a90=1c, 452cb0=2tc, 452da0=2tc, 452fe0=1, 453120=4, 4a1fb0=1tc, 53b900=1, 58e340=3tc, 5a53c0=422, 5e8290=9, 600a50=5, 669360=1, 669950=1t, 77bbe0=2tc, 7861e0=2c, 7875e0=1c, 86dc30=4tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_447880(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x447880;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x447880:
        R.push(0xffffffff); // 447880: push -1
        R.push(0x955203); // 447882: push 0x955203
        R.eax = (0) | 0; // 447887: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 44788d: push eax
        /* fs */ // 44788e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x68c, 32)) | 0; // 447895: sub esp, 0x68c
        R.push((R.ebx >>> 0)); // 44789b: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 44789c: mov ebx, ecx
        R.push((R.edi >>> 0)); // 44789e: push edi
        R.ecx = (((R.esp + 0x26) | 0)) | 0; // 44789f: lea ecx, [esp + 0x26]
        R.call(0x448260, { n: 0, thisEcx: true, calleeClean: false }); // 4478a3: call 0x448260
        R.eax = (R.m.u32(((R.esp + 0x6a4) | 0) >>> 0)) | 0; // 4478a8: mov eax, dword ptr [esp + 0x6a4]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4478af: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4478b1: cmp eax, edi
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, (R.edi >>> 0)); // 4478b3: mov dword ptr [esp + 0x69c], edi
        if (!R.zf) { pc = 0x447939; continue; } // 4478ba: jne 0x447939
        pc = 0x4478bc; continue;
      case 0x4478bc:
        R.eax = (((R.esp + 0x594) | 0)) | 0; // 4478bc: lea eax, [esp + 0x594]
        R.ecx = (((R.esp + 0x494) | 0)) | 0; // 4478c3: lea ecx, [esp + 0x494]
        R.push((R.eax >>> 0)); // 4478ca: push eax
        R.push((R.ecx >>> 0)); // 4478cb: push ecx
        R.push((R.edi >>> 0)); // 4478cc: push edi
        R.push((R.edi >>> 0)); // 4478cd: push edi
        R.push(0x98b6a0); // 4478ce: push 0x98b6a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4478d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4478d8: add esp, 0x14
        R.edx = (((R.esp + 0x594) | 0)) | 0; // 4478db: lea edx, [esp + 0x594]
        R.eax = (((R.esp + 0x494) | 0)) | 0; // 4478e2: lea eax, [esp + 0x494]
        R.push(0x58f); // 4478e9: push 0x58f
        R.push((R.edx >>> 0)); // 4478ee: push edx
        R.push((R.eax >>> 0)); // 4478ef: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4478f0: call 0x90d130
        R.push((R.eax >>> 0)); // 4478f5: push eax
        R.push(0x9870e8); // 4478f6: push 0x9870e8
        R.push(0xae24d0); // 4478fb: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 447900: call 0x944c9f
        R.push((R.edi >>> 0)); // 447905: push edi
        R.push(0xae24d0); // 447906: push 0xae24d0
        R.push(0x9870e0); // 44790b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 447910: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 447915: add esp, 0x24
        R.ecx = (((R.esp + 0x26) | 0)) | 0; // 447918: lea ecx, [esp + 0x26]
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 44791c: mov dword ptr [0xb67a34], edi
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, 0xffffffff); // 447922: mov dword ptr [esp + 0x69c], 0xffffffff
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 44792d: call 0x5a53c0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 447932: xor eax, eax
        pc = 0x4480e8; continue; // 447934: jmp 0x4480e8
      case 0x447939:
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 447939: mov eax, dword ptr [0xae235c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 44793e: mov dword ptr [esp + 0x18], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 447942: cmp eax, edi
        if (R.cLE) { pc = 0x448024; continue; } // 447944: jle 0x448024
        pc = 0x44794a; continue;
      case 0x44794a:
        R.push((R.ebp >>> 0)); // 44794a: push ebp
        R.push((R.esi >>> 0)); // 44794b: push esi
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 44794c: mov dword ptr [esp + 0x18], edi
        pc = 0x447950; continue;
      case 0x447950:
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 447950: mov ecx, dword ptr [0xae23b4]
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 447956: add edi, ecx
        R.push((R.edi >>> 0)); // 447958: push edi
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 447959: call 0x669360
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 44795e: movsx eax, al
        R.ecx = (R.m.u32(((R.esp + 0x6b0) | 0) >>> 0)) | 0; // 447961: mov ecx, dword ptr [esp + 0x6b0]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 447968: add esp, 4
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 44796b: lea edx, [eax + eax*8]
        R.eax = (((R.edx * 8 + 0xb63d60) | 0)) | 0; // 44796e: lea eax, [edx*8 + 0xb63d60]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 447975: cmp eax, ecx
        if (!R.zf) { pc = 0x447ffd; continue; } // 447977: jne 0x447ffd
        pc = 0x44797d; continue;
      case 0x44797d:
        R.push(0x0); // 44797d: push 0
        R.push((R.edi >>> 0)); // 44797f: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 447980: mov ecx, ebx
        R.call(0x4528d0, { n: 2, thisEcx: true, calleeClean: true }); // 447982: call 0x4528d0
        R.push(0x0); // 447987: push 0
        R.push((R.edi >>> 0)); // 447989: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 44798a: mov ecx, ebx
        R.esi = ((R.eax >>> 0)) | 0; // 44798c: mov esi, eax
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 44798e: call 0x452710
        R.ebp = ((R.eax >>> 0)) | 0; // 447993: mov ebp, eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447995: mov eax, dword ptr [edi]
        R.edx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 447997: mov edx, dword ptr [ebx + 0x1c]
        R.push((R.edi >>> 0)); // 44799a: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 44799b: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 44799e: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 4479a1: shl ecx, 1
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4479a3: sub ecx, eax
        R.eax = (((R.edx + R.ecx * 2) | 0)) | 0; // 4479a5: lea eax, [edx + ecx*2]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4479a8: mov dword ptr [esp + 0x20], eax
        R.call(0x669950, { n: 1, thisEcx: true, calleeClean: false }); // 4479ac: call 0x669950
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4479b1: add esp, 4
        R.ecx = ((R.ebx >>> 0)) | 0; // 4479b4: mov ecx, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 4479b6: mov dword ptr [esp + 0x14], eax
        R.push(0x1); // 4479ba: push 1
        R.push((R.edi >>> 0)); // 4479bc: push edi
        R.push(0x6); // 4479bd: push 6
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 4479bf: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4479c4: test eax, eax
        if (R.zf) { pc = 0x447a80; continue; } // 4479c6: je 0x447a80
        pc = 0x4479cc; continue;
      case 0x4479cc:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4479cc: test esi, esi
        if (R.zf) { pc = 0x447a9f; continue; } // 4479ce: je 0x447a9f
        pc = 0x4479d4; continue;
      case 0x4479d4:
        R.eax = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 4479d4: mov eax, dword ptr [esi + 0x77]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 4479d7: cmp eax, -1
        if (R.cLE) { pc = 0x447a80; continue; } // 4479da: jle 0x447a80
        pc = 0x4479e0; continue;
      case 0x4479e0:
        R.ecx = (R.m.u32(((R.ebp + 0x77) | 0) >>> 0)) | 0; // 4479e0: mov ecx, dword ptr [ebp + 0x77]
        R.sub((R.ecx >>> 0), 0xffffffff, 32); // 4479e3: cmp ecx, -1
        if (R.zf) { pc = 0x4479f0; continue; } // 4479e6: je 0x4479f0
        pc = 0x4479e8; continue;
      case 0x4479e8:
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 4479e8: cmp eax, ecx
        if (R.cLE) { pc = 0x447a80; continue; } // 4479ea: jle 0x447a80
        pc = 0x4479f0; continue;
      case 0x4479f0:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 4479f0: test ebp, ebp
        if (!R.zf) { pc = 0x447a00; continue; } // 4479f2: jne 0x447a00
        pc = 0x4479f4; continue;
      case 0x4479f4:
        R.push(0x1); // 4479f4: push 1
        R.push((R.edi >>> 0)); // 4479f6: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 4479f7: mov ecx, ebx
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 4479f9: call 0x452710
        R.ebp = ((R.eax >>> 0)) | 0; // 4479fe: mov ebp, eax
        pc = 0x447a00; continue;
      case 0x447a00:
        R.edx = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 447a00: mov edx, dword ptr [esi + 0x77]
        R.ecx = (((R.ebp + 0x77) | 0)) | 0; // 447a03: lea ecx, [ebp + 0x77]
        R.push(0x0); // 447a06: push 0
        R.push(0x0); // 447a08: push 0
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 447a0a: mov dword ptr [ecx], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x7b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447a0c: mov ax, word ptr [esi + 0x7b]
        R.push(0x1); // 447a10: push 1
        R.push(0x0); // 447a12: push 0
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 447a14: mov word ptr [ecx + 4], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x24) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447a18: mov cx, word ptr [esp + 0x24]
        R.push((R.edi >>> 0)); // 447a1d: push edi
        R.m.w16(((R.ebp + 0x7b) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447a1e: mov word ptr [ebp + 0x7b], cx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 447a22: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 447a27: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447a2a: test eax, eax
        if (!R.zf) { pc = 0x447a3b; continue; } // 447a2c: jne 0x447a3b
        pc = 0x447a2e; continue;
      case 0x447a2e:
        R.push((R.edi >>> 0)); // 447a2e: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 447a2f: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 447a34: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447a37: test eax, eax
        if (R.zf) { pc = 0x447a80; continue; } // 447a39: je 0x447a80
        pc = 0x447a3b; continue;
      case 0x447a3b:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447a3b: mov edx, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.edx + 0x68) | 0) >>> 0), 0x5, 16); // 447a3f: cmp word ptr [edx + 0x68], 5
        if (R.cL) { pc = 0x447a80; continue; } // 447a44: jl 0x447a80
        pc = 0x447a46; continue;
      case 0x447a46:
        R.ecx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 447a46: mov ecx, dword ptr [ebx + 0x2c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 447a49: mov dword ptr [esp + 0x10], 0
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 447a51: test ecx, ecx
        if (R.cLE) { pc = 0x447a74; continue; } // 447a53: jle 0x447a74
        pc = 0x447a55; continue;
      case 0x447a55:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 447a55: mov eax, dword ptr [ebx + 0x24]
        pc = 0x447a58; continue;
      case 0x447a58:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447a58: mov edx, dword ptr [edi]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 447a5a: cmp dword ptr [eax], edx
        if (!R.zf) { pc = 0x447a64; continue; } // 447a5c: jne 0x447a64
        pc = 0x447a5e; continue;
      case 0x447a5e:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x6, 8); // 447a5e: cmp byte ptr [eax + 4], 6
        if (R.zf) { pc = 0x447a80; continue; } // 447a62: je 0x447a80
        pc = 0x447a64; continue;
      case 0x447a64:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 447a64: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 447a68: add eax, 6
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 447a6b: inc edx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 447a6c: cmp edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 447a6e: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x447a58; continue; } // 447a72: jl 0x447a58
        pc = 0x447a74; continue;
      case 0x447a74:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447a74: mov eax, dword ptr [edi]
        R.push(0x6); // 447a76: push 6
        R.push((R.eax >>> 0)); // 447a78: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 447a79: mov ecx, ebx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 447a7b: call 0x452cb0
        pc = 0x447a80; continue;
      case 0x447a80:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 447a80: test esi, esi
        if (R.zf) { pc = 0x447a9f; continue; } // 447a82: je 0x447a9f
        pc = 0x447a84; continue;
      case 0x447a84:
        R.fpush(R.f32(((R.esi + 0x1f1) | 0))); // 447a84: fld dword ptr [esi + 0x1f1]
        R.fcom(R.st[0], -1.0); R.fpop(); // 447a8a: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 447a90: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 447a92: test ah, 0x40
        if (R.zf) { pc = 0x447a9f; continue; } // 447a95: je 0x447a9f
        pc = 0x447a97; continue;
      case 0x447a97:
        R.push((R.edi >>> 0)); // 447a97: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 447a98: mov ecx, ebx
        R.call(0x452a90, { n: 1, thisEcx: false, calleeClean: true }); // 447a9a: call 0x452a90
        pc = 0x447a9f; continue;
      case 0x447a9f:
        R.push(0x1); // 447a9f: push 1
        R.push((R.edi >>> 0)); // 447aa1: push edi
        R.push(0x14); // 447aa2: push 0x14
        R.ecx = ((R.ebx >>> 0)) | 0; // 447aa4: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 447aa6: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447aab: test eax, eax
        if (R.zf) { pc = 0x447bee; continue; } // 447aad: je 0x447bee
        pc = 0x447ab3; continue;
      case 0x447ab3:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 447ab3: test esi, esi
        if (R.zf) { pc = 0x447bee; continue; } // 447ab5: je 0x447bee
        pc = 0x447abb; continue;
      case 0x447abb:
        R.fpush(R.f32(((R.esi + 0x1f1) | 0))); // 447abb: fld dword ptr [esi + 0x1f1]
        R.fcom(R.st[0], -1.0); R.fpop(); // 447ac1: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 447ac7: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 447ac9: test ah, 0x41
        if (!R.zf) { pc = 0x447bee; continue; } // 447acc: jne 0x447bee
        pc = 0x447ad2; continue;
      case 0x447ad2:
        R.fpush(R.f32(((R.ebp + 0x1f1) | 0))); // 447ad2: fld dword ptr [ebp + 0x1f1]
        R.fcom(R.st[0], -1.0); R.fpop(); // 447ad8: fcomp qword ptr [0x968948]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 447ade: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 447ae0: test ah, 0x40
        if (!R.zf) { pc = 0x447afc; continue; } // 447ae3: jne 0x447afc
        pc = 0x447ae5; continue;
      case 0x447ae5:
        R.fpush(R.f32(((R.esi + 0x1f1) | 0))); // 447ae5: fld dword ptr [esi + 0x1f1]
        R.fcom(R.st[0], R.f32(((R.ebp + 0x1f1) | 0))); R.fpop(); // 447aeb: fcomp dword ptr [ebp + 0x1f1]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 447af1: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 447af3: test ah, 0x41
        if (!R.zf) { pc = 0x447bee; continue; } // 447af6: jne 0x447bee
        pc = 0x447afc; continue;
      case 0x447afc:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 447afc: test ebp, ebp
        if (!R.zf) { pc = 0x447b0c; continue; } // 447afe: jne 0x447b0c
        pc = 0x447b00; continue;
      case 0x447b00:
        R.push(0x1); // 447b00: push 1
        R.push((R.edi >>> 0)); // 447b02: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 447b03: mov ecx, ebx
        R.call(0x452710, { n: 2, thisEcx: true, calleeClean: true }); // 447b05: call 0x452710
        R.ebp = ((R.eax >>> 0)) | 0; // 447b0a: mov ebp, eax
        pc = 0x447b0c; continue;
      case 0x447b0c:
        R.ecx = (R.m.u32(((R.esi + 0x1f1) | 0) >>> 0)) | 0; // 447b0c: mov ecx, dword ptr [esi + 0x1f1]
        R.m.w32(((R.ebp + 0x1f1) | 0) >>> 0, (R.ecx >>> 0)); // 447b12: mov dword ptr [ebp + 0x1f1], ecx
        R.edx = (R.m.u32(((R.esi + 0x1f5) | 0) >>> 0)) | 0; // 447b18: mov edx, dword ptr [esi + 0x1f5]
        R.m.w32(((R.ebp + 0x1f5) | 0) >>> 0, (R.edx >>> 0)); // 447b1e: mov dword ptr [ebp + 0x1f5], edx
        R.eax = (R.m.u32(((R.esi + 0x1f9) | 0) >>> 0)) | 0; // 447b24: mov eax, dword ptr [esi + 0x1f9]
        R.m.w32(((R.ebp + 0x1f9) | 0) >>> 0, (R.eax >>> 0)); // 447b2a: mov dword ptr [ebp + 0x1f9], eax
        R.ecx = (R.m.u32(((R.esi + 0x1fd) | 0) >>> 0)) | 0; // 447b30: mov ecx, dword ptr [esi + 0x1fd]
        R.m.w32(((R.ebp + 0x1fd) | 0) >>> 0, (R.ecx >>> 0)); // 447b36: mov dword ptr [ebp + 0x1fd], ecx
        R.edx = (R.m.u32(((R.esi + 0x201) | 0) >>> 0)) | 0; // 447b3c: mov edx, dword ptr [esi + 0x201]
        R.eax = (((R.esi + 0x205) | 0)) | 0; // 447b42: lea eax, [esi + 0x205]
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 447b48: lea ecx, [esp + 0x24]
        R.push((R.eax >>> 0)); // 447b4c: push eax
        R.push((R.ecx >>> 0)); // 447b4d: push ecx
        R.ecx = (((R.ebp + 0x205) | 0)) | 0; // 447b4e: lea ecx, [ebp + 0x205]
        R.m.w32(((R.ebp + 0x201) | 0) >>> 0, (R.edx >>> 0)); // 447b54: mov dword ptr [ebp + 0x201], edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 447b5a: call 0x417c10
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x20d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447b5f: mov dl, byte ptr [esi + 0x20d]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447b65: mov cx, word ptr [esp + 0x14]
        R.push(0x0); // 447b6a: push 0
        R.m.w8(((R.ebp + 0x20d) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447b6c: mov byte ptr [ebp + 0x20d], dl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x20e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447b72: mov ax, word ptr [esi + 0x20e]
        R.push(0x0); // 447b79: push 0
        R.push(0x1); // 447b7b: push 1
        R.push(0x0); // 447b7d: push 0
        R.m.w16(((R.ebp + 0x20e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 447b7f: mov word ptr [ebp + 0x20e], ax
        R.push((R.edi >>> 0)); // 447b86: push edi
        R.m.w16(((R.ebp + 0x20e) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447b87: mov word ptr [ebp + 0x20e], cx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 447b8e: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 447b93: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447b96: test eax, eax
        if (!R.zf) { pc = 0x447ba7; continue; } // 447b98: jne 0x447ba7
        pc = 0x447b9a; continue;
      case 0x447b9a:
        R.push((R.edi >>> 0)); // 447b9a: push edi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 447b9b: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 447ba0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447ba3: test eax, eax
        if (R.zf) { pc = 0x447bee; continue; } // 447ba5: je 0x447bee
        pc = 0x447ba7; continue;
      case 0x447ba7:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447ba7: mov ebp, dword ptr [esp + 0x1c]
        R.sub(R.m.u16(((R.ebp + 0x68) | 0) >>> 0), 0x5, 16); // 447bab: cmp word ptr [ebp + 0x68], 5
        if (R.cL) { pc = 0x447bf2; continue; } // 447bb0: jl 0x447bf2
        pc = 0x447bb2; continue;
      case 0x447bb2:
        R.ecx = (R.m.u32(((R.ebx + 0x2c) | 0) >>> 0)) | 0; // 447bb2: mov ecx, dword ptr [ebx + 0x2c]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 447bb5: mov dword ptr [esp + 0x10], 0
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 447bbd: test ecx, ecx
        if (R.cLE) { pc = 0x447be0; continue; } // 447bbf: jle 0x447be0
        pc = 0x447bc1; continue;
      case 0x447bc1:
        R.eax = (R.m.u32(((R.ebx + 0x24) | 0) >>> 0)) | 0; // 447bc1: mov eax, dword ptr [ebx + 0x24]
        pc = 0x447bc4; continue;
      case 0x447bc4:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447bc4: mov edx, dword ptr [edi]
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edx >>> 0), 32); // 447bc6: cmp dword ptr [eax], edx
        if (!R.zf) { pc = 0x447bd0; continue; } // 447bc8: jne 0x447bd0
        pc = 0x447bca; continue;
      case 0x447bca:
        R.sub(R.m.u8(((R.eax + 0x4) | 0) >>> 0), 0x14, 8); // 447bca: cmp byte ptr [eax + 4], 0x14
        if (R.zf) { pc = 0x447bf2; continue; } // 447bce: je 0x447bf2
        pc = 0x447bd0; continue;
      case 0x447bd0:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 447bd0: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 447bd4: add eax, 6
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 447bd7: inc edx
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 447bd8: cmp edx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 447bda: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x447bc4; continue; } // 447bde: jl 0x447bc4
        pc = 0x447be0; continue;
      case 0x447be0:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447be0: mov edx, dword ptr [edi]
        R.push(0x14); // 447be2: push 0x14
        R.push((R.edx >>> 0)); // 447be4: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 447be5: mov ecx, ebx
        R.call(0x452cb0, { n: 2, thisEcx: true, calleeClean: true }); // 447be7: call 0x452cb0
        pc = 0x447bf2; continue; // 447bec: jmp 0x447bf2
      case 0x447bee:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 447bee: mov ebp, dword ptr [esp + 0x1c]
        pc = 0x447bf2; continue;
      case 0x447bf2:
        R.push(0x2); // 447bf2: push 2
        R.push((R.edi >>> 0)); // 447bf4: push edi
        R.push(0x20); // 447bf5: push 0x20
        R.ecx = ((R.ebx >>> 0)) | 0; // 447bf7: mov ecx, ebx
        R.call(0x449590, { n: 3, thisEcx: false, calleeClean: true }); // 447bf9: call 0x449590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447bfe: test eax, eax
        if (R.zf) { pc = 0x447cb2; continue; } // 447c00: je 0x447cb2
        pc = 0x447c06; continue;
      case 0x447c06:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 447c06: xor eax, eax
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 447c08: cmp esi, eax
        if (R.zf) { pc = 0x447fe2; continue; } // 447c0a: je 0x447fe2
        pc = 0x447c10; continue;
      case 0x447c10:
        R.push((R.esi >>> 0)); // 447c10: push esi
        R.push((R.edi >>> 0)); // 447c11: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 447c12: mov ecx, ebx
        R.call(0x452da0, { n: 2, thisEcx: true, calleeClean: true }); // 447c14: call 0x452da0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447c19: test eax, eax
        if (R.zf) { pc = 0x447cb2; continue; } // 447c1b: je 0x447cb2
        pc = 0x447c21; continue;
      case 0x447c21:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 447c21: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 447c27: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 447c28: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 447c2d: test eax, eax
        if (R.zf) { pc = 0x447c7e; continue; } // 447c2f: je 0x447c7e
        pc = 0x447c31; continue;
      case 0x447c31:
        R.push(0x0); // 447c31: push 0
        R.push(0x3e8); // 447c33: push 0x3e8
        R.ecx = (((R.esp + 0x3c4) | 0)) | 0; // 447c38: lea ecx, [esp + 0x3c4]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 447c3f: call 0x77bbe0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 447c44: mov ecx, dword ptr [edi]
        R.eax = (((R.esp + 0x3bc) | 0)) | 0; // 447c46: lea eax, [esp + 0x3bc]
        R.push((R.eax >>> 0)); // 447c4d: push eax
        R.push(0x20); // 447c4e: push 0x20
        R.push((R.esi >>> 0)); // 447c50: push esi
        R.push((R.ecx >>> 0)); // 447c51: push ecx
        R.m.w8(((R.esp + 0x6b4) | 0) >>> 0, 0x1); // 447c52: mov byte ptr [esp + 0x6b4], 1
        R.call(0x453120, { n: 4, thisEcx: false, calleeClean: false }); // 447c5a: call 0x453120
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 447c5f: mov ecx, dword ptr [0xb7431c]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 447c65: add esp, 0x10
        R.edx = (((R.esp + 0x3bc) | 0)) | 0; // 447c68: lea edx, [esp + 0x3bc]
        R.push((R.edi >>> 0)); // 447c6f: push edi
        R.push((R.edx >>> 0)); // 447c70: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 447c71: call 0x7861e0
        R.m.w8(((R.esp + 0x6a4) | 0) >>> 0, 0x0); // 447c76: mov byte ptr [esp + 0x6a4], 0
        pc = 0x447c7e; continue;
      case 0x447c7e:
        R.eax = (R.m.u32(((R.esp + 0x6ac) | 0) >>> 0)) | 0; // 447c7e: mov eax, dword ptr [esp + 0x6ac]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 447c85: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x17) | 0) >>> 0)) | 0; // 447c89: mov ecx, dword ptr [eax + 0x17]
        R.eax = (R.m.u32(((R.esi + 0x37d) | 0) >>> 0)) | 0; // 447c8c: mov eax, dword ptr [esi + 0x37d]
        R.push((R.ecx >>> 0)); // 447c92: push ecx
        R.push((R.edx >>> 0)); // 447c93: push edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 447c94: lea ecx, [eax + eax*4]
        R.push((R.edi >>> 0)); // 447c97: push edi
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 447c98: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 447c9b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 447c9e: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 447ca3: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 447ca6: push ecx
        R.ecx = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 447ca7: mov ecx, dword ptr [0xdd7f00]
        R.call(0x86dc30, { n: 4, thisEcx: true, calleeClean: true }); // 447cad: call 0x86dc30
        pc = 0x447cb2; continue;
      case 0x447cb2:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 447cb2: test esi, esi
        if (R.zf) { pc = 0x447fe0; continue; } // 447cb4: je 0x447fe0
        pc = 0x447cba; continue;
      case 0x447cba:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447cba: mov dx, word ptr [esp + 0x14]
        R.eax = ((R.esi >>> 0)) | 0; // 447cbf: mov eax, esi
        R.m.w16(((R.esp + 0x2c) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 447cc1: mov word ptr [esp + 0x2c], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 447cc6: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x2e) | 0) >>> 0, (R.ecx >>> 0)); // 447cc8: mov dword ptr [esp + 0x2e], ecx
        R.ecx = (((R.esi + 0x7) | 0)) | 0; // 447ccc: lea ecx, [esi + 7]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447ccf: mov dx, word ptr [eax + 4]
        R.m.w16(((R.esp + 0x32) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 447cd3: mov word ptr [esp + 0x32], dx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447cd8: mov al, byte ptr [eax + 6]
        R.m.w8(((R.esp + 0x34) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 447cdb: mov byte ptr [esp + 0x34], al
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 447cdf: mov edx, dword ptr [ecx]
        R.m.w32(((R.esp + 0x35) | 0) >>> 0, (R.edx >>> 0)); // 447ce1: mov dword ptr [esp + 0x35], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447ce5: mov ax, word ptr [ecx + 4]
        R.m.w16(((R.esp + 0x39) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 447ce9: mov word ptr [esp + 0x39], ax
        R.eax = (((R.esi + 0x12) | 0)) | 0; // 447cee: lea eax, [esi + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447cf1: mov cl, byte ptr [ecx + 6]
        R.push((R.eax >>> 0)); // 447cf4: push eax
        R.m.w8(((R.esp + 0x3f) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 447cf5: mov byte ptr [esp + 0x3f], cl
        R.edx = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 447cf9: mov edx, dword ptr [esi + 0xe]
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 447cfc: lea ecx, [esp + 0x44]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.edx >>> 0)); // 447d00: mov dword ptr [esp + 0x40], edx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d04: call 0x448110
        R.ecx = (R.m.u32(((R.esi + 0x31) | 0) >>> 0)) | 0; // 447d09: mov ecx, dword ptr [esi + 0x31]
        R.edx = (((R.esi + 0x35) | 0)) | 0; // 447d0c: lea edx, [esi + 0x35]
        R.m.w32(((R.esp + 0x5f) | 0) >>> 0, (R.ecx >>> 0)); // 447d0f: mov dword ptr [esp + 0x5f], ecx
        R.push((R.edx >>> 0)); // 447d13: push edx
        R.ecx = (((R.esp + 0x67) | 0)) | 0; // 447d14: lea ecx, [esp + 0x67]
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d18: call 0x448110
        R.eax = (R.m.u32(((R.esi + 0x54) | 0) >>> 0)) | 0; // 447d1d: mov eax, dword ptr [esi + 0x54]
        R.ecx = (((R.esi + 0x58) | 0)) | 0; // 447d20: lea ecx, [esi + 0x58]
        R.push((R.ecx >>> 0)); // 447d23: push ecx
        R.ecx = (((R.esp + 0x8a) | 0)) | 0; // 447d24: lea ecx, [esp + 0x8a]
        R.m.w32(((R.esp + 0x86) | 0) >>> 0, (R.eax >>> 0)); // 447d2b: mov dword ptr [esp + 0x86], eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d32: call 0x448110
        R.edx = (((R.esi + 0x77) | 0)) | 0; // 447d37: lea edx, [esi + 0x77]
        R.eax = (R.m.u32(((R.esi + 0x77) | 0) >>> 0)) | 0; // 447d3a: mov eax, dword ptr [esi + 0x77]
        R.m.w32(((R.esp + 0xa5) | 0) >>> 0, (R.eax >>> 0)); // 447d3d: mov dword ptr [esp + 0xa5], eax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447d44: mov cx, word ptr [edx + 4]
        R.edx = (((R.esi + 0x7d) | 0)) | 0; // 447d48: lea edx, [esi + 0x7d]
        R.m.w16(((R.esp + 0xa9) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447d4b: mov word ptr [esp + 0xa9], cx
        R.push((R.edx >>> 0)); // 447d53: push edx
        R.ecx = (((R.esp + 0xaf) | 0)) | 0; // 447d54: lea ecx, [esp + 0xaf]
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d5b: call 0x448110
        R.eax = (((R.esi + 0x9c) | 0)) | 0; // 447d60: lea eax, [esi + 0x9c]
        R.ecx = (((R.esp + 0xca) | 0)) | 0; // 447d66: lea ecx, [esp + 0xca]
        R.push((R.eax >>> 0)); // 447d6d: push eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d6e: call 0x448110
        R.ecx = (((R.esi + 0xbb) | 0)) | 0; // 447d73: lea ecx, [esi + 0xbb]
        R.push((R.ecx >>> 0)); // 447d79: push ecx
        R.ecx = (((R.esp + 0xed) | 0)) | 0; // 447d7a: lea ecx, [esp + 0xed]
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d81: call 0x448110
        R.edx = (((R.esi + 0xda) | 0)) | 0; // 447d86: lea edx, [esi + 0xda]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 447d8c: lea ecx, [esp + 0x108]
        R.push((R.edx >>> 0)); // 447d93: push edx
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447d94: call 0x448110
        R.eax = (((R.esi + 0xf9) | 0)) | 0; // 447d99: lea eax, [esi + 0xf9]
        R.ecx = (((R.esp + 0x127) | 0)) | 0; // 447d9f: lea ecx, [esp + 0x127]
        R.push((R.eax >>> 0)); // 447da6: push eax
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447da7: call 0x448110
        R.ecx = (((R.esi + 0x118) | 0)) | 0; // 447dac: lea ecx, [esi + 0x118]
        R.push((R.ecx >>> 0)); // 447db2: push ecx
        R.ecx = (((R.esp + 0x14a) | 0)) | 0; // 447db3: lea ecx, [esp + 0x14a]
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 447dba: call 0x448170
        R.edx = (((R.esi + 0x12c) | 0)) | 0; // 447dbf: lea edx, [esi + 0x12c]
        R.ecx = (((R.esp + 0x15a) | 0)) | 0; // 447dc5: lea ecx, [esp + 0x15a]
        R.push((R.edx >>> 0)); // 447dcc: push edx
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 447dcd: call 0x448170
        R.eax = (((R.esi + 0x140) | 0)) | 0; // 447dd2: lea eax, [esi + 0x140]
        R.ecx = (((R.esp + 0x16e) | 0)) | 0; // 447dd8: lea ecx, [esp + 0x16e]
        R.push((R.eax >>> 0)); // 447ddf: push eax
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 447de0: call 0x448170
        R.ecx = (((R.esi + 0x154) | 0)) | 0; // 447de5: lea ecx, [esi + 0x154]
        R.push((R.ecx >>> 0)); // 447deb: push ecx
        R.ecx = (((R.esp + 0x186) | 0)) | 0; // 447dec: lea ecx, [esp + 0x186]
        R.call(0x448170, { n: 1, thisEcx: true, calleeClean: true }); // 447df3: call 0x448170
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x168) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447df8: mov dl, byte ptr [esi + 0x168]
        R.eax = (((R.esi + 0x169) | 0)) | 0; // 447dfe: lea eax, [esi + 0x169]
        R.push((R.eax >>> 0)); // 447e04: push eax
        R.ecx = (((R.esp + 0x19b) | 0)) | 0; // 447e05: lea ecx, [esp + 0x19b]
        R.m.w8(((R.esp + 0x19a) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447e0c: mov byte ptr [esp + 0x19a], dl
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 447e13: call 0x448490
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x181) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447e18: mov cx, word ptr [esi + 0x181]
        R.eax = (((R.esi + 0x184) | 0)) | 0; // 447e1f: lea eax, [esi + 0x184]
        R.m.w16(((R.esp + 0x1af) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447e25: mov word ptr [esp + 0x1af], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x183) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447e2d: mov dl, byte ptr [esi + 0x183]
        R.push((R.eax >>> 0)); // 447e33: push eax
        R.ecx = (((R.esp + 0x1b6) | 0)) | 0; // 447e34: lea ecx, [esp + 0x1b6]
        R.m.w8(((R.esp + 0x1b5) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447e3b: mov byte ptr [esp + 0x1b5], dl
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 447e42: call 0x448490
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x19c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447e47: mov cx, word ptr [esi + 0x19c]
        R.eax = (((R.esi + 0x19f) | 0)) | 0; // 447e4e: lea eax, [esi + 0x19f]
        R.m.w16(((R.esp + 0x1ca) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447e54: mov word ptr [esp + 0x1ca], cx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447e5c: mov dl, byte ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 447e62: push eax
        R.ecx = (((R.esp + 0x1d1) | 0)) | 0; // 447e63: lea ecx, [esp + 0x1d1]
        R.m.w8(((R.esp + 0x1d0) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447e6a: mov byte ptr [esp + 0x1d0], dl
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 447e71: call 0x448490
        R.ecx = (((R.esi + 0x1b7) | 0)) | 0; // 447e76: lea ecx, [esi + 0x1b7]
        R.push((R.ecx >>> 0)); // 447e7c: push ecx
        R.ecx = (((R.esp + 0x1e9) | 0)) | 0; // 447e7d: lea ecx, [esp + 0x1e9]
        R.call(0x448110, { n: 1, thisEcx: true, calleeClean: true }); // 447e84: call 0x448110
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 447e89: mov dl, byte ptr [esi + 0x1d6]
        R.eax = (((R.esi + 0x1d7) | 0)) | 0; // 447e8f: lea eax, [esi + 0x1d7]
        R.push((R.eax >>> 0)); // 447e95: push eax
        R.ecx = (((R.esp + 0x209) | 0)) | 0; // 447e96: lea ecx, [esp + 0x209]
        R.m.w8(((R.esp + 0x208) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 447e9d: mov byte ptr [esp + 0x208], dl
        R.call(0x448490, { n: 1, thisEcx: true, calleeClean: true }); // 447ea4: call 0x448490
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x1ef) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447ea9: mov cx, word ptr [esi + 0x1ef]
        R.edx = (((R.esi + 0x1f1) | 0)) | 0; // 447eb0: lea edx, [esi + 0x1f1]
        R.m.w16(((R.esp + 0x21d) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 447eb6: mov word ptr [esp + 0x21d], cx
        R.push((R.edx >>> 0)); // 447ebe: push edx
        R.ecx = (((R.esp + 0x223) | 0)) | 0; // 447ebf: lea ecx, [esp + 0x223]
        R.call(0x448230, { n: 1, thisEcx: true, calleeClean: true }); // 447ec6: call 0x448230
        R.eax = (((R.esi + 0x210) | 0)) | 0; // 447ecb: lea eax, [esi + 0x210]
        R.ecx = (((R.esp + 0x23e) | 0)) | 0; // 447ed1: lea ecx, [esp + 0x23e]
        R.push((R.eax >>> 0)); // 447ed8: push eax
        R.call(0x4484d0, { n: 1, thisEcx: true, calleeClean: true }); // 447ed9: call 0x4484d0
        R.ecx = (((R.esi + 0x22b) | 0)) | 0; // 447ede: lea ecx, [esi + 0x22b]
        R.push((R.ecx >>> 0)); // 447ee4: push ecx
        R.ecx = (((R.esp + 0x25d) | 0)) | 0; // 447ee5: lea ecx, [esp + 0x25d]
        R.call(0x448500, { n: 1, thisEcx: true, calleeClean: true }); // 447eec: call 0x448500
        R.edx = (((R.esi + 0x247) | 0)) | 0; // 447ef1: lea edx, [esi + 0x247]
        R.ecx = (((R.esp + 0x275) | 0)) | 0; // 447ef7: lea ecx, [esp + 0x275]
        R.push((R.edx >>> 0)); // 447efe: push edx
        R.call(0x448530, { n: 1, thisEcx: true, calleeClean: true }); // 447eff: call 0x448530
        R.eax = (((R.esi + 0x261) | 0)) | 0; // 447f04: lea eax, [esi + 0x261]
        R.ecx = (((R.esp + 0x28f) | 0)) | 0; // 447f0a: lea ecx, [esp + 0x28f]
        R.push((R.eax >>> 0)); // 447f11: push eax
        R.call(0x448530, { n: 1, thisEcx: true, calleeClean: true }); // 447f12: call 0x448530
        R.ecx = (((R.esi + 0x27b) | 0)) | 0; // 447f17: lea ecx, [esi + 0x27b]
        R.push((R.ecx >>> 0)); // 447f1d: push ecx
        R.ecx = (((R.esp + 0x2ad) | 0)) | 0; // 447f1e: lea ecx, [esp + 0x2ad]
        R.call(0x4a1fb0, { n: 1, thisEcx: true, calleeClean: true }); // 447f25: call 0x4a1fb0
        R.edx = (((R.esi + 0x2ba) | 0)) | 0; // 447f2a: lea edx, [esi + 0x2ba]
        R.ecx = (((R.esp + 0x2e8) | 0)) | 0; // 447f30: lea ecx, [esp + 0x2e8]
        R.push((R.edx >>> 0)); // 447f37: push edx
        R.call(0x4a1fb0, { n: 1, thisEcx: true, calleeClean: true }); // 447f38: call 0x4a1fb0
        R.eax = (((R.esi + 0x2f9) | 0)) | 0; // 447f3d: lea eax, [esi + 0x2f9]
        R.ecx = (((R.esp + 0x327) | 0)) | 0; // 447f43: lea ecx, [esp + 0x327]
        R.push((R.eax >>> 0)); // 447f4a: push eax
        R.call(0x448530, { n: 1, thisEcx: true, calleeClean: true }); // 447f4b: call 0x448530
        R.ecx = (((R.esi + 0x313) | 0)) | 0; // 447f50: lea ecx, [esi + 0x313]
        R.push((R.ecx >>> 0)); // 447f56: push ecx
        R.ecx = (((R.esp + 0x345) | 0)) | 0; // 447f57: lea ecx, [esp + 0x345]
        R.call(0x448550, { n: 1, thisEcx: true, calleeClean: true }); // 447f5e: call 0x448550
        R.edx = (((R.esi + 0x33c) | 0)) | 0; // 447f63: lea edx, [esi + 0x33c]
        R.ecx = (((R.esp + 0x36a) | 0)) | 0; // 447f69: lea ecx, [esp + 0x36a]
        R.push((R.edx >>> 0)); // 447f70: push edx
        R.call(0x448550, { n: 1, thisEcx: true, calleeClean: true }); // 447f71: call 0x448550
        R.eax = (((R.esi + 0x365) | 0)) | 0; // 447f76: lea eax, [esi + 0x365]
        R.ecx = (R.m.u32(((R.esi + 0x365) | 0) >>> 0)) | 0; // 447f7c: mov ecx, dword ptr [esi + 0x365]
        R.m.w32(((R.esp + 0x393) | 0) >>> 0, (R.ecx >>> 0)); // 447f82: mov dword ptr [esp + 0x393], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447f89: mov dx, word ptr [eax + 4]
        R.eax = (((R.esi + 0x36b) | 0)) | 0; // 447f8d: lea eax, [esi + 0x36b]
        R.m.w16(((R.esp + 0x397) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 447f93: mov word ptr [esp + 0x397], dx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 447f9b: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x399) | 0) >>> 0, (R.ecx >>> 0)); // 447f9d: mov dword ptr [esp + 0x399], ecx
        R.ecx = (((R.esp + 0x39f) | 0)) | 0; // 447fa4: lea ecx, [esp + 0x39f]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 447fab: mov dx, word ptr [eax + 4]
        R.eax = (((R.esi + 0x371) | 0)) | 0; // 447faf: lea eax, [esi + 0x371]
        R.m.w16(((R.esp + 0x39d) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 447fb5: mov word ptr [esp + 0x39d], dx
        R.push((R.eax >>> 0)); // 447fbd: push eax
        R.call(0x4485b0, { n: 1, thisEcx: true, calleeClean: true }); // 447fbe: call 0x4485b0
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 447fc3: lea ecx, [esp + 0x2c]
        R.edx = (((R.ebp + 0xc) | 0)) | 0; // 447fc7: lea edx, [ebp + 0xc]
        R.push((R.ecx >>> 0)); // 447fca: push ecx
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 447fcb: mov ecx, dword ptr [ebx]
        R.eax = (((R.ebp + 0x8) | 0)) | 0; // 447fcd: lea eax, [ebp + 8]
        R.push((R.edx >>> 0)); // 447fd0: push edx
        R.push((R.eax >>> 0)); // 447fd1: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 447fd2: call 0x58e340
        R.push((R.esi >>> 0)); // 447fd7: push esi
        R.call(0x452fe0, { n: 1, thisEcx: false, calleeClean: false }); // 447fd8: call 0x452fe0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 447fdd: add esp, 4
        pc = 0x447fe0; continue;
      case 0x447fe0:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 447fe0: xor eax, eax
        pc = 0x447fe2; continue;
      case 0x447fe2:
        R.m.w16(((R.ebp + 0x68) | 0) >>> 0, R.incdec(R.m.u16(((R.ebp + 0x68) | 0) >>> 0), 1, 16)); // 447fe2: inc word ptr [ebp + 0x68]
        R.m.w8(((R.ebp + 0x10) | 0) >>> 0, 0x0); // 447fe6: mov byte ptr [ebp + 0x10], 0
        R.m.w8(((R.ebp + 0x11) | 0) >>> 0, 0x0); // 447fea: mov byte ptr [ebp + 0x11], 0
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 447fee: mov dword ptr [ebp + 0x14], eax
        R.m.w32(((R.ebp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 447ff1: mov dword ptr [ebp + 0x18], eax
        R.m.w32(((R.ebp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 447ff4: mov dword ptr [ebp + 0x2c], eax
        R.m.w32(((R.ebp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 447ff7: mov dword ptr [ebp + 0x40], eax
        R.m.w32(((R.ebp + 0x54) | 0) >>> 0, (R.eax >>> 0)); // 447ffa: mov dword ptr [ebp + 0x54], eax
        pc = 0x447ffd; continue;
      case 0x447ffd:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 447ffd: mov eax, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 448001: mov edi, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 448005: mov ecx, dword ptr [0xae235c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 44800b: inc eax
        R.edi = (R.add((R.edi >>> 0), 0x245, 32)) | 0; // 44800c: add edi, 0x245
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 448012: cmp eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 448014: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 448018: mov dword ptr [esp + 0x18], edi
        if (R.cL) { pc = 0x447950; continue; } // 44801c: jl 0x447950
        pc = 0x448022; continue;
      case 0x448022:
        R.esi = (R.pop()) | 0; // 448022: pop esi
        R.ebp = (R.pop()) | 0; // 448023: pop ebp
        pc = 0x448024; continue;
      case 0x448024:
        R.ecx = (((R.esp + 0x26) | 0)) | 0; // 448024: lea ecx, [esp + 0x26]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 448028: mov dword ptr [esp + 0x10], ecx
        R.ecx = (((R.esp + 0x362) | 0)) | 0; // 44802c: lea ecx, [esp + 0x362]
        R.m.w32(((R.esp + 0x69c) | 0) >>> 0, 0x1a); // 448033: mov dword ptr [esp + 0x69c], 0x1a
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 44803e: call 0x5a53c0
        R.ecx = (((R.esp + 0x339) | 0)) | 0; // 448043: lea ecx, [esp + 0x339]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0x19); // 44804a: mov byte ptr [esp + 0x69c], 0x19
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 448052: call 0x5a53c0
        R.ecx = (((R.esp + 0x2e0) | 0)) | 0; // 448057: lea ecx, [esp + 0x2e0]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0x17); // 44805e: mov byte ptr [esp + 0x69c], 0x17
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 448066: call 0x5a53c0
        R.ecx = (((R.esp + 0x2a1) | 0)) | 0; // 44806b: lea ecx, [esp + 0x2a1]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0x16); // 448072: mov byte ptr [esp + 0x69c], 0x16
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 44807a: call 0x5a53c0
        R.ecx = (((R.esp + 0x1c4) | 0)) | 0; // 44807f: lea ecx, [esp + 0x1c4]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0xf); // 448086: mov byte ptr [esp + 0x69c], 0xf
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 44808e: call 0x5a53c0
        R.ecx = (((R.esp + 0x17a) | 0)) | 0; // 448093: lea ecx, [esp + 0x17a]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0xc); // 44809a: mov byte ptr [esp + 0x69c], 0xc
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4480a2: call 0x5a53c0
        R.ecx = (((R.esp + 0x166) | 0)) | 0; // 4480a7: lea ecx, [esp + 0x166]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0xb); // 4480ae: mov byte ptr [esp + 0x69c], 0xb
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4480b6: call 0x5a53c0
        R.ecx = (((R.esp + 0x152) | 0)) | 0; // 4480bb: lea ecx, [esp + 0x152]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0xa); // 4480c2: mov byte ptr [esp + 0x69c], 0xa
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4480ca: call 0x5a53c0
        R.ecx = (((R.esp + 0x13e) | 0)) | 0; // 4480cf: lea ecx, [esp + 0x13e]
        R.m.w8(((R.esp + 0x69c) | 0) >>> 0, 0x9); // 4480d6: mov byte ptr [esp + 0x69c], 9
        R.call(0x5a53c0, { n: 422, thisEcx: false, calleeClean: false }); // 4480de: call 0x5a53c0
        R.eax = (0x1) | 0; // 4480e3: mov eax, 1
        pc = 0x4480e8; continue;
      case 0x4480e8:
        R.ecx = (R.m.u32(((R.esp + 0x694) | 0) >>> 0)) | 0; // 4480e8: mov ecx, dword ptr [esp + 0x694]
        R.edi = (R.pop()) | 0; // 4480ef: pop edi
        R.ebx = (R.pop()) | 0; // 4480f0: pop ebx
        /* fs */ // 4480f1: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x698, 32)) | 0; // 4480f8: add esp, 0x698
        return R.ret(1); // 4480fe: ret 4
      default: throw new Error(`f_447880: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
