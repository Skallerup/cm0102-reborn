// 0x5aa2d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54cfe0=1, 5aa0d0=0t, 5aa2d0=1tc, 5ac060=1tc, 5ac3b0=0t, 5e8290=9, 68d020=0t, 68d040=0t, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5aa2d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5aa2d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5aa2d0:
        R.push(0xffffffff); // 5aa2d0: push -1
        R.push(0x9595ea); // 5aa2d2: push 0x9595ea
        R.eax = (0) | 0; // 5aa2d7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5aa2dd: push eax
        /* fs */ // 5aa2de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 5aa2e5: sub esp, 0x410
        R.push((R.ebx >>> 0)); // 5aa2eb: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x424) | 0) >>> 0)) | 0; // 5aa2ec: mov ebx, dword ptr [esp + 0x424]
        R.push((R.ebp >>> 0)); // 5aa2f3: push ebp
        R.push((R.esi >>> 0)); // 5aa2f4: push esi
        R.push((R.edi >>> 0)); // 5aa2f5: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5aa2f6: mov edi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 5aa2f8: mov dword ptr [esp + 0x18], edi
        R.sub(((R.ebx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x1130) | 0) >>> 0), 16); // 5aa2fc: cmp bx, word ptr [edi + 0x1130]
        if (R.zf) { pc = 0x5aa5e6; continue; } // 5aa303: je 0x5aa5e6
        pc = 0x5aa309; continue;
      case 0x5aa309:
        R.push(0x0); // 5aa309: push 0
        R.call(0x5ac060, { n: 1, thisEcx: true, calleeClean: true }); // 5aa30b: call 0x5ac060
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa310: test eax, eax
        if (!R.zf) { pc = 0x5aa348; continue; } // 5aa312: jne 0x5aa348
        pc = 0x5aa314; continue;
      case 0x5aa314:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5aa314: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x220) | 0)) | 0; // 5aa318: lea ecx, [esp + 0x220]
        R.push((R.eax >>> 0)); // 5aa31f: push eax
        R.push((R.ecx >>> 0)); // 5aa320: push ecx
        R.push(0x0); // 5aa321: push 0
        R.push(0x0); // 5aa323: push 0
        R.push(0x9cc208); // 5aa325: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aa32a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aa32f: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5aa332: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x220) | 0)) | 0; // 5aa336: lea eax, [esp + 0x220]
        R.push(0x126); // 5aa33d: push 0x126
        R.push((R.edx >>> 0)); // 5aa342: push edx
        pc = 0x5aa63b; continue; // 5aa343: jmp 0x5aa63b
      case 0x5aa348:
        R.ecx = (R.m.u32(((R.edi + 0x112c) | 0) >>> 0)) | 0; // 5aa348: mov ecx, dword ptr [edi + 0x112c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5aa34e: test ecx, ecx
        if (R.zf) { pc = 0x5aa37e; continue; } // 5aa350: je 0x5aa37e
        pc = 0x5aa352; continue;
      case 0x5aa352:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + 0x1130) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa352: mov ax, word ptr [ecx + 0x1130]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebx >>> 0) & 0xffff), 16); // 5aa359: cmp ax, bx
        if (!R.zf) { pc = 0x5aa37e; continue; } // 5aa35c: jne 0x5aa37e
        pc = 0x5aa35e; continue;
      case 0x5aa35e:
        R.edx = ((R.eax >>> 0)) | 0; // 5aa35e: mov edx, eax
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5aa360: xor esi, esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.edi + 0x1130) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5aa362: mov si, word ptr [edi + 0x1130]
        R.edx = (R.logic((R.edx >>> 0) & 0xffff, 32)) | 0; // 5aa369: and edx, 0xffff
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5aa36f: inc edx
        R.sub((R.esi >>> 0), (R.edx >>> 0), 32); // 5aa370: cmp esi, edx
        if (!R.zf) { pc = 0x5aa377; continue; } // 5aa372: jne 0x5aa377
        pc = 0x5aa374; continue;
      case 0x5aa374:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5aa374: dec eax
        pc = 0x5aa378; continue; // 5aa375: jmp 0x5aa378
      case 0x5aa377:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5aa377: inc eax
        pc = 0x5aa378; continue;
      case 0x5aa378:
        R.push((R.eax >>> 0)); // 5aa378: push eax
        R.call(0x5aa2d0, { n: 1, thisEcx: true, calleeClean: true }); // 5aa379: call 0x5aa2d0
        pc = 0x5aa37e; continue;
      case 0x5aa37e:
        R.edx = (((R.edi + 0x8) | 0)) | 0; // 5aa37e: lea edx, [edi + 8]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x16e); // 5aa381: mov dword ptr [esp + 0x10], 0x16e
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5aa389: mov dword ptr [esp + 0x1c], edx
        pc = 0x5aa38d; continue;
      case 0x5aa38d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa38d: mov al, byte ptr [0xb64738]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aa392: xor ecx, ecx
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aa394: test al, al
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5aa396: mov dword ptr [esp + 0x14], ecx
        if (R.cLE) { pc = 0x5aa45e; continue; } // 5aa39a: jle 0x5aa45e
        pc = 0x5aa3a0; continue;
      case 0x5aa3a0:
        R.edi = (((R.edx + -0x8) | 0)) | 0; // 5aa3a0: lea edi, [edx - 8]
        R.ebx = (((R.edx + -0x4) | 0)) | 0; // 5aa3a3: lea ebx, [edx - 4]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa3a6: mov eax, edi
        pc = 0x5aa3a8; continue;
      case 0x5aa3a8:
        R.esi = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5aa3a8: movsx esi, cx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5aa3ab: mov ecx, dword ptr [eax]
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 5aa3ad: shl esi, 2
        R.sub(R.m.u32(((R.esi + R.ecx) | 0) >>> 0), 0x0, 32); // 5aa3b0: cmp dword ptr [esi + ecx], 0
        if (R.zf) { pc = 0x5aa3da; continue; } // 5aa3b4: je 0x5aa3da
        pc = 0x5aa3b6; continue;
      case 0x5aa3b6:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5aa3b6: mov edx, dword ptr [edi]
        R.ebp = (R.m.u32(((R.esi + R.edx) | 0) >>> 0)) | 0; // 5aa3b8: mov ebp, dword ptr [esi + edx]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa3bb: test ebp, ebp
        if (R.zf) { pc = 0x5aa3cf; continue; } // 5aa3bd: je 0x5aa3cf
        pc = 0x5aa3bf; continue;
      case 0x5aa3bf:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aa3bf: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa3c1: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aa3c6: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa3c7: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa3cc: add esp, 4
        pc = 0x5aa3cf; continue;
      case 0x5aa3cf:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5aa3cf: mov ecx, dword ptr [edi]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa3d1: mov eax, edi
        R.m.w32(((R.esi + R.ecx) | 0) >>> 0, 0x0); // 5aa3d3: mov dword ptr [esi + ecx], 0
        pc = 0x5aa3da; continue;
      case 0x5aa3da:
        R.ecx = ((R.ebx >>> 0)) | 0; // 5aa3da: mov ecx, ebx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aa3dc: mov edx, dword ptr [ecx]
        R.sub(R.m.u32(((R.edx + R.esi) | 0) >>> 0), 0x0, 32); // 5aa3de: cmp dword ptr [edx + esi], 0
        if (R.zf) { pc = 0x5aa408; continue; } // 5aa3e2: je 0x5aa408
        pc = 0x5aa3e4; continue;
      case 0x5aa3e4:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5aa3e4: mov eax, dword ptr [ebx]
        R.ebp = (R.m.u32(((R.esi + R.eax) | 0) >>> 0)) | 0; // 5aa3e6: mov ebp, dword ptr [esi + eax]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa3e9: test ebp, ebp
        if (R.zf) { pc = 0x5aa3fd; continue; } // 5aa3eb: je 0x5aa3fd
        pc = 0x5aa3ed; continue;
      case 0x5aa3ed:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aa3ed: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa3ef: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aa3f4: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa3f5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa3fa: add esp, 4
        pc = 0x5aa3fd; continue;
      case 0x5aa3fd:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5aa3fd: mov ecx, dword ptr [ebx]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa3ff: mov eax, edi
        R.m.w32(((R.esi + R.ecx) | 0) >>> 0, 0x0); // 5aa401: mov dword ptr [esi + ecx], 0
        pc = 0x5aa408; continue;
      case 0x5aa408:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5aa408: mov edx, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5aa40c: mov ecx, dword ptr [edx]
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 5aa40e: add ecx, esi
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5aa410: mov ebp, dword ptr [ecx]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa412: test ebp, ebp
        if (R.zf) { pc = 0x5aa439; continue; } // 5aa414: je 0x5aa439
        pc = 0x5aa416; continue;
      case 0x5aa416:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5aa416: test ebp, ebp
        if (R.zf) { pc = 0x5aa42a; continue; } // 5aa418: je 0x5aa42a
        pc = 0x5aa41a; continue;
      case 0x5aa41a:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5aa41a: mov ecx, ebp
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5aa41c: call 0x68d040
        R.push((R.ebp >>> 0)); // 5aa421: push ebp
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa422: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa427: add esp, 4
        pc = 0x5aa42a; continue;
      case 0x5aa42a:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5aa42a: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.edi >>> 0)) | 0; // 5aa42e: mov eax, edi
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5aa430: mov ecx, dword ptr [edx]
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, 0x0); // 5aa432: mov dword ptr [ecx + esi], 0
        pc = 0x5aa439; continue;
      case 0x5aa439:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5aa439: mov ecx, dword ptr [esp + 0x14]
        R.esi = ((R.esi & 0xffff0000) | (((((R.m.u8(((0xb64738) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5aa43d: movsx si, byte ptr [0xb64738]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5aa445: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 5aa446: cmp cx, si
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5aa449: mov dword ptr [esp + 0x14], ecx
        if (R.cL) { pc = 0x5aa3a8; continue; } // 5aa44d: jl 0x5aa3a8
        pc = 0x5aa453; continue;
      case 0x5aa453:
        R.ebx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 5aa453: mov ebx, dword ptr [esp + 0x430]
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5aa45a: mov edi, dword ptr [esp + 0x18]
        pc = 0x5aa45e; continue;
      case 0x5aa45e:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5aa45e: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.add((R.edx >>> 0), 0xc, 32)) | 0; // 5aa462: add edx, 0xc
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5aa465: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 5aa466: mov dword ptr [esp + 0x1c], edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5aa46a: mov dword ptr [esp + 0x10], eax
        if (!R.zf) { pc = 0x5aa38d; continue; } // 5aa46e: jne 0x5aa38d
        pc = 0x5aa474; continue;
      case 0x5aa474:
        R.esi = (R.m.u32(((R.edi + 0x112c) | 0) >>> 0)) | 0; // 5aa474: mov esi, dword ptr [edi + 0x112c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa47a: test esi, esi
        if (R.zf) { pc = 0x5aa4af; continue; } // 5aa47c: je 0x5aa4af
        pc = 0x5aa47e; continue;
      case 0x5aa47e:
        R.sub(R.m.u16(((R.esi + 0x1130) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5aa47e: cmp word ptr [esi + 0x1130], bx
        if (!R.zf) { pc = 0x5aa4af; continue; } // 5aa485: jne 0x5aa4af
        pc = 0x5aa487; continue;
      case 0x5aa487:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x1183) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa487: mov al, byte ptr [edi + 0x1183]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aa48d: test al, al
        if (R.zf) { pc = 0x5aa4af; continue; } // 5aa48f: je 0x5aa4af
        pc = 0x5aa491; continue;
      case 0x5aa491:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5aa491: test esi, esi
        if (R.zf) { pc = 0x5aa4a5; continue; } // 5aa493: je 0x5aa4a5
        pc = 0x5aa495; continue;
      case 0x5aa495:
        R.ecx = ((R.esi >>> 0)) | 0; // 5aa495: mov ecx, esi
        R.call(0x5aa0d0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa497: call 0x5aa0d0
        R.push((R.esi >>> 0)); // 5aa49c: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5aa49d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa4a2: add esp, 4
        pc = 0x5aa4a5; continue;
      case 0x5aa4a5:
        R.m.w32(((R.edi + 0x112c) | 0) >>> 0, 0x0); // 5aa4a5: mov dword ptr [edi + 0x112c], 0
        pc = 0x5aa4af; continue;
      case 0x5aa4af:
        R.push((R.ebx >>> 0)); // 5aa4af: push ebx
        R.m.w16(((R.edi + 0x1130) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 5aa4b0: mov word ptr [edi + 0x1130], bx
        R.call(0x54cfe0, { n: 1, thisEcx: false, calleeClean: false }); // 5aa4b7: call 0x54cfe0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa4bc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa4bf: test eax, eax
        if (R.zf) { pc = 0x5aa4cc; continue; } // 5aa4c1: je 0x5aa4cc
        pc = 0x5aa4c3; continue;
      case 0x5aa4c3:
        R.m.w8(((R.edi + 0x1132) | 0) >>> 0, 0x1); // 5aa4c3: mov byte ptr [edi + 0x1132], 1
        pc = 0x5aa4d3; continue; // 5aa4ca: jmp 0x5aa4d3
      case 0x5aa4cc:
        R.m.w8(((R.edi + 0x1132) | 0) >>> 0, 0x0); // 5aa4cc: mov byte ptr [edi + 0x1132], 0
        pc = 0x5aa4d3; continue;
      case 0x5aa4d3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa4d3: mov al, byte ptr [0xb64738]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5aa4d8: xor ecx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5aa4da: mov dword ptr [esp + 0x10], ecx
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 5aa4de: or ebx, 0xffffffff
        pc = 0x5aa4e1; continue;
      case 0x5aa4e1:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 5aa4e1: xor ebp, ebp
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5aa4e3: test al, al
        if (R.cLE) { pc = 0x5aa5cd; continue; } // 5aa4e5: jle 0x5aa5cd
        pc = 0x5aa4eb; continue;
      case 0x5aa4eb:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5aa4eb: movsx eax, cx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 5aa4ee: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5aa4f1: mov eax, dword ptr [esp + 0x18]
        R.edi = (((R.eax + R.edx * 4) | 0)) | 0; // 5aa4f5: lea edi, [eax + edx*4]
        pc = 0x5aa4f8; continue;
      case 0x5aa4f8:
        R.push(0xe); // 5aa4f8: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5aa4fa: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa4ff: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5aa502: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa506: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x0); // 5aa508: mov dword ptr [esp + 0x428], 0
        if (R.zf) { pc = 0x5aa51e; continue; } // 5aa513: je 0x5aa51e
        pc = 0x5aa515; continue;
      case 0x5aa515:
        R.ecx = ((R.eax >>> 0)) | 0; // 5aa515: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5aa517: call 0x68d020
        pc = 0x5aa520; continue; // 5aa51c: jmp 0x5aa520
      case 0x5aa51e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aa51e: xor eax, eax
        pc = 0x5aa520; continue;
      case 0x5aa520:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5aa520: mov ecx, dword ptr [edi]
        R.push(0xe); // 5aa522: push 0xe
        R.esi = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5aa524: movsx esi, bp
        R.esi = (R.shl((R.esi >>> 0), 0x2, 32)) | 0; // 5aa527: shl esi, 2
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.ebx >>> 0)); // 5aa52a: mov dword ptr [esp + 0x42c], ebx
        R.m.w32(((R.esi + R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 5aa531: mov dword ptr [esi + ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5aa534: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa539: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5aa53c: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa540: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x1); // 5aa542: mov dword ptr [esp + 0x428], 1
        if (R.zf) { pc = 0x5aa558; continue; } // 5aa54d: je 0x5aa558
        pc = 0x5aa54f; continue;
      case 0x5aa54f:
        R.ecx = ((R.eax >>> 0)) | 0; // 5aa54f: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5aa551: call 0x68d020
        pc = 0x5aa55a; continue; // 5aa556: jmp 0x5aa55a
      case 0x5aa558:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aa558: xor eax, eax
        pc = 0x5aa55a; continue;
      case 0x5aa55a:
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5aa55a: mov edx, dword ptr [edi + 4]
        R.push(0xe); // 5aa55d: push 0xe
        R.m.w32(((R.esp + 0x42c) | 0) >>> 0, (R.ebx >>> 0)); // 5aa55f: mov dword ptr [esp + 0x42c], ebx
        R.m.w32(((R.edx + R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5aa566: mov dword ptr [edx + esi], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5aa569: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5aa56e: add esp, 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5aa571: mov dword ptr [esp + 0x14], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5aa575: test eax, eax
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0x2); // 5aa577: mov dword ptr [esp + 0x428], 2
        if (R.zf) { pc = 0x5aa58d; continue; } // 5aa582: je 0x5aa58d
        pc = 0x5aa584; continue;
      case 0x5aa584:
        R.ecx = ((R.eax >>> 0)) | 0; // 5aa584: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5aa586: call 0x68d020
        pc = 0x5aa58f; continue; // 5aa58b: jmp 0x5aa58f
      case 0x5aa58d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aa58d: xor eax, eax
        pc = 0x5aa58f; continue;
      case 0x5aa58f:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5aa58f: mov ecx, dword ptr [edi + 8]
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebx >>> 0)); // 5aa592: mov dword ptr [esp + 0x428], ebx
        R.m.w32(((R.ecx + R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5aa599: mov dword ptr [ecx + esi], eax
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5aa59c: mov edx, dword ptr [edi]
        R.sub(R.m.u32(((R.esi + R.edx) | 0) >>> 0), 0x0, 32); // 5aa59e: cmp dword ptr [esi + edx], 0
        if (R.zf) { pc = 0x5aa606; continue; } // 5aa5a2: je 0x5aa606
        pc = 0x5aa5a4; continue;
      case 0x5aa5a4:
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5aa5a4: mov eax, dword ptr [edi + 4]
        R.sub(R.m.u32(((R.eax + R.esi) | 0) >>> 0), 0x0, 32); // 5aa5a7: cmp dword ptr [eax + esi], 0
        if (R.zf) { pc = 0x5aa606; continue; } // 5aa5ab: je 0x5aa606
        pc = 0x5aa5ad; continue;
      case 0x5aa5ad:
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 5aa5ad: mov ecx, dword ptr [edi + 8]
        R.sub(R.m.u32(((R.ecx + R.esi) | 0) >>> 0), 0x0, 32); // 5aa5b0: cmp dword ptr [ecx + esi], 0
        if (R.zf) { pc = 0x5aa606; continue; } // 5aa5b4: je 0x5aa606
        pc = 0x5aa5b6; continue;
      case 0x5aa5b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5aa5b6: mov al, byte ptr [0xb64738]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 5aa5bb: inc ebp
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5aa5bc: movsx dx, al
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edx >>> 0) & 0xffff), 16); // 5aa5c0: cmp bp, dx
        if (R.cL) { pc = 0x5aa4f8; continue; } // 5aa5c3: jl 0x5aa4f8
        pc = 0x5aa5c9; continue;
      case 0x5aa5c9:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5aa5c9: mov ecx, dword ptr [esp + 0x10]
        pc = 0x5aa5cd; continue;
      case 0x5aa5cd:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 5aa5cd: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), 0x16e, 16); // 5aa5ce: cmp cx, 0x16e
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 5aa5d3: mov dword ptr [esp + 0x10], ecx
        if (R.cL) { pc = 0x5aa4e1; continue; } // 5aa5d7: jl 0x5aa4e1
        pc = 0x5aa5dd; continue;
      case 0x5aa5dd:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5aa5dd: mov ecx, dword ptr [esp + 0x18]
        R.call(0x5ac3b0, { n: 0, thisEcx: true, calleeClean: false }); // 5aa5e1: call 0x5ac3b0
        pc = 0x5aa5e6; continue;
      case 0x5aa5e6:
        R.eax = (0x1) | 0; // 5aa5e6: mov eax, 1
        pc = 0x5aa5eb; continue;
      case 0x5aa5eb:
        R.ecx = (R.m.u32(((R.esp + 0x420) | 0) >>> 0)) | 0; // 5aa5eb: mov ecx, dword ptr [esp + 0x420]
        R.edi = (R.pop()) | 0; // 5aa5f2: pop edi
        R.esi = (R.pop()) | 0; // 5aa5f3: pop esi
        R.ebp = (R.pop()) | 0; // 5aa5f4: pop ebp
        R.ebx = (R.pop()) | 0; // 5aa5f5: pop ebx
        /* fs */ // 5aa5f6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 5aa5fd: add esp, 0x41c
        return R.ret(1); // 5aa603: ret 4
      case 0x5aa606:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5aa606: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x320) | 0)) | 0; // 5aa60d: lea ecx, [esp + 0x320]
        R.push((R.eax >>> 0)); // 5aa614: push eax
        R.push((R.ecx >>> 0)); // 5aa615: push ecx
        R.push(0x0); // 5aa616: push 0
        R.push(0x0); // 5aa618: push 0
        R.push(0x9cc208); // 5aa61a: push 0x9cc208
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5aa61f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5aa624: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 5aa627: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x320) | 0)) | 0; // 5aa62e: lea eax, [esp + 0x320]
        R.push(0x170); // 5aa635: push 0x170
        R.push((R.edx >>> 0)); // 5aa63a: push edx
        pc = 0x5aa63b; continue;
      case 0x5aa63b:
        R.push((R.eax >>> 0)); // 5aa63b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5aa63c: call 0x90d130
        R.push((R.eax >>> 0)); // 5aa641: push eax
        R.push(0x9870e8); // 5aa642: push 0x9870e8
        R.push(0xae24d0); // 5aa647: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5aa64c: call 0x944c9f
        R.push(0x0); // 5aa651: push 0
        R.push(0xae24d0); // 5aa653: push 0xae24d0
        R.push(0x9870e0); // 5aa658: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5aa65d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5aa662: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5aa665: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5aa66f: xor eax, eax
        pc = 0x5aa5eb; continue; // 5aa671: jmp 0x5aa5eb
      default: throw new Error(`f_5aa2d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
