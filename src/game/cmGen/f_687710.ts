// 0x687710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_687710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x687710;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x687710:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 687710: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 687716: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 687717: mov ebx, ecx
        R.push((R.ebp >>> 0)); // 687719: push ebp
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 68771a: xor ebp, ebp
        R.sub(R.m.u32(((R.ebx + 0xb1) | 0) >>> 0), (R.ebp >>> 0), 32); // 68771c: cmp dword ptr [ebx + 0xb1], ebp
        if (R.zf) { pc = 0x68783a; continue; } // 687722: je 0x68783a
        pc = 0x687728; continue;
      case 0x687728:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 687728: mov ax, word ptr [ebx + 0x3e]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 68772c: cmp ax, bp
        if (R.zf) { pc = 0x68783a; continue; } // 68772f: je 0x68783a
        pc = 0x687735; continue;
      case 0x687735:
        R.sub(R.m.u16(((R.ebx + 0xa7) | 0) >>> 0), 0xffff, 16); // 687735: cmp word ptr [ebx + 0xa7], -1
        if (!R.zf) { pc = 0x6877b9; continue; } // 68773d: jne 0x6877b9
        pc = 0x68773f; continue;
      case 0x68773f:
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 68773f: cmp ax, bp
        if (R.cLE) { pc = 0x6877b9; continue; } // 687742: jle 0x6877b9
        pc = 0x687744; continue;
      case 0x687744:
        R.sub(((R.eax >>> 0) & 0xffff), 0x32, 16); // 687744: cmp ax, 0x32
        if (R.cLE) { pc = 0x6877a6; continue; } // 687748: jle 0x6877a6
        pc = 0x68774a; continue;
      case 0x68774a:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 68774a: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 68774e: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 687755: push eax
        R.push((R.ecx >>> 0)); // 687756: push ecx
        R.push((R.ebp >>> 0)); // 687757: push ebp
        R.push((R.ebp >>> 0)); // 687758: push ebp
        R.push(0x9f15f4); // 687759: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68775e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 687763: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 687766: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 68776a: lea eax, [esp + 0x10c]
        R.push(0x1059); // 687771: push 0x1059
        R.push((R.edx >>> 0)); // 687776: push edx
        R.push((R.eax >>> 0)); // 687777: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 687778: call 0x90d130
        R.push((R.eax >>> 0)); // 68777d: push eax
        R.push(0x9870e8); // 68777e: push 0x9870e8
        R.push(0xae24d0); // 687783: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 687788: call 0x944c9f
        R.push((R.ebp >>> 0)); // 68778d: push ebp
        R.push(0xae24d0); // 68778e: push 0xae24d0
        R.push(0x9870e0); // 687793: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 687798: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68779d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 6877a0: mov dword ptr [0xb67a34], ebp
        pc = 0x6877a6; continue;
      case 0x6877a6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6877a6: mov ax, word ptr [ebx + 0x3e]
        R.ecx = (((R.eax + -0x1) | 0)) | 0; // 6877aa: lea ecx, [eax - 1]
        { const p = BigInt(((R.m.u16(((R.ebx + 0x3c) | 0) >>> 0)) << 16 >> 16)) * BigInt(((((R.ecx >>> 0) & 0xffff)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = ((R.ecx & 0xffff0000) | (((Number(BigInt.asIntN(32, p))) & 0xffff) << 0)) | 0; } // 6877ad: imul cx, word ptr [ebx + 0x3c]
        R.m.w16(((R.ebx + 0xa7) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6877b2: mov word ptr [ebx + 0xa7], cx
        pc = 0x6877b9; continue;
      case 0x6877b9:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 6877b9: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 6877bc: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6877c3: sub edx, eax
        R.ecx = (((R.eax + R.edx * 4) | 0)) | 0; // 6877c5: lea ecx, [eax + edx*4]
        R.edx = (((R.eax + R.ecx * 2) | 0)) | 0; // 6877c8: lea edx, [eax + ecx*2]
        R.push((R.edx >>> 0)); // 6877cb: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 6877cc: call 0x944e46
        R.edx = ((R.eax >>> 0)) | 0; // 6877d1: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6877d3: add esp, 4
        R.sub((R.edx >>> 0), (R.ebp >>> 0), 32); // 6877d6: cmp edx, ebp
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 6877d8: mov dword ptr [esp + 8], edx
        if (!R.zf) { pc = 0x687845; continue; } // 6877dc: jne 0x687845
        pc = 0x6877de; continue;
      case 0x6877de:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 6877de: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 6877e5: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 6877e9: push eax
        R.push((R.ecx >>> 0)); // 6877ea: push ecx
        R.push((R.ebp >>> 0)); // 6877eb: push ebp
        R.push((R.ebp >>> 0)); // 6877ec: push ebp
        R.push(0x9f15f4); // 6877ed: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6877f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6877f7: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 6877fa: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 687801: lea eax, [esp + 0xc]
        R.push(0x1061); // 687805: push 0x1061
        R.push((R.edx >>> 0)); // 68780a: push edx
        R.push((R.eax >>> 0)); // 68780b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68780c: call 0x90d130
        R.push((R.eax >>> 0)); // 687811: push eax
        R.push(0x9870e8); // 687812: push 0x9870e8
        R.push(0xae24d0); // 687817: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68781c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 687821: push ebp
        R.push(0xae24d0); // 687822: push 0xae24d0
        R.push(0x9870e0); // 687827: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68782c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 687831: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 687834: mov dword ptr [0xb67a34], ebp
        pc = 0x68783a; continue;
      case 0x68783a:
        R.ebp = (R.pop()) | 0; // 68783a: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 68783b: xor eax, eax
        R.ebx = (R.pop()) | 0; // 68783d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 68783e: add esp, 0x204
        return R.ret(0); // 687844: ret 
      case 0x687845:
        R.eax = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 687845: movsx eax, word ptr [ebx + 0x3e]
        R.push((R.esi >>> 0)); // 687849: push esi
        R.esi = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 68784a: mov esi, dword ptr [ebx + 0xb1]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 687850: lea ecx, [eax*8]
        R.push((R.edi >>> 0)); // 687857: push edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 687858: sub ecx, eax
        R.edi = ((R.edx >>> 0)) | 0; // 68785a: mov edi, edx
        R.ecx = (((R.eax + R.ecx * 4) | 0)) | 0; // 68785c: lea ecx, [eax + ecx*4]
        R.ecx = (((R.eax + R.ecx * 2) | 0)) | 0; // 68785f: lea ecx, [eax + ecx*2]
        R.eax = ((R.ecx >>> 0)) | 0; // 687862: mov eax, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 687864: shr ecx, 2
        R.str('rep movsd'); // 687867: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 687869: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 68786b: and ecx, 3
        R.str('rep movsb'); // 68786e: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 687870: mov ecx, dword ptr [ebx + 0xb1]
        R.sub(R.m.u32(((R.ecx + 0x5) | 0) >>> 0), (R.ebp >>> 0), 32); // 687876: cmp dword ptr [ecx + 5], ebp
        if (R.zf) { pc = 0x6878f0; continue; } // 687879: je 0x6878f0
        pc = 0x68787b; continue;
      case 0x68787b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68787b: mov ax, word ptr [ebx + 0x3e]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 68787f: test ax, ax
        if (R.cLE) { pc = 0x6878f0; continue; } // 687882: jle 0x6878f0
        pc = 0x687884; continue;
      case 0x687884:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 687884: movsx eax, ax
        R.edx = (((R.eax * 8) | 0)) | 0; // 687887: lea edx, [eax*8]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68788e: sub edx, eax
        R.eax = (((R.edx + R.edx + -0xe) | 0)) | 0; // 687890: lea eax, [edx + edx - 0xe]
        R.push((R.eax >>> 0)); // 687894: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 687895: call 0x944e46
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68789a: movsx ecx, bp
        R.edi = ((R.eax >>> 0)) | 0; // 68789d: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68789f: add esp, 4
        R.edx = (((R.ecx * 8) | 0)) | 0; // 6878a2: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 6878a9: sub edx, ecx
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 6878ab: lea edx, [ecx + edx*4]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 6878ae: lea edx, [ecx + edx*2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6878b1: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx + 0x5) | 0) >>> 0, (R.eax >>> 0)); // 6878b5: mov dword ptr [edx + ecx + 5], eax
        R.ecx = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 6878b9: movsx ecx, word ptr [ebx + 0x3e]
        R.esi = (((R.ecx * 8) | 0)) | 0; // 6878bd: lea esi, [ecx*8]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 6878c4: sub esi, ecx
        R.ecx = (((R.esi + R.esi + -0xe) | 0)) | 0; // 6878c6: lea ecx, [esi + esi - 0xe]
        R.esi = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 6878ca: mov esi, dword ptr [ebx + 0xb1]
        R.esi = (R.m.u32(((R.edx + R.esi + 0x5) | 0) >>> 0)) | 0; // 6878d0: mov esi, dword ptr [edx + esi + 5]
        R.edx = ((R.ecx >>> 0)) | 0; // 6878d4: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 6878d6: shr ecx, 2
        R.str('rep movsd'); // 6878d9: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 6878db: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 6878dd: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 6878e0: inc ebp
        R.str('rep movsb'); // 6878e1: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6878e3: mov ax, word ptr [ebx + 0x3e]
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 6878e7: cmp bp, ax
        if (R.cL) { pc = 0x687884; continue; } // 6878ea: jl 0x687884
        pc = 0x6878ec; continue;
      case 0x6878ec:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6878ec: mov edx, dword ptr [esp + 0x10]
        pc = 0x6878f0; continue;
      case 0x6878f0:
        R.eax = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 6878f0: mov eax, dword ptr [ebx + 0xb1]
        R.ecx = (R.m.u32(((R.eax + 0x9) | 0) >>> 0)) | 0; // 6878f6: mov ecx, dword ptr [eax + 9]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6878f9: test ecx, ecx
        if (R.zf) { pc = 0x68795b; continue; } // 6878fb: je 0x68795b
        pc = 0x6878fd; continue;
      case 0x6878fd:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 6878fd: xor ebp, ebp
        R.sub(R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 6878ff: cmp word ptr [ebx + 0x3e], bp
        if (R.cLE) { pc = 0x68795b; continue; } // 687903: jle 0x68795b
        pc = 0x687905; continue;
      case 0x687905:
        R.ecx = (((R.m.u16(((R.ebx + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 687905: movsx ecx, word ptr [ebx + 0xa7]
        R.push((R.ecx >>> 0)); // 68790c: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 68790d: call 0x944e46
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 687912: movsx ecx, bp
        R.edi = ((R.eax >>> 0)) | 0; // 687915: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 687917: add esp, 4
        R.edx = (((R.ecx * 8) | 0)) | 0; // 68791a: lea edx, [ecx*8]
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 687921: sub edx, ecx
        R.edx = (((R.ecx + R.edx * 4) | 0)) | 0; // 687923: lea edx, [ecx + edx*4]
        R.edx = (((R.ecx + R.edx * 2) | 0)) | 0; // 687926: lea edx, [ecx + edx*2]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687929: mov ecx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx + R.ecx + 0x9) | 0) >>> 0, (R.eax >>> 0)); // 68792d: mov dword ptr [edx + ecx + 9], eax
        R.esi = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 687931: mov esi, dword ptr [ebx + 0xb1]
        R.ecx = (((R.m.u16(((R.ebx + 0xa7) | 0) >>> 0)) << 16 >> 16)) | 0; // 687937: movsx ecx, word ptr [ebx + 0xa7]
        R.esi = (R.m.u32(((R.edx + R.esi + 0x9) | 0) >>> 0)) | 0; // 68793e: mov esi, dword ptr [edx + esi + 9]
        R.edx = ((R.ecx >>> 0)) | 0; // 687942: mov edx, ecx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 687944: shr ecx, 2
        R.str('rep movsd'); // 687947: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 687949: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 68794b: and ecx, 3
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 68794e: inc ebp
        R.str('rep movsb'); // 68794f: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.sub(((R.ebp >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 16); // 687951: cmp bp, word ptr [ebx + 0x3e]
        if (R.cL) { pc = 0x687905; continue; } // 687955: jl 0x687905
        pc = 0x687957; continue;
      case 0x687957:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 687957: mov edx, dword ptr [esp + 0x10]
        pc = 0x68795b; continue;
      case 0x68795b:
        R.edi = (R.pop()) | 0; // 68795b: pop edi
        R.esi = (R.pop()) | 0; // 68795c: pop esi
        R.ebp = (R.pop()) | 0; // 68795d: pop ebp
        R.eax = ((R.edx >>> 0)) | 0; // 68795e: mov eax, edx
        R.ebx = (R.pop()) | 0; // 687960: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 687961: add esp, 0x204
        return R.ret(0); // 687967: ret 
      default: throw new Error(`f_687710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
