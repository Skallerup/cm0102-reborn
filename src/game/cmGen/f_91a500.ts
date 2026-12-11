// 0x91a500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 918ec0=0t, 9190d0=0t, 9196d0=3tc, 91a140=0t, 91a240=0t, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_91a500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x91a500;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x91a500:
        R.push(0xffffffff); // 91a500: push -1
        R.push(0x965a76); // 91a502: push 0x965a76
        R.eax = (0) | 0; // 91a507: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 91a50d: push eax
        /* fs */ // 91a50e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 91a515: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 91a51b: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x22c) | 0) >>> 0)) | 0; // 91a51c: mov ebx, dword ptr [esp + 0x22c]
        R.push((R.ebp >>> 0)); // 91a523: push ebp
        R.push((R.esi >>> 0)); // 91a524: push esi
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 91a525: mov eax, dword ptr [ebx]
        R.esi = ((R.ecx >>> 0)) | 0; // 91a527: mov esi, ecx
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 91a529: mov ecx, dword ptr [ebx + 4]
        R.push((R.edi >>> 0)); // 91a52c: push edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 91a52d: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 91a531: mov dword ptr [esp + 0x24], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a535: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a53c: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 91a543: add dx, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 91a547: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, 0x0); // 91a54b: mov dword ptr [esp + 0x230], 0
        R.push((R.edx >>> 0)); // 91a556: push edx
        R.push((R.eax >>> 0)); // 91a557: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 91a558: call 0x549ef0
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 91a55d: mov ebp, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 91a55f: mov ecx, dword ptr [ebx + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a562: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 91a567: mov dword ptr [esp + 0x10], ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 91a56b: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a56f: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 91a574: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 91a577: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x91a6be; continue; } // 91a57f: jb 0x91a6be
        pc = 0x91a585; continue;
      case 0x91a585:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 91a585: mov edi, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x91a5a0; continue; } // 91a589: ja 0x91a5a0
        pc = 0x91a58b; continue;
      case 0x91a58b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 91a58b: xor ecx, ecx
        R.sub(((R.ebp >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 91a58d: cmp bp, di
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 91a590: setl cl
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91a593: xor ebp, ebp
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 91a595: cmp ecx, ebp
        if (R.zf) { pc = 0x91a5a2; continue; } // 91a597: je 0x91a5a2
        pc = 0x91a599; continue;
      case 0x91a599:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 91a599: xor al, al
        pc = 0x91a78d; continue; // 91a59b: jmp 0x91a78d
      case 0x91a5a0:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 91a5a0: xor ebp, ebp
        pc = 0x91a5a2; continue;
      case 0x91a5a2:
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 91a5a2: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 91a5a4: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 91a5a7: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 91a5ab: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 91a5b0: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x91a74c; continue; } // 91a5b4: jne 0x91a74c
        pc = 0x91a5ba; continue;
      case 0x91a5ba:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 91a5ba: cmp cx, di
        if (!R.zf) { pc = 0x91a74c; continue; } // 91a5bd: jne 0x91a74c
        pc = 0x91a5c3; continue;
      case 0x91a5c3:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebp >>> 0), 32); // 91a5c3: cmp dword ptr [esi + 0x45], ebp
        if (!R.zf) { pc = 0x91a74c; continue; } // 91a5c6: jne 0x91a74c
        pc = 0x91a5cc; continue;
      case 0x91a5cc:
        R.sub(R.m.u32(((R.esp + 0x23c) | 0) >>> 0), (R.ebp >>> 0), 32); // 91a5cc: cmp dword ptr [esp + 0x23c], ebp
        if (R.zf) { pc = 0x91a74c; continue; } // 91a5d3: je 0x91a74c
        pc = 0x91a5d9; continue;
      case 0x91a5d9:
        R.ecx = ((R.esi >>> 0)) | 0; // 91a5d9: mov ecx, esi
        R.call(0x918ec0, { n: 0, thisEcx: true, calleeClean: false }); // 91a5db: call 0x918ec0
        R.ecx = ((R.esi >>> 0)) | 0; // 91a5e0: mov ecx, esi
        R.call(0x9190d0, { n: 0, thisEcx: true, calleeClean: false }); // 91a5e2: call 0x9190d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a5e7: test eax, eax
        if (!R.zf) { pc = 0x91a61b; continue; } // 91a5e9: jne 0x91a61b
        pc = 0x91a5eb; continue;
      case 0x91a5eb:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 91a5eb: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 91a5ef: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 91a5f6: push eax
        R.push((R.ecx >>> 0)); // 91a5f7: push ecx
        R.push((R.ebp >>> 0)); // 91a5f8: push ebp
        R.push((R.ebp >>> 0)); // 91a5f9: push ebp
        R.push(0xad4a6c); // 91a5fa: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91a5ff: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91a604: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 91a607: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 91a60b: lea eax, [esp + 0x128]
        R.push(0x5c7); // 91a612: push 0x5c7
        R.push((R.edx >>> 0)); // 91a617: push edx
        R.push((R.eax >>> 0)); // 91a618: push eax
        pc = 0x91a690; continue; // 91a619: jmp 0x91a690
      case 0x91a61b:
        R.ecx = ((R.esi >>> 0)) | 0; // 91a61b: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 91a61d: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a622: test eax, eax
        if (!R.zf) { pc = 0x91a656; continue; } // 91a624: jne 0x91a656
        pc = 0x91a626; continue;
      case 0x91a626:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 91a626: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 91a62d: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 91a631: push ecx
        R.push((R.edx >>> 0)); // 91a632: push edx
        R.push((R.ebp >>> 0)); // 91a633: push ebp
        R.push((R.ebp >>> 0)); // 91a634: push ebp
        R.push(0xad4a6c); // 91a635: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91a63a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91a63f: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 91a642: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 91a649: lea ecx, [esp + 0x28]
        R.push(0x5cd); // 91a64d: push 0x5cd
        R.push((R.eax >>> 0)); // 91a652: push eax
        R.push((R.ecx >>> 0)); // 91a653: push ecx
        pc = 0x91a690; continue; // 91a654: jmp 0x91a690
      case 0x91a656:
        R.push((R.ebp >>> 0)); // 91a656: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 91a657: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 91a659: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 91a65e: test eax, eax
        if (!R.zf) { pc = 0x91a6c5; continue; } // 91a660: jne 0x91a6c5
        pc = 0x91a662; continue;
      case 0x91a662:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 91a662: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 91a669: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 91a66d: push edx
        R.push((R.eax >>> 0)); // 91a66e: push eax
        R.push((R.ebp >>> 0)); // 91a66f: push ebp
        R.push((R.ebp >>> 0)); // 91a670: push ebp
        R.push(0xad4a6c); // 91a671: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 91a676: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 91a67b: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 91a67e: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 91a685: lea edx, [esp + 0x28]
        R.push(0x5d4); // 91a689: push 0x5d4
        R.push((R.ecx >>> 0)); // 91a68e: push ecx
        R.push((R.edx >>> 0)); // 91a68f: push edx
        pc = 0x91a690; continue;
      case 0x91a690:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 91a690: call 0x90d130
        R.push((R.eax >>> 0)); // 91a695: push eax
        R.push(0x9870e8); // 91a696: push 0x9870e8
        R.push(0xae24d0); // 91a69b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 91a6a0: call 0x944c9f
        R.push((R.ebp >>> 0)); // 91a6a5: push ebp
        R.push(0xae24d0); // 91a6a6: push 0xae24d0
        R.push(0x9870e0); // 91a6ab: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 91a6b0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 91a6b5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 91a6b8: mov dword ptr [0xb67a34], ebp
        pc = 0x91a6be; continue;
      case 0x91a6be:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 91a6be: xor al, al
        pc = 0x91a78d; continue; // 91a6c0: jmp 0x91a78d
      case 0x91a6c5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91a6c5: mov al, byte ptr [esi + 0xf6]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 91a6cb: test al, al
        if (!R.zf) { pc = 0x91a6d6; continue; } // 91a6cd: jne 0x91a6d6
        pc = 0x91a6cf; continue;
      case 0x91a6cf:
        R.eax = (0xa) | 0; // 91a6cf: mov eax, 0xa
        pc = 0x91a6e8; continue; // 91a6d4: jmp 0x91a6e8
      case 0x91a6d6:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 91a6d6: cmp al, 1
        if (R.zf) { pc = 0x91a6e3; continue; } // 91a6d8: je 0x91a6e3
        pc = 0x91a6da; continue;
      case 0x91a6da:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 91a6da: cmp al, 2
        R.eax = (0x8) | 0; // 91a6dc: mov eax, 8
        if (!R.zf) { pc = 0x91a6e8; continue; } // 91a6e1: jne 0x91a6e8
        pc = 0x91a6e3; continue;
      case 0x91a6e3:
        R.eax = (0x9) | 0; // 91a6e3: mov eax, 9
        pc = 0x91a6e8; continue;
      case 0x91a6e8:
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 91a6e8: movsx ebp, ax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91a6eb: xor edi, edi
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 91a6ed: dec ebp
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 91a6ee: test ebp, ebp
        if (R.cLE) { pc = 0x91a703; continue; } // 91a6f0: jle 0x91a703
        pc = 0x91a6f2; continue;
      case 0x91a6f2:
        R.push(0x6); // 91a6f2: push 6
        R.push(0x0); // 91a6f4: push 0
        R.push((R.edi >>> 0)); // 91a6f6: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 91a6f7: mov ecx, esi
        R.call(0x9196d0, { n: 3, thisEcx: true, calleeClean: true }); // 91a6f9: call 0x9196d0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 91a6fe: inc edi
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 91a6ff: cmp edi, ebp
        if (R.cL) { pc = 0x91a6f2; continue; } // 91a701: jl 0x91a6f2
        pc = 0x91a703; continue;
      case 0x91a703:
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 91a703: mov eax, dword ptr [esi + 0xf7]
        R.push((R.eax >>> 0)); // 91a709: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 91a70a: call 0x9452ca
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 91a70f: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a711: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 91a714: mov ecx, esi
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.edi >>> 0)); // 91a716: mov dword ptr [esi + 0xf7], edi
        R.call(0x91a140, { n: 0, thisEcx: true, calleeClean: false }); // 91a71c: call 0x91a140
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 91a721: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 91a723: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 91a725: call dword ptr [edx + 0x5c]
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 91a728: mov eax, dword ptr [esi + 0xee]
        R.push((R.eax >>> 0)); // 91a72e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 91a72f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 91a734: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.edi >>> 0)); // 91a737: mov dword ptr [esi + 0xee], edi
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.edi >>> 0)); // 91a73d: mov dword ptr [esi + 0xf2], edi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 91a743: mov dword ptr [esi + 0x45], 1
        pc = 0x91a77d; continue; // 91a74a: jmp 0x91a77d
      case 0x91a74c:
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 91a74c: mov eax, dword ptr [0xae2c90]
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 91a751: mov ecx, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 91a757: mov dword ptr [esp + 0x10], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 91a75b: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0xcb) | 0) >>> 0), 16); // 91a760: cmp dx, word ptr [esi + 0xcb]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 91a767: mov dword ptr [esp + 0x14], ecx
        if (!R.zf) { pc = 0x91a77d; continue; } // 91a76b: jne 0x91a77d
        pc = 0x91a76d; continue;
      case 0x91a76d:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0xc9) | 0) >>> 0), 16); // 91a76d: cmp ax, word ptr [esi + 0xc9]
        if (!R.zf) { pc = 0x91a77d; continue; } // 91a774: jne 0x91a77d
        pc = 0x91a776; continue;
      case 0x91a776:
        R.ecx = ((R.esi >>> 0)) | 0; // 91a776: mov ecx, esi
        R.call(0x91a240, { n: 0, thisEcx: true, calleeClean: false }); // 91a778: call 0x91a240
        pc = 0x91a77d; continue;
      case 0x91a77d:
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 91a77d: mov eax, dword ptr [esp + 0x23c]
        R.ecx = ((R.esi >>> 0)) | 0; // 91a784: mov ecx, esi
        R.push((R.eax >>> 0)); // 91a786: push eax
        R.push((R.ebx >>> 0)); // 91a787: push ebx
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 91a788: call 0x6847c0
        pc = 0x91a78d; continue;
      case 0x91a78d:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 91a78d: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 91a794: pop edi
        R.esi = (R.pop()) | 0; // 91a795: pop esi
        R.ebp = (R.pop()) | 0; // 91a796: pop ebp
        R.ebx = (R.pop()) | 0; // 91a797: pop ebx
        /* fs */ // 91a798: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 91a79f: add esp, 0x224
        return R.ret(2); // 91a7a5: ret 8
      default: throw new Error(`f_91a500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
