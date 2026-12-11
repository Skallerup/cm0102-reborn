// 0x70dfd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 6bb8d0=2tc, 6bb9a0=9tc, 6c38c0=1tc, 6cb650=1c, 6cd770=7tc, 6cda20=2tc, 6ce110=1tc, 6ceb90=3tc, 6cfca0=4tc, 6cfd10=6tc, 6d6f70=7tc, 6f0630=136t, 716e10=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_70dfd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x70dfd0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x70dfd0:
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 70dfd0: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 70dfd6: push ebx
        R.push((R.ebp >>> 0)); // 70dfd7: push ebp
        R.push((R.esi >>> 0)); // 70dfd8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 70dfd9: mov esi, ecx
        R.push((R.edi >>> 0)); // 70dfdb: push edi
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 70dfdc: mov byte ptr [esp + 0x20], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70dfe1: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70dfe4: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 70dfea: push eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 70dfeb: call 0x6ce110
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 70dff0: cmp eax, esi
        if (R.zf) { pc = 0x70ec48; continue; } // 70dff2: je 0x70ec48
        pc = 0x70dff8; continue;
      case 0x70dff8:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70dff8: mov eax, dword ptr [esi + 0x19e]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + 0xf582) | 0) >>> 0), 32); // 70dffe: cmp esi, dword ptr [eax + 0xf582]
        if (R.zf) { pc = 0x70ec48; continue; } // 70e004: je 0x70ec48
        pc = 0x70e00a; continue;
      case 0x70e00a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eae) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e00a: mov cl, byte ptr [eax + 0x8eae]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e010: mov dl, byte ptr [esi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 70e013: cmp cl, dl
        if (R.zf) { pc = 0x70e025; continue; } // 70e015: je 0x70e025
        pc = 0x70e017; continue;
      case 0x70e017:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x10d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e017: mov cl, byte ptr [esi + 0x10d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e01d: test cl, cl
        if (R.zf) { pc = 0x70ec48; continue; } // 70e01f: je 0x70ec48
        pc = 0x70e025; continue;
      case 0x70e025:
        R.eax = (((R.m.u8(((R.eax + 0x8ea9) | 0) >>> 0)) << 24 >> 24)) | 0; // 70e025: movsx eax, byte ptr [eax + 0x8ea9]
        R.sub((R.eax >>> 0), 0x4, 32); // 70e02c: cmp eax, 4
        if (!R.cBE) { pc = 0x70ebe5; continue; } // 70e02f: ja 0x70ebe5
        pc = 0x70e035; continue;
      case 0x70e035:
        pc = [0x70e03c, 0x70e043, 0x70e04a, 0x70e051, 0x70e058][R.eax >>> 0]; continue; // 70e035: jmp dword ptr [eax*4 + 0x70ec58]
      case 0x70e03c:
        R.push(0x12c); // 70e03c: push 0x12c
        pc = 0x70e05d; continue; // 70e041: jmp 0x70e05d
      case 0x70e043:
        R.push(0x190); // 70e043: push 0x190
        pc = 0x70e05d; continue; // 70e048: jmp 0x70e05d
      case 0x70e04a:
        R.push(0x1f4); // 70e04a: push 0x1f4
        pc = 0x70e05d; continue; // 70e04f: jmp 0x70e05d
      case 0x70e051:
        R.push(0x3e8); // 70e051: push 0x3e8
        pc = 0x70e05d; continue; // 70e056: jmp 0x70e05d
      case 0x70e058:
        R.push(0x708); // 70e058: push 0x708
        pc = 0x70e05d; continue;
      case 0x70e05d:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e05d: call 0x90cfc0
        R.fpush(R.f32(((R.esp + 0x23c) | 0))); // 70e062: fld dword ptr [esp + 0x23c]
        R.st[0] = R.st[0] + 1.0; // 70e069: fadd qword ptr [0x967890]
        R.edx = ((R.eax >>> 0)) | 0; // 70e06f: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e071: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 70e074: mov dword ptr [esp + 0x14], edx
        R.fcom(R.st[0], 0.0); // 70e078: fcom qword ptr [0x9689a0]
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 70e07e: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 70e080: test ah, 0x41
        if (!R.zf) { pc = 0x70e0a1; continue; } // 70e083: jne 0x70e0a1
        pc = 0x70e085; continue;
      case 0x70e085:
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70e085: movsx edx, dx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 70e088: mov dword ptr [esp + 0x14], edx
        R.fpush(R.m.s32(((R.esp + 0x14) | 0) >>> 0)); // 70e08c: fild dword ptr [esp + 0x14]
        R.st[0] = R.st[0] / R.st[1]; // 70e090: fdiv st(1)
        R.ftol(); // 70e092: call 0x945640
        R.edx = ((R.eax >>> 0)) | 0; // 70e097: mov edx, eax
        R.fpop(); // 70e099: fstp st(0)
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 70e09b: mov dword ptr [esp + 0x14], edx
        pc = 0x70e0a3; continue; // 70e09f: jmp 0x70e0a3
      case 0x70e0a1:
        R.fpop(); // 70e0a1: fstp st(0)
        pc = 0x70e0a3; continue;
      case 0x70e0a3:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e0a3: mov ecx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e0a9: mov al, byte ptr [esi + 0x27]
        R.sub(R.m.u8(((R.ecx + 0x8eab) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 70e0ac: cmp byte ptr [ecx + 0x8eab], al
        if (!R.zf) { pc = 0x70e158; continue; } // 70e0b2: jne 0x70e158
        pc = 0x70e0b8; continue;
      case 0x70e0b8:
        R.eax = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70e0b8: movsx eax, dx
        R.eax = (R.add((R.eax >>> 0), 0x64, 32)) | 0; // 70e0bb: add eax, 0x64
        R.push((R.eax >>> 0)); // 70e0be: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e0bf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e0c4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e0c7: test eax, eax
        if (!R.zf) { pc = 0x70ec48; continue; } // 70e0c9: jne 0x70ec48
        pc = 0x70e0cf; continue;
      case 0x70e0cf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e0cf: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e0d2: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e0d5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e0db: push 0
        R.push(0xffffffff); // 70e0dd: push -1
        R.push(0xffffffff); // 70e0df: push -1
        R.push((R.ecx >>> 0)); // 70e0e1: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e0e2: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70e0e8: push edx
        R.push((R.eax >>> 0)); // 70e0e9: push eax
        R.push(0x1f5e); // 70e0ea: push 0x1f5e
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e0ef: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e0f4: mov eax, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70e0fa: push esi
        R.push(0x1); // 70e0fb: push 1
        R.push(0x0); // 70e0fd: push 0
        R.ecx = (R.m.u32(((R.eax + 0x4782) | 0) >>> 0)) | 0; // 70e0ff: mov ecx, dword ptr [eax + 0x4782]
        R.ecx = (R.add((R.ecx >>> 0), 0xfffffed4, 32)) | 0; // 70e105: add ecx, 0xfffffed4
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, (R.ecx >>> 0)); // 70e10b: mov dword ptr [eax + 0x4782], ecx
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e111: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e117: mov cl, byte ptr [esi + 0x27]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x8eaa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e11a: mov al, byte ptr [eax + 0x8eaa]
        R.push((R.ecx >>> 0)); // 70e120: push ecx
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70e121: movsx edx, al
        R.push((R.edx >>> 0)); // 70e124: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e125: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e12a: mov cl, byte ptr [esi + 0x102]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e130: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70e133: inc al
        R.push((R.eax >>> 0)); // 70e135: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e136: mov al, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 70e13c: push eax
        R.push((R.ecx >>> 0)); // 70e13d: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e13e: mov ecx, dword ptr [esi + 0x19e]
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70e144: call 0x6cd770
        R.edi = (R.pop()) | 0; // 70e149: pop edi
        R.esi = (R.pop()) | 0; // 70e14a: pop esi
        R.ebp = (R.pop()) | 0; // 70e14b: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70e14c: mov al, 1
        R.ebx = (R.pop()) | 0; // 70e14e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 70e14f: add esp, 0x220
        return R.ret(4); // 70e155: ret 0x10
      case 0x70e158:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e158: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e15a: mov al, byte ptr [esi + 0x102]
        R.edi = (0x1) | 0; // 70e160: mov edi, 1
        if (!R.zf) { pc = 0x70e17f; continue; } // 70e165: jne 0x70e17f
        pc = 0x70e167; continue;
      case 0x70e167:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e167: cmp al, 2
        if (R.cL) { pc = 0x70e1a4; continue; } // 70e169: jl 0x70e1a4
        pc = 0x70e16b; continue;
      case 0x70e16b:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e16b: cmp al, 6
        if (!R.cLE) { pc = 0x70e1a4; continue; } // 70e16d: jg 0x70e1a4
        pc = 0x70e16f; continue;
      case 0x70e16f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e16f: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70e175: cmp al, 0xa
        if (R.cL) { pc = 0x70e1a4; continue; } // 70e177: jl 0x70e1a4
        pc = 0x70e179; continue;
      case 0x70e179:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70e179: cmp al, 0xb
        if (R.cLE) { pc = 0x70e195; continue; } // 70e17b: jle 0x70e195
        pc = 0x70e17d; continue;
      case 0x70e17d:
        pc = 0x70e1a4; continue; // 70e17d: jmp 0x70e1a4
      case 0x70e17f:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e17f: cmp al, 2
        if (R.cL) { pc = 0x70e1a4; continue; } // 70e181: jl 0x70e1a4
        pc = 0x70e183; continue;
      case 0x70e183:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e183: cmp al, 6
        if (!R.cLE) { pc = 0x70e1a4; continue; } // 70e185: jg 0x70e1a4
        pc = 0x70e187; continue;
      case 0x70e187:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e187: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e18d: test al, al
        if (R.cL) { pc = 0x70e1a4; continue; } // 70e18f: jl 0x70e1a4
        pc = 0x70e191; continue;
      case 0x70e191:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e191: cmp al, 1
        if (!R.cLE) { pc = 0x70e1a4; continue; } // 70e193: jg 0x70e1a4
        pc = 0x70e195; continue;
      case 0x70e195:
        R.push((R.esi >>> 0)); // 70e195: push esi
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70e196: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70e19b: cmp ax, di
        if (R.zf) { pc = 0x70e228; continue; } // 70e19e: je 0x70e228
        pc = 0x70e1a4; continue;
      case 0x70e1a4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e1a4: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e1a7: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e1a9: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x70e1cb; continue; } // 70e1af: jne 0x70e1cb
        pc = 0x70e1b1; continue;
      case 0x70e1b1:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e1b1: cmp al, 2
        if (R.cL) { pc = 0x70e1e5; continue; } // 70e1b3: jl 0x70e1e5
        pc = 0x70e1b5; continue;
      case 0x70e1b5:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e1b5: cmp al, 6
        if (!R.cLE) { pc = 0x70e1e5; continue; } // 70e1b7: jg 0x70e1e5
        pc = 0x70e1b9; continue;
      case 0x70e1b9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e1b9: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70e1bf: cmp al, 0xa
        if (R.cL) { pc = 0x70e1e5; continue; } // 70e1c1: jl 0x70e1e5
        pc = 0x70e1c3; continue;
      case 0x70e1c3:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70e1c3: cmp al, 0xb
        if (!R.cLE) { pc = 0x70e1e5; continue; } // 70e1c5: jg 0x70e1e5
        pc = 0x70e1c7; continue;
      case 0x70e1c7:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70e1c7: mov cl, 1
        pc = 0x70e1e7; continue; // 70e1c9: jmp 0x70e1e7
      case 0x70e1cb:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e1cb: cmp al, 2
        if (R.cL) { pc = 0x70e1e5; continue; } // 70e1cd: jl 0x70e1e5
        pc = 0x70e1cf; continue;
      case 0x70e1cf:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e1cf: cmp al, 6
        if (!R.cLE) { pc = 0x70e1e5; continue; } // 70e1d1: jg 0x70e1e5
        pc = 0x70e1d3; continue;
      case 0x70e1d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e1d3: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e1d9: test al, al
        if (R.cL) { pc = 0x70e1e5; continue; } // 70e1db: jl 0x70e1e5
        pc = 0x70e1dd; continue;
      case 0x70e1dd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e1dd: cmp al, 1
        if (!R.cLE) { pc = 0x70e1e5; continue; } // 70e1df: jg 0x70e1e5
        pc = 0x70e1e1; continue;
      case 0x70e1e1:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70e1e1: mov cl, 1
        pc = 0x70e1e7; continue; // 70e1e3: jmp 0x70e1e7
      case 0x70e1e5:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70e1e5: xor cl, cl
        pc = 0x70e1e7; continue;
      case 0x70e1e7:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 70e1e7: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 70e1ea: movsx eax, byte ptr [edx + 0x5c]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70e1ee: lea eax, [eax + eax*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 70e1f1: lea edx, [eax + eax*4]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70e1f4: movsx eax, cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70e1f7: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70e1fa: lea eax, [eax + eax*4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 70e1fd: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 70e200: shl eax, 2
        R.ecx = (((R.eax + R.edx * 8 + 0x64) | 0)) | 0; // 70e203: lea ecx, [eax + edx*8 + 0x64]
        R.push((R.ecx >>> 0)); // 70e207: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e208: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e20d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e210: test eax, eax
        if (!R.zf) { pc = 0x70e228; continue; } // 70e212: jne 0x70e228
        pc = 0x70e214; continue;
      case 0x70e214:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x164) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70e214: mov ax, word ptr [esi + 0x164]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x25); // 70e21b: mov dword ptr [esp + 0x18], 0x25
        R.eax = ((R.eax & 0xffff0000) | (((R.shl(((R.eax >>> 0) & 0xffff), 0x1, 16)) & 0xffff) << 0)) | 0; // 70e223: shl ax, 1
        pc = 0x70e2a7; continue; // 70e226: jmp 0x70e2a7
      case 0x70e228:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e228: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70e22e: push esi
        R.sub(R.m.u8(((R.ecx + 0x8ea9) | 0) >>> 0), 0x4, 8); // 70e22f: cmp byte ptr [ecx + 0x8ea9], 4
        if (!R.zf) { pc = 0x70e253; continue; } // 70e236: jne 0x70e253
        pc = 0x70e238; continue;
      case 0x70e238:
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70e238: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70e23d: cmp ax, di
        if (R.zf) { pc = 0x70e28b; continue; } // 70e240: je 0x70e28b
        pc = 0x70e242; continue;
      case 0x70e242:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x144) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70e242: mov ax, word ptr [esi + 0x144]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x15); // 70e249: mov dword ptr [esp + 0x18], 0x15
        pc = 0x70e2a7; continue; // 70e251: jmp 0x70e2a7
      case 0x70e253:
        R.call(0x6c38c0, { n: 1, thisEcx: true, calleeClean: true }); // 70e253: call 0x6c38c0
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 70e258: cmp ax, di
        if (R.zf) { pc = 0x70e26e; continue; } // 70e25b: je 0x70e26e
        pc = 0x70e25d; continue;
      case 0x70e25d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x162) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70e25d: mov ax, word ptr [esi + 0x162]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x24); // 70e264: mov dword ptr [esp + 0x18], 0x24
        pc = 0x70e2a7; continue; // 70e26c: jmp 0x70e2a7
      case 0x70e26e:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e26e: mov edx, dword ptr [esi + 0x19e]
        R.sub(R.m.u8(((R.edx + 0x8ea9) | 0) >>> 0), 0x3, 8); // 70e274: cmp byte ptr [edx + 0x8ea9], 3
        if (!R.zf) { pc = 0x70e298; continue; } // 70e27b: jne 0x70e298
        pc = 0x70e27d; continue;
      case 0x70e27d:
        R.push(0x4); // 70e27d: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e27f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e284: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e287: test eax, eax
        if (R.zf) { pc = 0x70e298; continue; } // 70e289: je 0x70e298
        pc = 0x70e28b; continue;
      case 0x70e28b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x11c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70e28b: mov ax, word ptr [esi + 0x11c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 70e292: mov dword ptr [esp + 0x18], edi
        pc = 0x70e2a7; continue; // 70e296: jmp 0x70e2a7
      case 0x70e298:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x16c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 70e298: mov ax, word ptr [esi + 0x16c]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x29); // 70e29f: mov dword ptr [esp + 0x18], 0x29
        pc = 0x70e2a7; continue;
      case 0x70e2a7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x240) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e2a7: mov bl, byte ptr [esp + 0x240]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70e2ae: test bl, bl
        if (R.zf) { pc = 0x70e2c8; continue; } // 70e2b0: je 0x70e2c8
        pc = 0x70e2b2; continue;
      case 0x70e2b2:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70e2b2: movsx eax, ax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 70e2b5: mov dword ptr [esp + 0x24], eax
        R.fpush(R.m.s32(((R.esp + 0x24) | 0) >>> 0)); // 70e2b9: fild dword ptr [esp + 0x24]
        R.st[0] = R.st[0] * 0.85; // 70e2bd: fmul qword ptr [0x969520]
        R.ftol(); // 70e2c3: call 0x945640
        pc = 0x70e2c8; continue;
      case 0x70e2c8:
        R.ebp = (((R.m.u16(((R.esp + 0x234) | 0) >>> 0)) << 16 >> 16)) | 0; // 70e2c8: movsx ebp, word ptr [esp + 0x234]
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 70e2d0: movsx ecx, ax
        R.push((R.ecx >>> 0)); // 70e2d3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e2d4: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 70e2d9: mov edi, eax
        R.eax = (0x55555556) | 0; // 70e2db: mov eax, 0x55555556
        { const p = BigInt(R.eax | 0) * BigInt((((R.ebp >>> 0)) | 0)); R.eax = Number(BigInt.asIntN(32, p)); R.edx = Number(BigInt.asIntN(32, p >> 32n)); R.cf = R.of = BigInt.asIntN(32, p) !== p; } // 70e2e0: imul ebp
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70e2e2: mov ecx, dword ptr [esp + 0x18]
        R.eax = ((R.edx >>> 0)) | 0; // 70e2e6: mov eax, edx
        R.eax = (R.shr((R.eax >>> 0), 0x1f, 32)) | 0; // 70e2e8: shr eax, 0x1f
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 70e2eb: add edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e2ed: add esp, 4
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 70e2f0: sub edi, edx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 70e2f2: sub edi, ecx
        R.sub(((R.edi >>> 0) & 0xffff), 0xff9c, 16); // 70e2f4: cmp di, -0x64
        if (!R.cL) { pc = 0x70e31b; continue; } // 70e2f8: jge 0x70e31b
        pc = 0x70e2fa; continue;
      case 0x70e2fa:
        R.push(0x2); // 70e2fa: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e2fc: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e301: mov cl, byte ptr [esi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e304: add esp, 4
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70e307: add cl, al
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70e309: xor al, al
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70e30b: mov byte ptr [esi + 0x2b], cl
        R.edi = (R.pop()) | 0; // 70e30e: pop edi
        R.esi = (R.pop()) | 0; // 70e30f: pop esi
        R.ebp = (R.pop()) | 0; // 70e310: pop ebp
        R.ebx = (R.pop()) | 0; // 70e311: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 70e312: add esp, 0x220
        return R.ret(4); // 70e318: ret 0x10
      case 0x70e31b:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 70e31b: test di, di
        if (R.cL) { pc = 0x70ec48; continue; } // 70e31e: jl 0x70ec48
        pc = 0x70e324; continue;
      case 0x70e324:
        R.push(0x96); // 70e324: push 0x96
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e329: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0xc8, 32)) | 0; // 70e32e: add eax, 0xc8
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e333: add esp, 4
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 70e336: cmp ebp, eax
        if (R.cLE) { pc = 0x70e33f; continue; } // 70e338: jle 0x70e33f
        pc = 0x70e33a; continue;
      case 0x70e33a:
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x1); // 70e33a: mov byte ptr [esp + 0x20], 1
        pc = 0x70e33f; continue;
      case 0x70e33f:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70e33f: mov ebp, dword ptr [esp + 0x18]
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 70e343: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 70e347: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 70e34b: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e34c: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70e352: push edx
        R.push((R.ebp >>> 0)); // 70e353: push ebp
        R.push((R.esi >>> 0)); // 70e354: push esi
        R.call(0x6cfca0, { n: 4, thisEcx: true, calleeClean: true }); // 70e355: call 0x6cfca0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e35a: test al, al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70e35c: mov byte ptr [esp + 0x10], al
        if (R.zf) { pc = 0x70e3aa; continue; } // 70e360: je 0x70e3aa
        pc = 0x70e362; continue;
      case 0x70e362:
        R.push(0x5); // 70e362: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e364: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e369: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e36c: test eax, eax
        if (!R.zf) { pc = 0x70e3f6; continue; } // 70e36e: jne 0x70e3f6
        pc = 0x70e374; continue;
      case 0x70e374:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e374: mov al, byte ptr [esp + 0x20]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e378: test al, al
        if (!R.zf) { pc = 0x70e3f6; continue; } // 70e37a: jne 0x70e3f6
        pc = 0x70e37c; continue;
      case 0x70e37c:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70e37c: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 70e380: mov ecx, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e384: mov dl, byte ptr [esi + 0x103]
        R.push((R.eax >>> 0)); // 70e38a: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e38b: mov al, byte ptr [esi + 0x102]
        R.push((R.ecx >>> 0)); // 70e391: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70e392: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 70e396: push edx
        R.push((R.eax >>> 0)); // 70e397: push eax
        R.push((R.ecx >>> 0)); // 70e398: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e399: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e39f: push 0
        R.push(0x0); // 70e3a1: push 0
        R.push((R.esi >>> 0)); // 70e3a3: push esi
        R.push((R.ebp >>> 0)); // 70e3a4: push ebp
        R.call(0x6bb9a0, { n: 9, thisEcx: true, calleeClean: true }); // 70e3a5: call 0x6bb9a0
        pc = 0x70e3aa; continue;
      case 0x70e3aa:
        R.sub(((R.edi >>> 0) & 0xffff), 0x190, 16); // 70e3aa: cmp di, 0x190
        if (!R.cL) { pc = 0x70eb0f; continue; } // 70e3af: jge 0x70eb0f
        pc = 0x70e3b5; continue;
      case 0x70e3b5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e3b5: mov al, byte ptr [esi + 0x27]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e3b8: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.eax >>> 0)); // 70e3be: push eax
        R.call(0x6ce110, { n: 1, thisEcx: true, calleeClean: true }); // 70e3bf: call 0x6ce110
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 70e3c4: cmp eax, esi
        if (!R.zf) { pc = 0x70e9d1; continue; } // 70e3c6: jne 0x70e9d1
        pc = 0x70e3cc; continue;
      case 0x70e3cc:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e3cc: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e3cf: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e3d2: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e3d8: push 0
        R.push(0xffffffff); // 70e3da: push -1
        R.push(0xffffffff); // 70e3dc: push -1
        R.push((R.ecx >>> 0)); // 70e3de: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e3df: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70e3e5: push edx
        R.push((R.eax >>> 0)); // 70e3e6: push eax
        R.push(0x1fe7); // 70e3e7: push 0x1fe7
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e3ec: call 0x6d6f70
        pc = 0x70ead8; continue; // 70e3f1: jmp 0x70ead8
      case 0x70e3f6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e3f6: mov al, byte ptr [esp + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e3fa: test al, al
        if (R.zf) { pc = 0x70e3aa; continue; } // 70e3fc: je 0x70e3aa
        pc = 0x70e3fe; continue;
      case 0x70e3fe:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 70e3fe: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 70e402: mov ecx, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x2c) | 0)) | 0; // 70e406: lea edx, [esp + 0x2c]
        R.push((R.edx >>> 0)); // 70e40a: push edx
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 70e40b: mov edx, dword ptr [esp + 0x2c]
        R.push((R.eax >>> 0)); // 70e40f: push eax
        R.push((R.ecx >>> 0)); // 70e410: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e411: mov ecx, dword ptr [esi + 0x19e]
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 70e417: lea eax, [esp + 0x1c]
        R.push((R.edx >>> 0)); // 70e41b: push edx
        R.push((R.eax >>> 0)); // 70e41c: push eax
        R.push((R.esi >>> 0)); // 70e41d: push esi
        R.call(0x6cfd10, { n: 6, thisEcx: true, calleeClean: true }); // 70e41e: call 0x6cfd10
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e423: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e426: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e429: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e42f: push 0
        R.push(0xffffffff); // 70e431: push -1
        R.push(0xffffffff); // 70e433: push -1
        R.push((R.ecx >>> 0)); // 70e435: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e436: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70e43c: push edx
        R.push((R.eax >>> 0)); // 70e43d: push eax
        R.push(0x1fe8); // 70e43e: push 0x1fe8
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e443: call 0x6d6f70
        R.eax = (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) << 24 >> 24)) | 0; // 70e448: movsx eax, byte ptr [esp + 0x10]
        R.eax = (R.add((R.eax >>> 0), 0xfffffffe, 32)) | 0; // 70e44d: add eax, -2
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 70e450: or edi, 0xffffffff
        R.sub((R.eax >>> 0), 0x4, 32); // 70e453: cmp eax, 4
        if (!R.cBE) { pc = 0x70e47b; continue; } // 70e456: ja 0x70e47b
        pc = 0x70e458; continue;
      case 0x70e458:
        pc = [0x70e46d, 0x70e466, 0x70e474, 0x70e47b, 0x70e45f][R.eax >>> 0]; continue; // 70e458: jmp dword ptr [eax*4 + 0x70ec6c]
      case 0x70e45f:
        R.edi = (0x1ff5) | 0; // 70e45f: mov edi, 0x1ff5
        pc = 0x70e496; continue; // 70e464: jmp 0x70e496
      case 0x70e466:
        R.edi = (0x1ff7) | 0; // 70e466: mov edi, 0x1ff7
        pc = 0x70e496; continue; // 70e46b: jmp 0x70e496
      case 0x70e46d:
        R.edi = (0x1ff9) | 0; // 70e46d: mov edi, 0x1ff9
        pc = 0x70e496; continue; // 70e472: jmp 0x70e496
      case 0x70e474:
        R.edi = (0x1ff8) | 0; // 70e474: mov edi, 0x1ff8
        pc = 0x70e496; continue; // 70e479: jmp 0x70e496
      case 0x70e47b:
        R.push(0x7); // 70e47b: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e47d: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) << 24 >> 24)) | 0; // 70e482: movsx ecx, byte ptr [esp + 0x20]
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 70e487: add eax, 2
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e48a: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 70e48d: cmp ecx, eax
        if (R.cLE) { pc = 0x70e496; continue; } // 70e48f: jle 0x70e496
        pc = 0x70e491; continue;
      case 0x70e491:
        R.edi = (0x210a) | 0; // 70e491: mov edi, 0x210a
        pc = 0x70e496; continue;
      case 0x70e496:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x7, 8); // 70e496: cmp byte ptr [esp + 0x10], 7
        if (!R.zf) { pc = 0x70e4b1; continue; } // 70e49b: jne 0x70e4b1
        pc = 0x70e49d; continue;
      case 0x70e49d:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e49d: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 70e4a3: mov ebx, 0x1f79
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x7); // 70e4a8: mov byte ptr [edx + 0x8eb2], 7
        pc = 0x70e4ee; continue; // 70e4af: jmp 0x70e4ee
      case 0x70e4b1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e4b1: mov al, byte ptr [esi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e4b4: cmp al, 1
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e4b6: mov al, byte ptr [esi + 0x102]
        if (!R.zf) { pc = 0x70e5bf; continue; } // 70e4bc: jne 0x70e5bf
        pc = 0x70e4c2; continue;
      case 0x70e4c2:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e4c2: cmp al, 2
        if (R.cL) { pc = 0x70e4dc; continue; } // 70e4c4: jl 0x70e4dc
        pc = 0x70e4c6; continue;
      case 0x70e4c6:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e4c6: cmp al, 6
        if (!R.cLE) { pc = 0x70e4dc; continue; } // 70e4c8: jg 0x70e4dc
        pc = 0x70e4ca; continue;
      case 0x70e4ca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e4ca: mov al, byte ptr [esi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70e4d0: cmp al, 0xa
        if (R.cL) { pc = 0x70e4dc; continue; } // 70e4d2: jl 0x70e4dc
        pc = 0x70e4d4; continue;
      case 0x70e4d4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70e4d4: cmp al, 0xb
        if (R.cLE) { pc = 0x70e5e5; continue; } // 70e4d6: jle 0x70e5e5
        pc = 0x70e4dc; continue;
      case 0x70e4dc:
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e4dc: mov edx, dword ptr [esi + 0x19e]
        R.ebx = (0x1f79) | 0; // 70e4e2: mov ebx, 0x1f79
        R.m.w8(((R.edx + 0x8eb2) | 0) >>> 0, 0x6); // 70e4e7: mov byte ptr [edx + 0x8eb2], 6
        pc = 0x70e4ee; continue;
      case 0x70e4ee:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e4ee: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e4f4: mov cl, byte ptr [esi + 0x102]
        R.m.w8(((R.eax + 0x8ea7) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70e4fa: mov byte ptr [eax + 0x8ea7], cl
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e500: mov edx, dword ptr [esi + 0x19e]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e506: mov al, byte ptr [esi + 0x103]
        R.m.w8(((R.edx + 0x8ea8) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70e50c: mov byte ptr [edx + 0x8ea8], al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e512: mov cl, byte ptr [esi + 0x27]
        R.edx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e515: mov edx, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e51b: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e51d: sete cl
        R.m.w8(((R.edx + 0x8eae) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70e520: mov byte ptr [edx + 0x8eae], cl
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e526: mov eax, dword ptr [esi + 0x19e]
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70e52c: cmp bx, 0x1f7a
        R.m.w32(((R.eax + 0xf582) | 0) >>> 0, 0x0); // 70e531: mov dword ptr [eax + 0xf582], 0
        if (!R.zf) { pc = 0x70e565; continue; } // 70e53b: jne 0x70e565
        pc = 0x70e53d; continue;
      case 0x70e53d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e53d: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e540: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e546: test cl, cl
        R.push(0x0); // 70e548: push 0
        R.push(0xffffffff); // 70e54a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e54c: sete cl
        R.push(0xffffffff); // 70e54f: push -1
        R.push((R.ecx >>> 0)); // 70e551: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e552: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70e558: push -1
        R.push((R.eax >>> 0)); // 70e55a: push eax
        R.push(0x1f7a); // 70e55b: push 0x1f7a
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e560: call 0x6d6f70
        pc = 0x70e565; continue;
      case 0x70e565:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 70e565: cmp di, -1
        if (R.cLE) { pc = 0x70e723; continue; } // 70e569: jle 0x70e723
        pc = 0x70e56f; continue;
      case 0x70e56f:
        R.push(0x4); // 70e56f: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e571: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e576: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e579: test eax, eax
        if (!R.zf) { pc = 0x70e6e0; continue; } // 70e57b: jne 0x70e6e0
        pc = 0x70e581; continue;
      case 0x70e581:
        R.edx = (((R.m.u8(((R.esp + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 70e581: movsx edx, byte ptr [esp + 0x1c]
        R.push((R.edx >>> 0)); // 70e586: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e587: call 0x90cfc0
        R.push(0x14); // 70e58c: push 0x14
        R.ebp = ((R.eax >>> 0)) | 0; // 70e58e: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e590: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 70e595: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 70e598: cmp ebp, eax
        if (R.cLE) { pc = 0x70e6b7; continue; } // 70e59a: jle 0x70e6b7
        pc = 0x70e5a0; continue;
      case 0x70e5a0:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e5a0: mov eax, dword ptr [esi + 0x19e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e5a6: mov cl, byte ptr [esi + 0x27]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e5a9: test cl, cl
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70e5ab: mov edx, dword ptr [eax + 0x4792]
        if (!R.zf) { pc = 0x70e671; continue; } // 70e5b1: jne 0x70e671
        pc = 0x70e5b7; continue;
      case 0x70e5b7:
        R.edx = (R.m.u32(((R.edx + 0x20) | 0) >>> 0)) | 0; // 70e5b7: mov edx, dword ptr [edx + 0x20]
        pc = 0x70e674; continue; // 70e5ba: jmp 0x70e674
      case 0x70e5bf:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e5bf: cmp al, 2
        if (R.cL) { pc = 0x70e4dc; continue; } // 70e5c1: jl 0x70e4dc
        pc = 0x70e5c7; continue;
      case 0x70e5c7:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e5c7: cmp al, 6
        if (!R.cLE) { pc = 0x70e4dc; continue; } // 70e5c9: jg 0x70e4dc
        pc = 0x70e5cf; continue;
      case 0x70e5cf:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e5cf: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e5d5: test al, al
        if (R.cL) { pc = 0x70e4dc; continue; } // 70e5d7: jl 0x70e4dc
        pc = 0x70e5dd; continue;
      case 0x70e5dd:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e5dd: cmp al, 1
        if (!R.cLE) { pc = 0x70e4dc; continue; } // 70e5df: jg 0x70e4dc
        pc = 0x70e5e5; continue;
      case 0x70e5e5:
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 70e5e5: cmp di, -1
        if (!R.zf) { pc = 0x70e644; continue; } // 70e5e9: jne 0x70e644
        pc = 0x70e5eb; continue;
      case 0x70e5eb:
        R.push(0x4); // 70e5eb: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e5ed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e5f2: add esp, 4
        R.eax = (R.sub((R.eax >>> 0), 0x0, 32)) | 0; // 70e5f5: sub eax, 0
        if (R.zf) { pc = 0x70e61c; continue; } // 70e5f8: je 0x70e61c
        pc = 0x70e5fa; continue;
      case 0x70e5fa:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 70e5fa: dec eax
        if (!R.zf) { pc = 0x70e644; continue; } // 70e5fb: jne 0x70e644
        pc = 0x70e5fd; continue;
      case 0x70e5fd:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e5fd: mov bl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e600: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70e606: test bl, bl
        R.push(0x0); // 70e608: push 0
        R.push(0xffffffff); // 70e60a: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e60c: sete cl
        R.push(0xffffffff); // 70e60f: push -1
        R.push((R.ecx >>> 0)); // 70e611: push ecx
        R.push(0xffffffff); // 70e612: push -1
        R.push((R.eax >>> 0)); // 70e614: push eax
        R.push(0x20ec); // 70e615: push 0x20ec
        pc = 0x70e639; continue; // 70e61a: jmp 0x70e639
      case 0x70e61c:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e61c: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e61f: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70e625: test dl, dl
        R.push(0x0); // 70e627: push 0
        R.push(0xffffffff); // 70e629: push -1
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e62b: sete dl
        R.push(0xffffffff); // 70e62e: push -1
        R.push((R.edx >>> 0)); // 70e630: push edx
        R.push(0xffffffff); // 70e631: push -1
        R.push((R.eax >>> 0)); // 70e633: push eax
        R.push(0x20e9); // 70e634: push 0x20e9
        pc = 0x70e639; continue;
      case 0x70e639:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e639: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e63f: call 0x6d6f70
        pc = 0x70e644; continue;
      case 0x70e644:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e644: mov eax, dword ptr [esi + 0x19e]
        R.ebx = (0x1f7a) | 0; // 70e64a: mov ebx, 0x1f7a
        R.m.w8(((R.eax + 0x8eb2) | 0) >>> 0, 0x5); // 70e64f: mov byte ptr [eax + 0x8eb2], 5
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e656: mov ecx, dword ptr [esi + 0x19e]
        R.m.w32(((R.ecx + 0x478a) | 0) >>> 0, 0x0); // 70e65c: mov dword ptr [ecx + 0x478a], 0
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0xfe0c, 16)); // 70e666: add word ptr [esi + 0x35], 0xfe0c
        pc = 0x70e4ee; continue; // 70e66c: jmp 0x70e4ee
      case 0x70e671:
        R.edx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70e671: mov edx, dword ptr [edx + 0x1c]
        pc = 0x70e674; continue;
      case 0x70e674:
        R.ebp = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 70e674: mov ebp, dword ptr [edx + 0x53]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 70e677: test ebp, ebp
        if (R.zf) { pc = 0x70e6b7; continue; } // 70e679: je 0x70e6b7
        pc = 0x70e67b; continue;
      case 0x70e67b:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e67b: test cl, cl
        if (!R.zf) { pc = 0x70e68a; continue; } // 70e67d: jne 0x70e68a
        pc = 0x70e67f; continue;
      case 0x70e67f:
        R.ecx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70e67f: mov ecx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 70e685: mov ecx, dword ptr [ecx + 0x20]
        pc = 0x70e693; continue; // 70e688: jmp 0x70e693
      case 0x70e68a:
        R.edx = (R.m.u32(((R.eax + 0x4792) | 0) >>> 0)) | 0; // 70e68a: mov edx, dword ptr [eax + 0x4792]
        R.ecx = (R.m.u32(((R.edx + 0x1c) | 0) >>> 0)) | 0; // 70e690: mov ecx, dword ptr [edx + 0x1c]
        pc = 0x70e693; continue;
      case 0x70e693:
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 70e693: mov ecx, dword ptr [ecx + 0x53]
        R.sub(R.m.u8(((R.ecx + 0x77) | 0) >>> 0), 0x8, 8); // 70e696: cmp byte ptr [ecx + 0x77], 8
        if (!R.zf) { pc = 0x70e6b7; continue; } // 70e69a: jne 0x70e6b7
        pc = 0x70e69c; continue;
      case 0x70e69c:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e69c: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0x0); // 70e6a2: push 0
        R.push(0xffffffff); // 70e6a4: push -1
        R.push(0xffffffff); // 70e6a6: push -1
        R.push(0x0); // 70e6a8: push 0
        R.push(0x0); // 70e6aa: push 0
        R.push((R.eax >>> 0)); // 70e6ac: push eax
        R.push(0x20f5); // 70e6ad: push 0x20f5
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e6b2: call 0x6d6f70
        pc = 0x70e6b7; continue;
      case 0x70e6b7:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e6b7: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e6ba: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e6bd: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e6c3: push 0
        R.push(0xffffffff); // 70e6c5: push -1
        R.push(0xffffffff); // 70e6c7: push -1
        R.push((R.edx >>> 0)); // 70e6c9: push edx
        R.push((R.ecx >>> 0)); // 70e6ca: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e6cb: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70e6d1: push eax
        R.push(0x2109); // 70e6d2: push 0x2109
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e6d7: call 0x6d6f70
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 70e6dc: mov ebp, dword ptr [esp + 0x18]
        pc = 0x70e6e0; continue;
      case 0x70e6e0:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e6e0: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e6e3: mov cl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e6e6: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e6ec: push 0
        R.push(0xffffffff); // 70e6ee: push -1
        R.push(0xffffffff); // 70e6f0: push -1
        R.push((R.edx >>> 0)); // 70e6f2: push edx
        R.push((R.ecx >>> 0)); // 70e6f3: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e6f4: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.eax >>> 0)); // 70e6fa: push eax
        R.push((R.edi >>> 0)); // 70e6fb: push edi
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e6fc: call 0x6d6f70
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e701: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e705: cmp al, 6
        if (R.zf) { pc = 0x70e715; continue; } // 70e707: je 0x70e715
        pc = 0x70e709; continue;
      case 0x70e709:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70e709: cmp al, 3
        if (R.zf) { pc = 0x70e715; continue; } // 70e70b: je 0x70e715
        pc = 0x70e70d; continue;
      case 0x70e70d:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70e70d: cmp al, 4
        if (R.zf) { pc = 0x70e715; continue; } // 70e70f: je 0x70e715
        pc = 0x70e711; continue;
      case 0x70e711:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70e711: cmp al, 5
        if (!R.zf) { pc = 0x70e723; continue; } // 70e713: jne 0x70e723
        pc = 0x70e715; continue;
      case 0x70e715:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e715: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e71b: push 0
        R.push((R.esi >>> 0)); // 70e71d: push esi
        R.call(0x6cda20, { n: 2, thisEcx: true, calleeClean: true }); // 70e71e: call 0x6cda20
        pc = 0x70e723; continue;
      case 0x70e723:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70e723: cmp bx, 0x1f7a
        if (R.zf) { pc = 0x70e8e2; continue; } // 70e728: je 0x70e8e2
        pc = 0x70e72e; continue;
      case 0x70e72e:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e72e: mov ecx, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e734: push 0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x8eb2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e736: mov dl, byte ptr [ecx + 0x8eb2]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 70e73c: mov byte ptr [esp + 0x28], dl
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 70e740: mov eax, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 70e744: push eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e745: mov al, byte ptr [esi + 0x27]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e748: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e74a: sete dl
        R.push((R.edx >>> 0)); // 70e74d: push edx
        R.call(0x6ceb90, { n: 3, thisEcx: true, calleeClean: true }); // 70e74e: call 0x6ceb90
        R.edi = ((R.eax >>> 0)) | 0; // 70e753: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 70e755: test edi, edi
        if (!R.zf) { pc = 0x70e776; continue; } // 70e757: jne 0x70e776
        pc = 0x70e759; continue;
      case 0x70e759:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e759: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e75c: mov eax, dword ptr [esi + 0x19e]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e762: test cl, cl
        R.push((R.edi >>> 0)); // 70e764: push edi
        R.push(0xffffffff); // 70e765: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e767: sete cl
        R.push(0xffffffff); // 70e76a: push -1
        R.push((R.ecx >>> 0)); // 70e76c: push ecx
        R.push(0xffffffff); // 70e76d: push -1
        R.push((R.eax >>> 0)); // 70e76f: push eax
        R.push((R.ebx >>> 0)); // 70e770: push ebx
        pc = 0x70e8d7; continue; // 70e771: jmp 0x70e8d7
      case 0x70e776:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e776: mov al, byte ptr [esp + 0x10]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e77a: mov dl, byte ptr [esi + 0x27]
        R.push(0x0); // 70e77d: push 0
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 70e77f: cmp al, 7
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e781: mov eax, dword ptr [esi + 0x19e]
        R.push(0xffffffff); // 70e787: push -1
        R.push(0xffffffff); // 70e789: push -1
        if (!R.zf) { pc = 0x70e79f; continue; } // 70e78b: jne 0x70e79f
        pc = 0x70e78d; continue;
      case 0x70e78d:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e78d: mov cl, byte ptr [edi + 0x2e]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70e790: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e792: sete dl
        R.push((R.edx >>> 0)); // 70e795: push edx
        R.push((R.ecx >>> 0)); // 70e796: push ecx
        R.push((R.eax >>> 0)); // 70e797: push eax
        R.push(0x21e2); // 70e798: push 0x21e2
        pc = 0x70e7a9; continue; // 70e79d: jmp 0x70e7a9
      case 0x70e79f:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70e79f: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e7a1: sete dl
        R.push((R.edx >>> 0)); // 70e7a4: push edx
        R.push(0xffffffff); // 70e7a5: push -1
        R.push((R.eax >>> 0)); // 70e7a7: push eax
        R.push((R.ebx >>> 0)); // 70e7a8: push ebx
        pc = 0x70e7a9; continue;
      case 0x70e7a9:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e7a9: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e7af: call 0x6d6f70
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f79, 16); // 70e7b4: cmp bx, 0x1f79
        if (!R.zf) { pc = 0x70e8e2; continue; } // 70e7b9: jne 0x70e8e2
        pc = 0x70e7bf; continue;
      case 0x70e7bf:
        R.sub(R.m.u8(((R.esp + 0x10) | 0) >>> 0), 0x7, 8); // 70e7bf: cmp byte ptr [esp + 0x10], 7
        if (!R.zf) { pc = 0x70e84f; continue; } // 70e7c4: jne 0x70e84f
        pc = 0x70e7ca; continue;
      case 0x70e7ca:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e7ca: mov cl, byte ptr [edi + 0x27]
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 70e7cd: cmp cl, 1
        if (!R.zf) { pc = 0x70e7dc; continue; } // 70e7d0: jne 0x70e7dc
        pc = 0x70e7d2; continue;
      case 0x70e7d2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e7d2: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70e7d8: cmp al, 4
        if (R.cL) { pc = 0x70e7f2; continue; } // 70e7da: jl 0x70e7f2
        pc = 0x70e7dc; continue;
      case 0x70e7dc:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e7dc: test cl, cl
        if (!R.zf) { pc = 0x70e8e2; continue; } // 70e7de: jne 0x70e8e2
        pc = 0x70e7e4; continue;
      case 0x70e7e4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e7e4: mov al, byte ptr [edi + 0x103]
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 70e7ea: cmp al, 7
        if (R.cLE) { pc = 0x70e8e2; continue; } // 70e7ec: jle 0x70e8e2
        pc = 0x70e7f2; continue;
      case 0x70e7f2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e7f2: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e7f5: mov cl, byte ptr [edi + 0x102]
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 70e7fb: cmp dl, 1
        if (!R.zf) { pc = 0x70e818; continue; } // 70e7fe: jne 0x70e818
        pc = 0x70e800; continue;
      case 0x70e800:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 70e800: cmp cl, 2
        if (R.cL) { pc = 0x70e82e; continue; } // 70e803: jl 0x70e82e
        pc = 0x70e805; continue;
      case 0x70e805:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 70e805: cmp cl, 6
        if (!R.cLE) { pc = 0x70e82e; continue; } // 70e808: jg 0x70e82e
        pc = 0x70e80a; continue;
      case 0x70e80a:
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 70e80a: cmp al, 0xa
        if (R.cL) { pc = 0x70e82e; continue; } // 70e80c: jl 0x70e82e
        pc = 0x70e80e; continue;
      case 0x70e80e:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70e80e: cmp al, 0xb
        if (R.cLE) { pc = 0x70e8e2; continue; } // 70e810: jle 0x70e8e2
        pc = 0x70e816; continue;
      case 0x70e816:
        pc = 0x70e82e; continue; // 70e816: jmp 0x70e82e
      case 0x70e818:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 70e818: cmp cl, 2
        if (R.cL) { pc = 0x70e82e; continue; } // 70e81b: jl 0x70e82e
        pc = 0x70e81d; continue;
      case 0x70e81d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 70e81d: cmp cl, 6
        if (!R.cLE) { pc = 0x70e82e; continue; } // 70e820: jg 0x70e82e
        pc = 0x70e822; continue;
      case 0x70e822:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e822: test al, al
        if (R.cL) { pc = 0x70e82e; continue; } // 70e824: jl 0x70e82e
        pc = 0x70e826; continue;
      case 0x70e826:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e826: cmp al, 1
        if (R.cLE) { pc = 0x70e8e2; continue; } // 70e828: jle 0x70e8e2
        pc = 0x70e82e; continue;
      case 0x70e82e:
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e82e: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e834: push 0
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 70e836: test dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e838: mov dl, byte ptr [edi + 0x2e]
        R.push(0xffffffff); // 70e83b: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e83d: sete cl
        R.push(0xffffffff); // 70e840: push -1
        R.push((R.ecx >>> 0)); // 70e842: push ecx
        R.push((R.edx >>> 0)); // 70e843: push edx
        R.push((R.eax >>> 0)); // 70e844: push eax
        R.push(0x21e1); // 70e845: push 0x21e1
        pc = 0x70e8d7; continue; // 70e84a: jmp 0x70e8d7
      case 0x70e84f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e84f: mov al, byte ptr [esi + 0x102]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 70e855: cmp al, 2
        if (R.cL) { pc = 0x70e85d; continue; } // 70e857: jl 0x70e85d
        pc = 0x70e859; continue;
      case 0x70e859:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e859: cmp al, 6
        if (R.cLE) { pc = 0x70e89b; continue; } // 70e85b: jle 0x70e89b
        pc = 0x70e85d; continue;
      case 0x70e85d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e85d: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e860: cmp al, 1
        if (!R.zf) { pc = 0x70e86d; continue; } // 70e862: jne 0x70e86d
        pc = 0x70e864; continue;
      case 0x70e864:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x4, 8); // 70e864: cmp byte ptr [edi + 0x103], 4
        if (R.cL) { pc = 0x70e87a; continue; } // 70e86b: jl 0x70e87a
        pc = 0x70e86d; continue;
      case 0x70e86d:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e86d: test al, al
        if (!R.zf) { pc = 0x70e89b; continue; } // 70e86f: jne 0x70e89b
        pc = 0x70e871; continue;
      case 0x70e871:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x7, 8); // 70e871: cmp byte ptr [edi + 0x103], 7
        if (R.cLE) { pc = 0x70e89b; continue; } // 70e878: jle 0x70e89b
        pc = 0x70e87a; continue;
      case 0x70e87a:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e87a: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e87d: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e880: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e886: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e888: test cl, cl
        R.push(0xffffffff); // 70e88a: push -1
        R.push(0xffffffff); // 70e88c: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e88e: sete cl
        R.push((R.ecx >>> 0)); // 70e891: push ecx
        R.push((R.edx >>> 0)); // 70e892: push edx
        R.push((R.eax >>> 0)); // 70e893: push eax
        R.push(0x21df); // 70e894: push 0x21df
        pc = 0x70e8d7; continue; // 70e899: jmp 0x70e8d7
      case 0x70e89b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e89b: mov al, byte ptr [edi + 0x27]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 70e89e: cmp al, 1
        if (!R.zf) { pc = 0x70e8ab; continue; } // 70e8a0: jne 0x70e8ab
        pc = 0x70e8a2; continue;
      case 0x70e8a2:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x4, 8); // 70e8a2: cmp byte ptr [edi + 0x103], 4
        if (R.cL) { pc = 0x70e8b8; continue; } // 70e8a9: jl 0x70e8b8
        pc = 0x70e8ab; continue;
      case 0x70e8ab:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e8ab: test al, al
        if (!R.zf) { pc = 0x70e8e2; continue; } // 70e8ad: jne 0x70e8e2
        pc = 0x70e8af; continue;
      case 0x70e8af:
        R.sub(R.m.u8(((R.edi + 0x103) | 0) >>> 0), 0x7, 8); // 70e8af: cmp byte ptr [edi + 0x103], 7
        if (R.cLE) { pc = 0x70e8e2; continue; } // 70e8b6: jle 0x70e8e2
        pc = 0x70e8b8; continue;
      case 0x70e8b8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e8b8: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e8bb: mov dl, byte ptr [edi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e8be: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e8c4: push 0
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 70e8c6: test cl, cl
        R.push(0xffffffff); // 70e8c8: push -1
        R.push(0xffffffff); // 70e8ca: push -1
        R.ecx = ((R.ecx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 70e8cc: sete cl
        R.push((R.ecx >>> 0)); // 70e8cf: push ecx
        R.push((R.edx >>> 0)); // 70e8d0: push edx
        R.push((R.eax >>> 0)); // 70e8d1: push eax
        R.push(0x21e0); // 70e8d2: push 0x21e0
        pc = 0x70e8d7; continue;
      case 0x70e8d7:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e8d7: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e8dd: call 0x6d6f70
        pc = 0x70e8e2; continue;
      case 0x70e8e2:
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e8e2: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.ebp >>> 0)); // 70e8e8: push ebp
        R.call(0x6cb650, { n: 1, thisEcx: false, calleeClean: true }); // 70e8e9: call 0x6cb650
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e8ee: test al, al
        if (!R.zf) { pc = 0x70e9c2; continue; } // 70e8f0: jne 0x70e9c2
        pc = 0x70e8f6; continue;
      case 0x70e8f6:
        R.push(0x9); // 70e8f6: push 9
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e8f8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e8fd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e900: test eax, eax
        if (!R.zf) { pc = 0x70e9a8; continue; } // 70e902: jne 0x70e9a8
        pc = 0x70e908; continue;
      case 0x70e908:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e908: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e90b: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e911: push 0
        R.push(0xffffffff); // 70e913: push -1
        R.push(0xffffffff); // 70e915: push -1
        R.push((R.ecx >>> 0)); // 70e917: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e918: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70e91e: push -1
        R.push((R.eax >>> 0)); // 70e920: push eax
        R.push(0x20df); // 70e921: push 0x20df
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e926: call 0x6d6f70
        R.push(0x3); // 70e92b: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e92d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e932: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e935: test eax, eax
        if (!R.zf) { pc = 0x70e95c; continue; } // 70e937: jne 0x70e95c
        pc = 0x70e939; continue;
      case 0x70e939:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e939: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e93c: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e942: push 0
        R.push(0xffffffff); // 70e944: push -1
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e946: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70e94c: push -1
        R.push((R.edx >>> 0)); // 70e94e: push edx
        R.push(0xffffffff); // 70e94f: push -1
        R.push((R.eax >>> 0)); // 70e951: push eax
        R.push(0x20e0); // 70e952: push 0x20e0
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e957: call 0x6d6f70
        pc = 0x70e95c; continue;
      case 0x70e95c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e95c: mov al, byte ptr [esp + 0x10]
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 70e960: cmp al, 6
        if (R.zf) { pc = 0x70e977; continue; } // 70e962: je 0x70e977
        pc = 0x70e964; continue;
      case 0x70e964:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 70e964: cmp al, 3
        if (R.zf) { pc = 0x70e977; continue; } // 70e966: je 0x70e977
        pc = 0x70e968; continue;
      case 0x70e968:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70e968: cmp al, 4
        if (R.zf) { pc = 0x70e977; continue; } // 70e96a: je 0x70e977
        pc = 0x70e96c; continue;
      case 0x70e96c:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 70e96c: cmp al, 5
        if (R.zf) { pc = 0x70e977; continue; } // 70e96e: je 0x70e977
        pc = 0x70e970; continue;
      case 0x70e970:
        R.sub(((R.ebx >>> 0) & 0xffff), 0x1f7a, 16); // 70e970: cmp bx, 0x1f7a
        if (!R.zf) { pc = 0x70e9a8; continue; } // 70e975: jne 0x70e9a8
        pc = 0x70e977; continue;
      case 0x70e977:
        R.push(0x2); // 70e977: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70e979: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70e97e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 70e981: test eax, eax
        if (!R.zf) { pc = 0x70e9a8; continue; } // 70e983: jne 0x70e9a8
        pc = 0x70e985; continue;
      case 0x70e985:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e985: mov cl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e988: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e98e: push 0
        R.push(0xffffffff); // 70e990: push -1
        R.push(0xffffffff); // 70e992: push -1
        R.push((R.ecx >>> 0)); // 70e994: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70e995: mov ecx, dword ptr [eax + 0x8f7a]
        R.push(0xffffffff); // 70e99b: push -1
        R.push((R.eax >>> 0)); // 70e99d: push eax
        R.push(0x20d9); // 70e99e: push 0x20d9
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70e9a3: call 0x6d6f70
        pc = 0x70e9a8; continue;
      case 0x70e9a8:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 70e9a8: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e9ac: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70e9b2: push edx
        R.push((R.esi >>> 0)); // 70e9b3: push esi
        R.call(0x6bb8d0, { n: 2, thisEcx: true, calleeClean: true }); // 70e9b4: call 0x6bb8d0
        R.push(0x0); // 70e9b9: push 0
        R.ecx = ((R.esi >>> 0)) | 0; // 70e9bb: mov ecx, esi
        R.call(0x716e10, { n: 1, thisEcx: true, calleeClean: true }); // 70e9bd: call 0x716e10
        pc = 0x70e9c2; continue;
      case 0x70e9c2:
        R.edi = (R.pop()) | 0; // 70e9c2: pop edi
        R.esi = (R.pop()) | 0; // 70e9c3: pop esi
        R.ebp = (R.pop()) | 0; // 70e9c4: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70e9c5: mov al, 1
        R.ebx = (R.pop()) | 0; // 70e9c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 70e9c8: add esp, 0x220
        return R.ret(4); // 70e9ce: ret 0x10
      case 0x70e9d1:
        R.sub(R.m.u8(((R.esi + 0x102) | 0) >>> 0), 0x4, 8); // 70e9d1: cmp byte ptr [esi + 0x102], 4
        if (!R.zf) { pc = 0x70ea2b; continue; } // 70e9d8: jne 0x70ea2b
        pc = 0x70e9da; continue;
      case 0x70e9da:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e9da: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70e9e0: test al, al
        if (R.zf) { pc = 0x70e9e8; continue; } // 70e9e2: je 0x70e9e8
        pc = 0x70e9e4; continue;
      case 0x70e9e4:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70e9e4: cmp al, 0xb
        if (!R.zf) { pc = 0x70ea2b; continue; } // 70e9e6: jne 0x70ea2b
        pc = 0x70e9e8; continue;
      case 0x70e9e8:
        R.sub(((R.edi >>> 0) & 0xffff), 0xc8, 16); // 70e9e8: cmp di, 0xc8
        if (R.cLE) { pc = 0x70ea2b; continue; } // 70e9ed: jle 0x70ea2b
        pc = 0x70e9ef; continue;
      case 0x70e9ef:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e9ef: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70e9f2: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70e9f5: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70e9fb: push 0
        R.push(0xffffffff); // 70e9fd: push -1
        R.push(0xffffffff); // 70e9ff: push -1
        R.push((R.ecx >>> 0)); // 70ea01: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ea02: mov ecx, dword ptr [eax + 0x8f7a]
        R.push((R.edx >>> 0)); // 70ea08: push edx
        R.push((R.eax >>> 0)); // 70ea09: push eax
        R.push(0x1ffd); // 70ea0a: push 0x1ffd
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ea0f: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ea14: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70ea1a: push 0
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4782) | 0) >>> 0), 0xfffffed4, 32)); // 70ea1c: add dword ptr [eax + 0x4782], 0xfffffed4
        pc = 0x70eaac; continue; // 70ea26: jmp 0x70eaac
      case 0x70ea2b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70ea2b: test bl, bl
        if (R.zf) { pc = 0x70ea52; continue; } // 70ea2d: je 0x70ea52
        pc = 0x70ea2f; continue;
      case 0x70ea2f:
        R.ecx = (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) << 24 >> 24)) | 0; // 70ea2f: movsx ecx, byte ptr [esp + 0x23c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea37: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ea3a: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70ea40: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea41: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70ea44: push -1
        R.push(0xffffffff); // 70ea46: push -1
        R.push((R.edx >>> 0)); // 70ea48: push edx
        R.push((R.ecx >>> 0)); // 70ea49: push ecx
        R.push((R.eax >>> 0)); // 70ea4a: push eax
        R.push(0x21d8); // 70ea4b: push 0x21d8
        pc = 0x70ea90; continue; // 70ea50: jmp 0x70ea90
      case 0x70ea52:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea52: mov cl, byte ptr [esp + 0x23c]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ea59: mov eax, dword ptr [esi + 0x19e]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 70ea5f: cmp cl, 5
        if (!R.zf) { pc = 0x70ea7a; continue; } // 70ea62: jne 0x70ea7a
        pc = 0x70ea64; continue;
      case 0x70ea64:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea64: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea67: mov cl, byte ptr [esi + 0x2e]
        R.push(0x5); // 70ea6a: push 5
        R.push(0xffffffff); // 70ea6c: push -1
        R.push(0xffffffff); // 70ea6e: push -1
        R.push((R.edx >>> 0)); // 70ea70: push edx
        R.push((R.ecx >>> 0)); // 70ea71: push ecx
        R.push((R.eax >>> 0)); // 70ea72: push eax
        R.push(0x1f85); // 70ea73: push 0x1f85
        pc = 0x70ea90; continue; // 70ea78: jmp 0x70ea90
      case 0x70ea7a:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70ea7a: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea7d: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 70ea80: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ea81: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70ea84: push -1
        R.push(0xffffffff); // 70ea86: push -1
        R.push((R.ecx >>> 0)); // 70ea88: push ecx
        R.push((R.edx >>> 0)); // 70ea89: push edx
        R.push((R.eax >>> 0)); // 70ea8a: push eax
        R.push(0x1f84); // 70ea8b: push 0x1f84
        pc = 0x70ea90; continue;
      case 0x70ea90:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ea90: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ea96: call 0x6d6f70
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70ea9b: mov eax, dword ptr [esi + 0x19e]
        R.push((R.esi >>> 0)); // 70eaa1: push esi
        R.m.w32(((R.eax + 0x4782) | 0) >>> 0, R.add(R.m.u32(((R.eax + 0x4782) | 0) >>> 0), 0xfffffed4, 32)); // 70eaa2: add dword ptr [eax + 0x4782], 0xfffffed4
        pc = 0x70eaac; continue;
      case 0x70eaac:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eaac: mov al, byte ptr [esi + 0x27]
        R.push(0x1); // 70eaaf: push 1
        R.push(0x0); // 70eab1: push 0
        R.push((R.eax >>> 0)); // 70eab3: push eax
        R.push(0x3); // 70eab4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70eab6: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eabb: mov cl, byte ptr [esi + 0x103]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eac1: mov dl, byte ptr [esi + 0x102]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70eac7: add esp, 4
        R.push((R.eax >>> 0)); // 70eaca: push eax
        R.push((R.ecx >>> 0)); // 70eacb: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70eacc: mov ecx, dword ptr [esi + 0x19e]
        R.push((R.edx >>> 0)); // 70ead2: push edx
        R.call(0x6cd770, { n: 7, thisEcx: true, calleeClean: true }); // 70ead3: call 0x6cd770
        pc = 0x70ead8; continue;
      case 0x70ead8:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ead8: mov cl, byte ptr [esi + 0x12]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x14, 16)); // 70eadb: add word ptr [esi + 0x35], 0x14
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70eae0: inc cl
        R.push(0x2); // 70eae2: push 2
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70eae4: mov byte ptr [esi + 0x12], cl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 70eae7: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eaec: mov cl, byte ptr [esi + 0x2b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 70eaef: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70eaf2: inc al
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 70eaf4: mov word ptr [esi + 0x198], bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70eafb: add cl, al
        R.edi = (R.pop()) | 0; // 70eafd: pop edi
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70eafe: mov byte ptr [esi + 0x2b], cl
        R.esi = (R.pop()) | 0; // 70eb01: pop esi
        R.ebp = (R.pop()) | 0; // 70eb02: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70eb03: mov al, 1
        R.ebx = (R.pop()) | 0; // 70eb05: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 70eb06: add esp, 0x220
        return R.ret(4); // 70eb0c: ret 0x10
      case 0x70eb0f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb0f: mov al, byte ptr [esi + 0x12]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb12: mov cl, byte ptr [esi + 0x2b]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0x35) | 0) >>> 0), 0x1e, 16)); // 70eb15: add word ptr [esi + 0x35], 0x1e
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70eb1a: inc al
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 70eb1c: mov byte ptr [esi + 0x12], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x102) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb1f: mov al, byte ptr [esi + 0x102]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 70eb25: inc cl
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 70eb27: cmp al, 4
        R.m.w8(((R.esi + 0x2b) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 70eb29: mov byte ptr [esi + 0x2b], cl
        if (!R.zf) { pc = 0x70eb58; continue; } // 70eb2c: jne 0x70eb58
        pc = 0x70eb2e; continue;
      case 0x70eb2e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x103) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb2e: mov al, byte ptr [esi + 0x103]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 70eb34: test al, al
        if (R.zf) { pc = 0x70eb3c; continue; } // 70eb36: je 0x70eb3c
        pc = 0x70eb38; continue;
      case 0x70eb38:
        R.sub(((R.eax >>> 0) & 0xff), 0xb, 8); // 70eb38: cmp al, 0xb
        if (!R.zf) { pc = 0x70eb58; continue; } // 70eb3a: jne 0x70eb58
        pc = 0x70eb3c; continue;
      case 0x70eb3c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb3c: mov cl, byte ptr [esi + 0x27]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb3f: mov dl, byte ptr [esi + 0x2e]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70eb42: mov eax, dword ptr [esi + 0x19e]
        R.push(0x0); // 70eb48: push 0
        R.push(0xffffffff); // 70eb4a: push -1
        R.push(0xffffffff); // 70eb4c: push -1
        R.push((R.ecx >>> 0)); // 70eb4e: push ecx
        R.push((R.edx >>> 0)); // 70eb4f: push edx
        R.push((R.eax >>> 0)); // 70eb50: push eax
        R.push(0x1ffe); // 70eb51: push 0x1ffe
        pc = 0x70ebbd; continue; // 70eb56: jmp 0x70ebbd
      case 0x70eb58:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 70eb58: test bl, bl
        if (R.zf) { pc = 0x70eb7f; continue; } // 70eb5a: je 0x70eb7f
        pc = 0x70eb5c; continue;
      case 0x70eb5c:
        R.ecx = (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) << 24 >> 24)) | 0; // 70eb5c: movsx ecx, byte ptr [esp + 0x23c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb64: mov dl, byte ptr [esi + 0x27]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70eb67: mov eax, dword ptr [esi + 0x19e]
        R.push((R.ecx >>> 0)); // 70eb6d: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb6e: mov cl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70eb71: push -1
        R.push(0xffffffff); // 70eb73: push -1
        R.push((R.edx >>> 0)); // 70eb75: push edx
        R.push((R.ecx >>> 0)); // 70eb76: push ecx
        R.push((R.eax >>> 0)); // 70eb77: push eax
        R.push(0x21d6); // 70eb78: push 0x21d6
        pc = 0x70ebbd; continue; // 70eb7d: jmp 0x70ebbd
      case 0x70eb7f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x23c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb7f: mov cl, byte ptr [esp + 0x23c]
        R.eax = (R.m.u32(((R.esi + 0x19e) | 0) >>> 0)) | 0; // 70eb86: mov eax, dword ptr [esi + 0x19e]
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 70eb8c: cmp cl, 5
        if (!R.zf) { pc = 0x70eba7; continue; } // 70eb8f: jne 0x70eba7
        pc = 0x70eb91; continue;
      case 0x70eb91:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb91: mov dl, byte ptr [esi + 0x27]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70eb94: mov cl, byte ptr [esi + 0x2e]
        R.push(0x5); // 70eb97: push 5
        R.push(0xffffffff); // 70eb99: push -1
        R.push(0xffffffff); // 70eb9b: push -1
        R.push((R.edx >>> 0)); // 70eb9d: push edx
        R.push((R.ecx >>> 0)); // 70eb9e: push ecx
        R.push((R.eax >>> 0)); // 70eb9f: push eax
        R.push(0x1f66); // 70eba0: push 0x1f66
        pc = 0x70ebbd; continue; // 70eba5: jmp 0x70ebbd
      case 0x70eba7:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 70eba7: movsx edx, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ebaa: mov cl, byte ptr [esi + 0x27]
        R.push((R.edx >>> 0)); // 70ebad: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x2e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 70ebae: mov dl, byte ptr [esi + 0x2e]
        R.push(0xffffffff); // 70ebb1: push -1
        R.push(0xffffffff); // 70ebb3: push -1
        R.push((R.ecx >>> 0)); // 70ebb5: push ecx
        R.push((R.edx >>> 0)); // 70ebb6: push edx
        R.push((R.eax >>> 0)); // 70ebb7: push eax
        R.push(0x1f65); // 70ebb8: push 0x1f65
        pc = 0x70ebbd; continue;
      case 0x70ebbd:
        R.ecx = (R.m.u32(((R.eax + 0x8f7a) | 0) >>> 0)) | 0; // 70ebbd: mov ecx, dword ptr [eax + 0x8f7a]
        R.call(0x6d6f70, { n: 7, thisEcx: true, calleeClean: true }); // 70ebc3: call 0x6d6f70
        R.ecx = ((R.esi >>> 0)) | 0; // 70ebc8: mov ecx, esi
        R.call(0x6f0630, { n: 136, thisEcx: true, calleeClean: false }); // 70ebca: call 0x6f0630
        R.m.w16(((R.esi + 0x198) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 70ebcf: mov word ptr [esi + 0x198], bp
        R.edi = (R.pop()) | 0; // 70ebd6: pop edi
        R.esi = (R.pop()) | 0; // 70ebd7: pop esi
        R.ebp = (R.pop()) | 0; // 70ebd8: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 70ebd9: mov al, 1
        R.ebx = (R.pop()) | 0; // 70ebdb: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 70ebdc: add esp, 0x220
        return R.ret(4); // 70ebe2: ret 0x10
      case 0x70ebe5:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 70ebe5: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 70ebe9: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 70ebf0: push eax
        R.push((R.ecx >>> 0)); // 70ebf1: push ecx
        R.push(0x0); // 70ebf2: push 0
        R.push(0x0); // 70ebf4: push 0
        R.push(0xa16058); // 70ebf6: push 0xa16058
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 70ebfb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 70ec00: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 70ec03: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 70ec07: lea eax, [esp + 0x130]
        R.push(0x4755); // 70ec0e: push 0x4755
        R.push((R.edx >>> 0)); // 70ec13: push edx
        R.push((R.eax >>> 0)); // 70ec14: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 70ec15: call 0x90d130
        R.push((R.eax >>> 0)); // 70ec1a: push eax
        R.push(0x9870e8); // 70ec1b: push 0x9870e8
        R.push(0xae24d0); // 70ec20: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 70ec25: call 0x944c9f
        R.push(0x0); // 70ec2a: push 0
        R.push(0xae24d0); // 70ec2c: push 0xae24d0
        R.push(0x9870e0); // 70ec31: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 70ec36: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 70ec3b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 70ec3e: mov dword ptr [0xb67a34], 0
        pc = 0x70ec48; continue;
      case 0x70ec48:
        R.edi = (R.pop()) | 0; // 70ec48: pop edi
        R.esi = (R.pop()) | 0; // 70ec49: pop esi
        R.ebp = (R.pop()) | 0; // 70ec4a: pop ebp
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 70ec4b: xor al, al
        R.ebx = (R.pop()) | 0; // 70ec4d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x220, 32)) | 0; // 70ec4e: add esp, 0x220
        return R.ret(4); // 70ec54: ret 0x10
      default: throw new Error(`f_70dfd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
