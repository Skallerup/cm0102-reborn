// 0x896290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54a110=0t, 5e8290=9, 600a50=5, 7e4750=3, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_896290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x896290;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x896290:
        R.push((R.ebp >>> 0)); // 896290: push ebp
        R.ebp = ((R.esp >>> 0)) | 0; // 896291: mov ebp, esp
        R.esp = (R.logic((R.esp >>> 0) & 0xfffffff8, 32)) | 0; // 896293: and esp, 0xfffffff8
        R.push(0xffffffff); // 896296: push -1
        R.push(0x96334b); // 896298: push 0x96334b
        R.eax = (0) | 0; // 89629d: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 8962a3: push eax
        /* fs */ // 8962a4: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x24c, 32)) | 0; // 8962ab: sub esp, 0x24c
        R.push((R.ebx >>> 0)); // 8962b1: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 8962b2: mov ebx, ecx
        R.push((R.esi >>> 0)); // 8962b4: push esi
        R.push((R.edi >>> 0)); // 8962b5: push edi
        R.ecx = (((R.esp + 0x38) | 0)) | 0; // 8962b6: lea ecx, [esp + 0x38]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 8962ba: call 0x54a110
        R.edi = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8962bf: mov edi, dword ptr [ebp + 8]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 8962c2: xor esi, esi
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 8962c4: cmp edi, esi
        R.m.w32(((R.esp + 0x260) | 0) >>> 0, (R.esi >>> 0)); // 8962c6: mov dword ptr [esp + 0x260], esi
        if (!R.zf) { pc = 0x896344; continue; } // 8962cd: jne 0x896344
        pc = 0x8962cf; continue;
      case 0x8962cf:
        R.eax = (((R.esp + 0x58) | 0)) | 0; // 8962cf: lea eax, [esp + 0x58]
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 8962d3: lea ecx, [esp + 0x158]
        R.push((R.eax >>> 0)); // 8962da: push eax
        R.push((R.ecx >>> 0)); // 8962db: push ecx
        R.push((R.esi >>> 0)); // 8962dc: push esi
        R.push((R.esi >>> 0)); // 8962dd: push esi
        R.push(0xa8b908); // 8962de: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8962e3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8962e8: add esp, 0x14
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 8962eb: lea edx, [esp + 0x58]
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 8962ef: lea eax, [esp + 0x158]
        R.push(0x1f9); // 8962f6: push 0x1f9
        R.push((R.edx >>> 0)); // 8962fb: push edx
        R.push((R.eax >>> 0)); // 8962fc: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8962fd: call 0x90d130
        R.push((R.eax >>> 0)); // 896302: push eax
        R.push(0x9870e8); // 896303: push 0x9870e8
        R.push(0xae24d0); // 896308: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 89630d: call 0x944c9f
        R.push((R.esi >>> 0)); // 896312: push esi
        R.push(0xae24d0); // 896313: push 0xae24d0
        R.push(0x9870e0); // 896318: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 89631d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 896322: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 896325: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 89632b: xor eax, eax
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 89632d: mov ecx, dword ptr [esp + 0x258]
        /* fs */ // 896334: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 89633b: pop edi
        R.esi = (R.pop()) | 0; // 89633c: pop esi
        R.ebx = (R.pop()) | 0; // 89633d: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 89633e: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 896340: pop ebp
        return R.ret(1); // 896341: ret 4
      case 0x896344:
        R.eax = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 896344: mov eax, dword ptr [edi + 0x1c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 896347: cmp eax, esi
        if (R.zf) { pc = 0x89635d; continue; } // 896349: je 0x89635d
        pc = 0x89634b; continue;
      case 0x89634b:
        R.push((R.esi >>> 0)); // 89634b: push esi
        R.push((R.esi >>> 0)); // 89634c: push esi
        R.push(0x1); // 89634d: push 1
        R.push((R.esi >>> 0)); // 89634f: push esi
        R.push((R.eax >>> 0)); // 896350: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 896351: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 896356: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 896359: test eax, eax
        if (!R.zf) { pc = 0x896376; continue; } // 89635b: jne 0x896376
        pc = 0x89635d; continue;
      case 0x89635d:
        R.eax = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 89635d: mov eax, dword ptr [edi + 0x20]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 896360: cmp eax, esi
        if (R.zf) { pc = 0x89638f; continue; } // 896362: je 0x89638f
        pc = 0x896364; continue;
      case 0x896364:
        R.push((R.esi >>> 0)); // 896364: push esi
        R.push((R.esi >>> 0)); // 896365: push esi
        R.push(0x1); // 896366: push 1
        R.push((R.esi >>> 0)); // 896368: push esi
        R.push((R.eax >>> 0)); // 896369: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 89636a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89636f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 896372: test eax, eax
        if (R.zf) { pc = 0x89638f; continue; } // 896374: je 0x89638f
        pc = 0x896376; continue;
      case 0x896376:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 896376: xor eax, eax
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 896378: mov ecx, dword ptr [esp + 0x258]
        /* fs */ // 89637f: mov dword ptr fs:[0], ecx
        R.edi = (R.pop()) | 0; // 896386: pop edi
        R.esi = (R.pop()) | 0; // 896387: pop esi
        R.ebx = (R.pop()) | 0; // 896388: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 896389: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 89638b: pop ebp
        return R.ret(1); // 89638c: ret 4
      case 0x89638f:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 89638f: mov dword ptr [esp + 0x18], esi
        pc = 0x896393; continue;
      case 0x896393:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 896393: test esi, esi
        if (!R.zf) { pc = 0x89639c; continue; } // 896395: jne 0x89639c
        pc = 0x896397; continue;
      case 0x896397:
        R.ecx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 896397: mov ecx, dword ptr [edi + 0x1c]
        pc = 0x89639f; continue; // 89639a: jmp 0x89639f
      case 0x89639c:
        R.ecx = (R.m.u32(((R.edi + 0x20) | 0) >>> 0)) | 0; // 89639c: mov ecx, dword ptr [edi + 0x20]
        pc = 0x89639f; continue;
      case 0x89639f:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 89639f: test ecx, ecx
        if (!R.zf) { pc = 0x89640b; continue; } // 8963a1: jne 0x89640b
        pc = 0x8963a3; continue;
      case 0x8963a3:
        R.ecx = (((R.esp + 0x158) | 0)) | 0; // 8963a3: lea ecx, [esp + 0x158]
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 8963aa: lea edx, [esp + 0x58]
        R.push((R.ecx >>> 0)); // 8963ae: push ecx
        R.push((R.edx >>> 0)); // 8963af: push edx
        R.push(0x0); // 8963b0: push 0
        R.push(0x0); // 8963b2: push 0
        R.push(0xa8b908); // 8963b4: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8963b9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8963be: add esp, 0x14
        R.eax = (((R.esp + 0x158) | 0)) | 0; // 8963c1: lea eax, [esp + 0x158]
        R.ecx = (((R.esp + 0x58) | 0)) | 0; // 8963c8: lea ecx, [esp + 0x58]
        R.push(0x20a); // 8963cc: push 0x20a
        R.push((R.eax >>> 0)); // 8963d1: push eax
        R.push((R.ecx >>> 0)); // 8963d2: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 8963d3: call 0x90d130
        R.push((R.eax >>> 0)); // 8963d8: push eax
        R.push(0x9870e8); // 8963d9: push 0x9870e8
        R.push(0xae24d0); // 8963de: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 8963e3: call 0x944c9f
        R.push(0x0); // 8963e8: push 0
        R.push(0xae24d0); // 8963ea: push 0xae24d0
        R.push(0x9870e0); // 8963ef: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 8963f4: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 8963f9: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 8963fc: mov dword ptr [0xb67a34], 0
        pc = 0x896545; continue; // 896406: jmp 0x896545
      case 0x89640b:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 89640b: mov eax, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 89640d: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 896410: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 896413: add edx, eax
        R.eax = (R.m.u32(((R.ebx + 0x601) | 0) >>> 0)) | 0; // 896415: mov eax, dword ptr [ebx + 0x601]
        R.eax = (((R.m.u16(((R.edx + R.eax) | 0) >>> 0)) << 16 >> 16)) | 0; // 89641b: movsx eax, word ptr [edx + eax]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 89641f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 896422: mov eax, dword ptr [ebx]
        R.esi = (((R.eax + R.edx * 8) | 0)) | 0; // 896424: lea esi, [eax + edx*8]
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 896427: lea edx, [esp + 0x38]
        R.push((R.edx >>> 0)); // 89642b: push edx
        R.push((R.ecx >>> 0)); // 89642c: push ecx
        R.push((R.edi >>> 0)); // 89642d: push edi
        R.call(0x7e4750, { n: 3, thisEcx: false, calleeClean: false }); // 89642e: call 0x7e4750
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 896433: add esp, 0xc
        R.m.w16(((R.esi + 0x2) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x2) | 0) >>> 0), 1, 16)); // 896436: inc word ptr [esi + 2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 89643a: mov al, byte ptr [esp + 0x51]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x52) | 0) >>> 0)) & 0xff) << 0)) | 0; // 89643e: mov cl, byte ptr [esp + 0x52]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 896442: mov dx, word ptr [esi + 2]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 896446: cmp al, cl
        if (R.cLE) { pc = 0x896455; continue; } // 896448: jle 0x896455
        pc = 0x89644a; continue;
      case 0x89644a:
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x4) | 0) >>> 0), 1, 16)); // 89644a: inc word ptr [esi + 4]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xe) | 0) >>> 0), 0x3, 16)); // 89644e: add word ptr [esi + 0xe], 3
        pc = 0x896465; continue; // 896453: jmp 0x896465
      case 0x896455:
        if (!R.zf) { pc = 0x896461; continue; } // 896455: jne 0x896461
        pc = 0x896457; continue;
      case 0x896457:
        R.m.w16(((R.esi + 0x6) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x6) | 0) >>> 0), 1, 16)); // 896457: inc word ptr [esi + 6]
        R.m.w16(((R.esi + 0xe) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0xe) | 0) >>> 0), 1, 16)); // 89645b: inc word ptr [esi + 0xe]
        pc = 0x896465; continue; // 89645f: jmp 0x896465
      case 0x896461:
        R.m.w16(((R.esi + 0x8) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x8) | 0) >>> 0), 1, 16)); // 896461: inc word ptr [esi + 8]
        pc = 0x896465; continue;
      case 0x896465:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x51) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 896465: movsx ax, byte ptr [esp + 0x51]
        R.m.w16(((R.esi + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xa) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 89646b: add word ptr [esi + 0xa], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 89646f: mov ax, word ptr [esi + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x52) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 896473: movsx cx, byte ptr [esp + 0x52]
        R.m.w16(((R.esi + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.esi + 0xc) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 896479: add word ptr [esi + 0xc], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xc) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 89647d: mov cx, word ptr [esi + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 896481: cmp ax, 1
        if (!R.cL) { pc = 0x896491; continue; } // 896485: jge 0x896491
        pc = 0x896487; continue;
      case 0x896487:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x1); // 896487: mov dword ptr [esp + 0xc], 1
        pc = 0x896498; continue; // 89648f: jmp 0x896498
      case 0x896491:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 896491: movsx eax, ax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 896494: mov dword ptr [esp + 0xc], eax
        pc = 0x896498; continue;
      case 0x896498:
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 896498: fild dword ptr [esp + 0xc]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 89649c: cmp cx, 1
        if (!R.cL) { pc = 0x8964ac; continue; } // 8964a0: jge 0x8964ac
        pc = 0x8964a2; continue;
      case 0x8964a2:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x1); // 8964a2: mov dword ptr [esp + 0xc], 1
        pc = 0x8964b3; continue; // 8964aa: jmp 0x8964b3
      case 0x8964ac:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8964ac: movsx ecx, cx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8964af: mov dword ptr [esp + 0xc], ecx
        pc = 0x8964b3; continue;
      case 0x8964b3:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8964b3: mov ax, word ptr [esi + 0xe]
        R.ecx = (0x1) | 0; // 8964b7: mov ecx, 1
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8964bc: fild dword ptr [esp + 0xc]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8964c0: cmp ax, cx
        if (!R.cL) { pc = 0x8964cb; continue; } // 8964c3: jge 0x8964cb
        pc = 0x8964c5; continue;
      case 0x8964c5:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8964c5: mov dword ptr [esp + 0xc], ecx
        pc = 0x8964d2; continue; // 8964c9: jmp 0x8964d2
      case 0x8964cb:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8964cb: movsx eax, ax
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 8964ce: mov dword ptr [esp + 0xc], eax
        pc = 0x8964d2; continue;
      case 0x8964d2:
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8964d2: fild dword ptr [esp + 0xc]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 8964d6: cmp dx, cx
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 8964d9: fstp qword ptr [esp + 0x1c]
        if (R.cL) { pc = 0x8964e2; continue; } // 8964dd: jl 0x8964e2
        pc = 0x8964df; continue;
      case 0x8964df:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 8964df: movsx ecx, dx
        pc = 0x8964e2; continue;
      case 0x8964e2:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 8964e2: mov dword ptr [esp + 0xc], ecx
        R.fpush(R.m.s32(((R.esp + 0xc) | 0) >>> 0)); // 8964e6: fild dword ptr [esp + 0xc]
        R.fpush(R.f64(((R.esp + 0x1c) | 0))); // 8964ea: fld qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] / R.st[1]; // 8964ee: fdiv st(1)
        R.m.wf64(((R.esp + 0x24) | 0) >>> 0, R.st[0]); // 8964f0: fst qword ptr [esp + 0x24]
        R.fpush(R.st[0]); // 8964f4: fld st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 8964f6: fmulp st(1)
        R.m.wf64(((R.esp + 0x2c) | 0) >>> 0, R.st[0]); // 8964f8: fst qword ptr [esp + 0x2c]
        { const t = R.st[0]; R.st[0] = R.st[3]; R.st[3] = t; } // 8964fc: fxch st(3)
        R.st[0] = R.st[0] / R.st[1]; // 8964fe: fdiv st(1)
        R.m.wf64(((R.esp + 0xc) | 0) >>> 0, R.st[0]); // 896500: fst qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * R.st[3]; // 896504: fmul st(3)
        R.m.wf64(((R.esp + 0x1c) | 0) >>> 0, R.st[0]); R.fpop(); // 896506: fstp qword ptr [esp + 0x1c]
        { const t = R.st[0]; R.st[0] = R.st[2]; R.st[2] = t; } // 89650a: fxch st(2)
        R.fpop(); // 89650c: fstp st(0)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 89650e: fxch st(1)
        R.st[0] = R.st[0] / R.st[1]; // 896510: fdiv st(1)
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 896512: fxch st(1)
        R.fpop(); // 896514: fstp st(0)
        R.fpush(R.st[0]); // 896516: fld st(0)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x1c) | 0)); // 896518: fmul qword ptr [esp + 0x1c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0xc) | 0)); // 89651c: fmul qword ptr [esp + 0xc]
        R.m.wf64(((R.esi + 0x10) | 0) >>> 0, R.st[0]); R.fpop(); // 896520: fstp qword ptr [esi + 0x10]
        R.fpush(R.st[0]); // 896523: fld st(0)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0xc) | 0)); // 896525: fmul qword ptr [esp + 0xc]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x2c) | 0)); // 896529: fmul qword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x24) | 0)); // 89652d: fmul qword ptr [esp + 0x24]
        R.m.wf64(((R.esi + 0x18) | 0) >>> 0, R.st[0]); R.fpop(); // 896531: fstp qword ptr [esi + 0x18]
        R.fpush(R.st[0]); // 896534: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 896536: fmul st(1)
        R.st[0] = R.st[0] * R.f64(((R.esp + 0x1c) | 0)); // 896538: fmul qword ptr [esp + 0x1c]
        R.m.wf64(((R.esi + 0x20) | 0) >>> 0, R.st[0]); R.fpop(); // 89653c: fstp qword ptr [esi + 0x20]
        R.esi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 89653f: mov esi, dword ptr [esp + 0x18]
        R.fpop(); // 896543: fstp st(0)
        pc = 0x896545; continue;
      case 0x896545:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 896545: inc esi
        R.sub((R.esi >>> 0), 0x2, 32); // 896546: cmp esi, 2
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.esi >>> 0)); // 896549: mov dword ptr [esp + 0x18], esi
        if (R.cL) { pc = 0x896393; continue; } // 89654d: jl 0x896393
        pc = 0x896553; continue;
      case 0x896553:
        R.ecx = (R.m.u32(((R.esp + 0x258) | 0) >>> 0)) | 0; // 896553: mov ecx, dword ptr [esp + 0x258]
        R.edi = (R.pop()) | 0; // 89655a: pop edi
        R.esi = (R.pop()) | 0; // 89655b: pop esi
        R.eax = (0x1) | 0; // 89655c: mov eax, 1
        /* fs */ // 896561: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 896568: pop ebx
        R.esp = ((R.ebp >>> 0)) | 0; // 896569: mov esp, ebp
        R.ebp = (R.pop()) | 0; // 89656b: pop ebp
        return R.ret(1); // 89656c: ret 4
      default: throw new Error(`f_896290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
