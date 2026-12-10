// 0x48d500 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 549ef0=2tc, 54a110=0t, 54a2d0=2tc, 54c5b0=2tc, 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48d500(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48d500;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x48d500:
        R.push(0xffffffff); // 48d500: push -1
        R.push(0x95604d); // 48d502: push 0x95604d
        R.eax = (0) | 0; // 48d507: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 48d50d: push eax
        /* fs */ // 48d50e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x258, 32)) | 0; // 48d515: sub esp, 0x258
        R.push((R.ebx >>> 0)); // 48d51b: push ebx
        R.push((R.ebp >>> 0)); // 48d51c: push ebp
        R.push((R.esi >>> 0)); // 48d51d: push esi
        R.push((R.edi >>> 0)); // 48d51e: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 48d51f: mov edi, ecx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 48d521: lea ecx, [esp + 0x30]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 48d525: mov dword ptr [esp + 0x28], edi
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 48d529: call 0x54a110
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 48d52e: xor ebp, ebp
        R.ecx = (((R.esp + 0x40) | 0)) | 0; // 48d530: lea ecx, [esp + 0x40]
        R.m.w32(((R.esp + 0x270) | 0) >>> 0, (R.ebp >>> 0)); // 48d534: mov dword ptr [esp + 0x270], ebp
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 48d53b: call 0x54a110
        R.eax = (R.m.u32(((R.esp + 0x278) | 0) >>> 0)) | 0; // 48d540: mov eax, dword ptr [esp + 0x278]
        R.push(0x4e20); // 48d547: push 0x4e20
        R.m.w8(((R.esp + 0x274) | 0) >>> 0, 0x1); // 48d54c: mov byte ptr [esp + 0x274], 1
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 48d554: xor esi, esi
        R.m.w32(((R.eax) | 0) >>> 0, 0x3e8); // 48d556: mov dword ptr [eax], 0x3e8
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 48d55c: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48d561: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 48d564: cmp eax, ebp
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 48d566: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x48d59e; continue; } // 48d56a: jne 0x48d59e
        pc = 0x48d56c; continue;
      case 0x48d56c:
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 48d56c: lea ecx, [esp + 0x68]
        R.edx = (((R.esp + 0x168) | 0)) | 0; // 48d570: lea edx, [esp + 0x168]
        R.push((R.ecx >>> 0)); // 48d577: push ecx
        R.push((R.edx >>> 0)); // 48d578: push edx
        R.push((R.ebp >>> 0)); // 48d579: push ebp
        R.push((R.ebp >>> 0)); // 48d57a: push ebp
        R.push(0x99b80c); // 48d57b: push 0x99b80c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 48d580: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 48d585: add esp, 0x14
        R.eax = (((R.esp + 0x68) | 0)) | 0; // 48d588: lea eax, [esp + 0x68]
        R.ecx = (((R.esp + 0x168) | 0)) | 0; // 48d58c: lea ecx, [esp + 0x168]
        R.push(0x3dd); // 48d593: push 0x3dd
        R.push((R.eax >>> 0)); // 48d598: push eax
        pc = 0x48da2c; continue; // 48d599: jmp 0x48da2c
      case 0x48d59e:
        R.eax = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 48d59e: mov eax, dword ptr [edi + 0x2c]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 48d5a1: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 48d5a4: cmp eax, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 48d5a6: mov dword ptr [esp + 0x20], ebx
        if (R.cLE) { pc = 0x48d9d5; continue; } // 48d5aa: jle 0x48d9d5
        pc = 0x48d5b0; continue;
      case 0x48d5b0:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 48d5b0: mov edx, dword ptr [edi]
        R.eax = (((R.esp + 0x3c) | 0)) | 0; // 48d5b2: lea eax, [esp + 0x3c]
        R.push((R.eax >>> 0)); // 48d5b6: push eax
        R.ecx = (((R.esp + 0x16) | 0)) | 0; // 48d5b7: lea ecx, [esp + 0x16]
        R.eax = (((R.esp + 0x22) | 0)) | 0; // 48d5bb: lea eax, [esp + 0x22]
        R.push((R.ecx >>> 0)); // 48d5bf: push ecx
        R.push((R.eax >>> 0)); // 48d5c0: push eax
        R.push((R.ebx >>> 0)); // 48d5c1: push ebx
        R.ecx = ((R.edi >>> 0)) | 0; // 48d5c2: mov ecx, edi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 48d5c4: call dword ptr [edx + 0x3c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 48d5c7: cmp eax, ebp
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 48d5c9: mov dword ptr [esp + 0x38], eax
        if (R.zf) { pc = 0x48d9c1; continue; } // 48d5cd: je 0x48d9c1
        pc = 0x48d5d3; continue;
      case 0x48d5d3:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 48d5d3: mov ecx, dword ptr [esp + 0x3c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebp >>> 0)); // 48d5d7: mov dword ptr [esp + 0x14], ebp
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 48d5db: cmp ecx, ebp
        if (R.zf) { pc = 0x48d75d; continue; } // 48d5dd: je 0x48d75d
        pc = 0x48d5e3; continue;
      case 0x48d5e3:
        R.sub(R.m.u16(((R.esp + 0x1e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 48d5e3: cmp word ptr [esp + 0x1e], bp
        if (R.cLE) { pc = 0x48d9b4; continue; } // 48d5e8: jle 0x48d9b4
        pc = 0x48d5ee; continue;
      case 0x48d5ee:
        R.ebp = (((R.eax + 0xb) | 0)) | 0; // 48d5ee: lea ebp, [eax + 0xb]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebp >>> 0)); // 48d5f1: mov dword ptr [esp + 0x18], ebp
        pc = 0x48d5fb; continue; // 48d5f5: jmp 0x48d5fb
      case 0x48d5f7:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 48d5f7: mov ebp, dword ptr [esp + 0x18]
        pc = 0x48d5fb; continue;
      case 0x48d5fb:
        R.push(0x8); // 48d5fb: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 48d5fd: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48d602: add esp, 4
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 48d605: mov dword ptr [esp + 0x2c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48d609: test eax, eax
        R.m.w8(((R.esp + 0x270) | 0) >>> 0, 0x2); // 48d60b: mov byte ptr [esp + 0x270], 2
        if (R.zf) { pc = 0x48d62e; continue; } // 48d613: je 0x48d62e
        pc = 0x48d615; continue;
      case 0x48d615:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + -0x9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d615: mov cx, word ptr [ebp - 9]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + -0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d619: mov dx, word ptr [ebp - 0xb]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 48d61d: add cx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 48d621: push ecx
        R.push((R.edx >>> 0)); // 48d622: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 48d623: mov ecx, eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 48d625: call 0x549ef0
        R.ebx = ((R.eax >>> 0)) | 0; // 48d62a: mov ebx, eax
        pc = 0x48d630; continue; // 48d62c: jmp 0x48d630
      case 0x48d62e:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 48d62e: xor ebx, ebx
        pc = 0x48d630; continue;
      case 0x48d630:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d630: mov ecx, dword ptr [esp + 0x24]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 48d634: lea eax, [esi + esi*4]
        R.m.w8(((R.esp + 0x270) | 0) >>> 0, 0x1); // 48d637: mov byte ptr [esp + 0x270], 1
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 48d63f: mov dword ptr [esp + 0x2c], 0
        R.edi = (((R.ecx + R.eax * 4 + 0xe) | 0)) | 0; // 48d647: lea edi, [ecx + eax*4 + 0xe]
        pc = 0x48d64b; continue;
      case 0x48d64b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48d64b: mov al, byte ptr [ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 48d64e: cmp al, 0xff
        if (R.zf) { pc = 0x48d6e8; continue; } // 48d650: je 0x48d6e8
        pc = 0x48d656; continue;
      case 0x48d656:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 48d656: cmp al, 3
        if (!R.zf) { pc = 0x48d6d3; continue; } // 48d658: jne 0x48d6d3
        pc = 0x48d65a; continue;
      case 0x48d65a:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + -0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48d65a: movsx ax, byte ptr [ebp - 2]
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 48d65f: lea edx, [esp + 0x30]
        R.ecx = ((R.ebx >>> 0)) | 0; // 48d663: mov ecx, ebx
        R.push((R.edx >>> 0)); // 48d665: push edx
        R.push((R.eax >>> 0)); // 48d666: push eax
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 48d667: call 0x54a2d0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 48d66c: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 48d66e: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.ecx >>> 0)); // 48d671: mov dword ptr [esp + 0x50], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x52) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d675: mov ax, word ptr [esp + 0x52]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x32) | 0) >>> 0), 16); // 48d67a: cmp ax, word ptr [esp + 0x32]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 48d67f: mov eax, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 48d683: mov dword ptr [esp + 0x54], edx
        if (!R.zf) { pc = 0x48d69a; continue; } // 48d687: jne 0x48d69a
        pc = 0x48d689; continue;
      case 0x48d689:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 48d689: cmp cx, ax
        if (!R.zf) { pc = 0x48d69a; continue; } // 48d68c: jne 0x48d69a
        pc = 0x48d68e; continue;
      case 0x48d68e:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 48d68e: mov edx, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48d692: mov cl, byte ptr [ebp - 1]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + -0x7) | 0) >>> 0), 8); // 48d695: cmp cl, byte ptr [edx - 7]
        if (R.zf) { pc = 0x48d6d3; continue; } // 48d698: je 0x48d6d3
        pc = 0x48d69a; continue;
      case 0x48d69a:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 48d69a: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d69e: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.edi + -0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48d6a2: mov word ptr [edi - 2], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d6a6: mov ax, word ptr [esp + 0x32]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48d6ab: mov word ptr [edi], ax
        R.m.w32(((R.edi + -0xe) | 0) >>> 0, (R.ecx >>> 0)); // 48d6ae: mov dword ptr [edi - 0xe], ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 48d6b1: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.edi + -0xa) | 0) >>> 0, (R.edx >>> 0)); // 48d6b5: mov dword ptr [edi - 0xa], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d6b8: mov ax, word ptr [esp + 0x12]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48d6bd: inc esi
        R.m.w16(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48d6be: mov word ptr [edi + 2], ax
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, 0x0); // 48d6c2: mov word ptr [edi + 4], 0
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 48d6c8: mov edx, dword ptr [ecx + 4]
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 48d6cb: add edi, 0x14
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 48d6ce: mov eax, dword ptr [edx]
        R.m.w32(((R.edi + -0x1a) | 0) >>> 0, (R.eax >>> 0)); // 48d6d0: mov dword ptr [edi - 0x1a], eax
        pc = 0x48d6d3; continue;
      case 0x48d6d3:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 48d6d3: mov eax, dword ptr [esp + 0x2c]
        R.ebp = (R.add((R.ebp >>> 0), 0x7, 32)) | 0; // 48d6d7: add ebp, 7
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 48d6da: inc eax
        R.sub((R.eax >>> 0), 0x8, 32); // 48d6db: cmp eax, 8
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 48d6de: mov dword ptr [esp + 0x2c], eax
        if (R.cL) { pc = 0x48d64b; continue; } // 48d6e2: jl 0x48d64b
        pc = 0x48d6e8; continue;
      case 0x48d6e8:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d6e8: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 48d6ec: lea ecx, [esi + esi*4]
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d6ef: mov edi, dword ptr [esp + 0x14]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48d6f3: inc esi
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 48d6f4: lea eax, [edx + ecx*4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d6f7: mov cx, word ptr [ebx]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 48d6fa: test ebx, ebx
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d6fc: mov word ptr [eax + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d700: mov dx, word ptr [ebx + 2]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 48d704: mov ecx, dword ptr [esp + 0x20]
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d708: mov word ptr [eax + 0xe], dx
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 48d70c: mov dword ptr [eax], ecx
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 48d70e: mov ecx, dword ptr [esp + 0x28]
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 48d712: mov dword ptr [eax + 4], edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d715: mov dx, word ptr [esp + 0x12]
        R.m.w16(((R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d71a: mov word ptr [eax + 0x10], dx
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, 0x0); // 48d71e: mov word ptr [eax + 0x12], 0
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 48d724: mov edx, dword ptr [ecx + 4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 48d727: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 48d729: mov dword ptr [eax + 8], ecx
        if (R.zf) { pc = 0x48d737; continue; } // 48d72c: je 0x48d737
        pc = 0x48d72e; continue;
      case 0x48d72e:
        R.push((R.ebx >>> 0)); // 48d72e: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 48d72f: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48d734: add esp, 4
        pc = 0x48d737; continue;
      case 0x48d737:
        R.edx = (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 48d737: movsx edx, word ptr [esp + 0x1e]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 48d73c: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 48d740: inc edi
        R.ecx = (R.add((R.ecx >>> 0), 0x41, 32)) | 0; // 48d741: add ecx, 0x41
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 48d744: mov dword ptr [esp + 0x14], edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 48d748: cmp edi, edx
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 48d74a: mov edi, dword ptr [esp + 0x28]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 48d74e: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x48d5f7; continue; } // 48d752: jl 0x48d5f7
        pc = 0x48d758; continue;
      case 0x48d758:
        pc = 0x48d9ae; continue; // 48d758: jmp 0x48d9ae
      case 0x48d75d:
        R.sub(R.m.u16(((R.esp + 0x1e) | 0) >>> 0), ((R.ebp >>> 0) & 0xffff), 16); // 48d75d: cmp word ptr [esp + 0x1e], bp
        if (R.cLE) { pc = 0x48d9b4; continue; } // 48d762: jle 0x48d9b4
        pc = 0x48d768; continue;
      case 0x48d768:
        R.ebp = (((R.eax + 0x3) | 0)) | 0; // 48d768: lea ebp, [eax + 3]
        pc = 0x48d76b; continue;
      case 0x48d76b:
        R.push(0x8); // 48d76b: push 8
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 48d76d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48d772: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 48d775: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48d779: test eax, eax
        R.m.w8(((R.esp + 0x270) | 0) >>> 0, 0x3); // 48d77b: mov byte ptr [esp + 0x270], 3
        if (R.zf) { pc = 0x48d79f; continue; } // 48d783: je 0x48d79f
        pc = 0x48d785; continue;
      case 0x48d785:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48d785: movsx cx, byte ptr [ebp + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 48d78a: add cx, word ptr [edi + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d78e: mov dx, word ptr [ebp]
        R.push((R.ecx >>> 0)); // 48d792: push ecx
        R.push((R.edx >>> 0)); // 48d793: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 48d794: mov ecx, eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 48d796: call 0x549ef0
        R.ebx = ((R.eax >>> 0)) | 0; // 48d79b: mov ebx, eax
        pc = 0x48d7a1; continue; // 48d79d: jmp 0x48d7a1
      case 0x48d79f:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 48d79f: xor ebx, ebx
        pc = 0x48d7a1; continue;
      case 0x48d7a1:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xa) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d7a1: mov ax, word ptr [ebp + 0xa]
        R.m.w8(((R.esp + 0x270) | 0) >>> 0, 0x1); // 48d7a5: mov byte ptr [esp + 0x270], 1
        R.eax = (R.logic((R.eax >>> 0) & 0x100, 32)) | 0; // 48d7ad: and eax, 0x100
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 48d7b2: test ax, ax
        if (R.zf) { pc = 0x48d881; continue; } // 48d7b5: je 0x48d881
        pc = 0x48d7bb; continue;
      case 0x48d7bb:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d7bb: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 48d7bf: lea ecx, [esi + esi*4]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 48d7c2: mov dword ptr [esp + 0x2c], 0
        R.edi = (((R.edx + R.ecx * 4 + 0xe) | 0)) | 0; // 48d7ca: lea edi, [edx + ecx*4 + 0xe]
        R.ecx = (((R.ebp + 0x26) | 0)) | 0; // 48d7ce: lea ecx, [ebp + 0x26]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 48d7d1: mov dword ptr [esp + 0x18], ecx
        pc = 0x48d7d5; continue;
      case 0x48d7d5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48d7d5: mov al, byte ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 48d7d7: cmp al, 0xff
        if (R.zf) { pc = 0x48d87d; continue; } // 48d7d9: je 0x48d87d
        pc = 0x48d7df; continue;
      case 0x48d7df:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 48d7df: cmp al, 3
        if (!R.zf) { pc = 0x48d860; continue; } // 48d7e1: jne 0x48d860
        pc = 0x48d7e3; continue;
      case 0x48d7e3:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.ecx + -0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48d7e3: movsx cx, byte ptr [ecx - 2]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 48d7e8: lea eax, [esp + 0x30]
        R.push((R.eax >>> 0)); // 48d7ec: push eax
        R.push((R.ecx >>> 0)); // 48d7ed: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 48d7ee: mov ecx, ebx
        R.call(0x54a2d0, { n: 2, thisEcx: true, calleeClean: true }); // 48d7f0: call 0x54a2d0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 48d7f5: mov ecx, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 48d7f7: mov edx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.ecx >>> 0)); // 48d7fa: mov dword ptr [esp + 0x48], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x4a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d7fe: mov ax, word ptr [esp + 0x4a]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x32) | 0) >>> 0), 16); // 48d803: cmp ax, word ptr [esp + 0x32]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 48d808: mov eax, dword ptr [esp + 0x30]
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 48d80c: mov dword ptr [esp + 0x4c], edx
        if (!R.zf) { pc = 0x48d825; continue; } // 48d810: jne 0x48d825
        pc = 0x48d812; continue;
      case 0x48d812:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 48d812: cmp cx, ax
        if (!R.zf) { pc = 0x48d825; continue; } // 48d815: jne 0x48d825
        pc = 0x48d817; continue;
      case 0x48d817:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 48d817: mov ecx, dword ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + -0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48d81b: mov dl, byte ptr [ecx - 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 48d81e: mov cl, byte ptr [ebp + 3]
        R.sub(((R.edx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 48d821: cmp dl, cl
        if (R.zf) { pc = 0x48d860; continue; } // 48d823: je 0x48d860
        pc = 0x48d825; continue;
      case 0x48d825:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 48d825: mov ecx, dword ptr [esp + 0x20]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d829: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.edi + -0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48d82d: mov word ptr [edi - 2], ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x32) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d831: mov ax, word ptr [esp + 0x32]
        R.m.w16(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48d836: mov word ptr [edi], ax
        R.m.w32(((R.edi + -0xe) | 0) >>> 0, (R.ecx >>> 0)); // 48d839: mov dword ptr [edi - 0xe], ecx
        R.m.w32(((R.edi + -0xa) | 0) >>> 0, (R.edx >>> 0)); // 48d83c: mov dword ptr [edi - 0xa], edx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d83f: mov ax, word ptr [esp + 0x12]
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 48d844: mov edx, dword ptr [esp + 0x28]
        R.m.w16(((R.edi + 0x2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 48d848: mov word ptr [edi + 2], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d84c: mov cx, word ptr [ebp + 4]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48d850: inc esi
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d851: mov word ptr [edi + 4], cx
        R.eax = (R.m.u32(((R.edx + 0x4) | 0) >>> 0)) | 0; // 48d855: mov eax, dword ptr [edx + 4]
        R.edi = (R.add((R.edi >>> 0), 0x14, 32)) | 0; // 48d858: add edi, 0x14
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 48d85b: mov ecx, dword ptr [eax]
        R.m.w32(((R.edi + -0x1a) | 0) >>> 0, (R.ecx >>> 0)); // 48d85d: mov dword ptr [edi - 0x1a], ecx
        pc = 0x48d860; continue;
      case 0x48d860:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 48d860: mov eax, dword ptr [esp + 0x2c]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 48d864: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 48d868: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x7, 32)) | 0; // 48d869: add ecx, 7
        R.sub((R.eax >>> 0), 0x8, 32); // 48d86c: cmp eax, 8
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 48d86f: mov dword ptr [esp + 0x2c], eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 48d873: mov dword ptr [esp + 0x18], ecx
        if (R.cL) { pc = 0x48d7d5; continue; } // 48d877: jl 0x48d7d5
        pc = 0x48d87d; continue;
      case 0x48d87d:
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 48d87d: mov edi, dword ptr [esp + 0x28]
        pc = 0x48d881; continue;
      case 0x48d881:
        R.sub(R.m.u8(((R.ebp + 0x1e) | 0) >>> 0), 0x2, 8); // 48d881: cmp byte ptr [ebp + 0x1e], 2
        if (!R.zf) { pc = 0x48d948; continue; } // 48d885: jne 0x48d948
        pc = 0x48d88b; continue;
      case 0x48d88b:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d88b: mov eax, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d88f: mov cx, word ptr [ebx]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 48d892: lea edx, [esi + esi*4]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 48d895: lea eax, [eax + edx*4]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d898: mov edx, dword ptr [esp + 0x14]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d89c: mov word ptr [eax + 0xc], cx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d8a0: mov cx, word ptr [ebx + 2]
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d8a4: mov word ptr [eax + 0xe], cx
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 48d8a8: mov ecx, dword ptr [esp + 0x20]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 48d8ac: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 48d8ae: mov dword ptr [eax + 4], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d8b1: mov cx, word ptr [esp + 0x12]
        R.m.w16(((R.eax + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d8b6: mov word ptr [eax + 0x10], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d8ba: mov dx, word ptr [ebp + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x3, 16)) & 0xffff) << 0)) | 0; // 48d8be: add dx, 3
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48d8c2: inc esi
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d8c3: mov word ptr [eax + 0x12], dx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 48d8c7: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 48d8ca: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x60) | 0)) | 0; // 48d8cc: lea ecx, [esp + 0x60]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 48d8d0: mov dword ptr [eax + 8], edx
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.ebp + 0x1f) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 48d8d3: movsx ax, byte ptr [ebp + 0x1f]
        R.push((R.eax >>> 0)); // 48d8d8: push eax
        R.push((R.ecx >>> 0)); // 48d8d9: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 48d8da: mov ecx, ebx
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 48d8dc: call 0x54c5b0
        R.edx = (((R.esp + 0x58) | 0)) | 0; // 48d8e1: lea edx, [esp + 0x58]
        R.push((R.eax >>> 0)); // 48d8e5: push eax
        R.push((R.edx >>> 0)); // 48d8e6: push edx
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 48d8e7: lea ecx, [esp + 0x48]
        R.m.w8(((R.esp + 0x278) | 0) >>> 0, 0x4); // 48d8eb: mov byte ptr [esp + 0x278], 4
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 48d8f3: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d8f8: mov ecx, dword ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d8fc: mov dx, word ptr [esp + 0x40]
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 48d901: lea eax, [esi + esi*4]
        R.m.w8(((R.esp + 0x270) | 0) >>> 0, 0x1); // 48d904: mov byte ptr [esp + 0x270], 1
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 48d90c: lea eax, [ecx + eax*4]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d90f: mov word ptr [eax + 0xc], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x42) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d913: mov cx, word ptr [esp + 0x42]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 48d918: mov edx, dword ptr [esp + 0x20]
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d91c: mov word ptr [eax + 0xe], cx
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d920: mov ecx, dword ptr [esp + 0x14]
        R.m.w32(((R.eax) | 0) >>> 0, (R.edx >>> 0)); // 48d924: mov dword ptr [eax], edx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 48d926: mov dword ptr [eax + 4], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d929: mov dx, word ptr [esp + 0x12]
        R.m.w16(((R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d92e: mov word ptr [eax + 0x10], dx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d932: mov cx, word ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), 0x4, 16)) & 0xffff) << 0)) | 0; // 48d936: add cx, 4
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d93a: mov word ptr [eax + 0x12], cx
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 48d93e: mov edx, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 48d941: mov ecx, dword ptr [edx]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 48d943: mov dword ptr [eax + 8], ecx
        pc = 0x48d987; continue; // 48d946: jmp 0x48d987
      case 0x48d948:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d948: mov eax, dword ptr [esp + 0x24]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d94c: mov cx, word ptr [ebx]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 48d94f: lea edx, [esi + esi*4]
        R.eax = (((R.eax + R.edx * 4) | 0)) | 0; // 48d952: lea eax, [eax + edx*4]
        R.m.w16(((R.eax + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d955: mov word ptr [eax + 0xc], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d959: mov dx, word ptr [ebx + 2]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 48d95d: mov ecx, dword ptr [esp + 0x20]
        R.m.w16(((R.eax + 0xe) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d961: mov word ptr [eax + 0xe], dx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d965: mov edx, dword ptr [esp + 0x14]
        R.m.w32(((R.eax) | 0) >>> 0, (R.ecx >>> 0)); // 48d969: mov dword ptr [eax], ecx
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 48d96b: mov dword ptr [eax + 4], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d96e: mov cx, word ptr [esp + 0x12]
        R.m.w16(((R.eax + 0x10) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 48d973: mov word ptr [eax + 0x10], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 48d977: mov dx, word ptr [ebp + 4]
        R.m.w16(((R.eax + 0x12) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 48d97b: mov word ptr [eax + 0x12], dx
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 48d97f: mov ecx, dword ptr [edi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 48d982: mov edx, dword ptr [ecx]
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 48d984: mov dword ptr [eax + 8], edx
        pc = 0x48d987; continue;
      case 0x48d987:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 48d987: inc esi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 48d988: test ebx, ebx
        if (R.zf) { pc = 0x48d995; continue; } // 48d98a: je 0x48d995
        pc = 0x48d98c; continue;
      case 0x48d98c:
        R.push((R.ebx >>> 0)); // 48d98c: push ebx
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 48d98d: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48d992: add esp, 4
        pc = 0x48d995; continue;
      case 0x48d995:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 48d995: mov eax, dword ptr [esp + 0x14]
        R.ebp = (R.add((R.ebp >>> 0), 0x68, 32)) | 0; // 48d999: add ebp, 0x68
        R.ecx = (((R.m.u16(((R.esp + 0x1e) | 0) >>> 0)) << 16 >> 16)) | 0; // 48d99c: movsx ecx, word ptr [esp + 0x1e]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 48d9a1: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 48d9a2: cmp eax, ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 48d9a4: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x48d76b; continue; } // 48d9a8: jl 0x48d76b
        pc = 0x48d9ae; continue;
      case 0x48d9ae:
        R.eax = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 48d9ae: mov eax, dword ptr [esp + 0x38]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 48d9b2: xor ebp, ebp
        pc = 0x48d9b4; continue;
      case 0x48d9b4:
        R.push((R.eax >>> 0)); // 48d9b4: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 48d9b5: call 0x9452ca
        R.ebx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d9ba: mov ebx, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 48d9be: add esp, 4
        pc = 0x48d9c1; continue;
      case 0x48d9c1:
        R.eax = (R.m.u32(((R.edi + 0x2c) | 0) >>> 0)) | 0; // 48d9c1: mov eax, dword ptr [edi + 0x2c]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 48d9c4: inc ebx
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 48d9c5: cmp ebx, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 48d9c7: mov dword ptr [esp + 0x20], ebx
        if (R.cL) { pc = 0x48d5b0; continue; } // 48d9cb: jl 0x48d5b0
        pc = 0x48d9d1; continue;
      case 0x48d9d1:
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 48d9d1: cmp esi, ebp
        if (!R.zf) { pc = 0x48d9dc; continue; } // 48d9d3: jne 0x48d9dc
        pc = 0x48d9d5; continue;
      case 0x48d9d5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 48d9d5: xor eax, eax
        pc = 0x48da74; continue; // 48d9d7: jmp 0x48da74
      case 0x48d9dc:
        R.edi = (R.m.u32(((R.esp + 0x278) | 0) >>> 0)) | 0; // 48d9dc: mov edi, dword ptr [esp + 0x278]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 48d9e3: mov eax, dword ptr [esp + 0x24]
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 48d9e7: lea edx, [esi + esi*4]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 48d9ea: shl edx, 2
        R.push((R.edx >>> 0)); // 48d9ed: push edx
        R.push((R.eax >>> 0)); // 48d9ee: push eax
        R.m.w32(((R.edi) | 0) >>> 0, (R.esi >>> 0)); // 48d9ef: mov dword ptr [edi], esi
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 48d9f1: call 0x945667
        R.esi = ((R.eax >>> 0)) | 0; // 48d9f6: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 48d9f8: add esp, 8
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 48d9fb: cmp esi, ebp
        if (!R.zf) { pc = 0x48da5f; continue; } // 48d9fd: jne 0x48da5f
        pc = 0x48d9ff; continue;
      case 0x48d9ff:
        R.ecx = (((R.esp + 0x168) | 0)) | 0; // 48d9ff: lea ecx, [esp + 0x168]
        R.edx = (((R.esp + 0x68) | 0)) | 0; // 48da06: lea edx, [esp + 0x68]
        R.push((R.ecx >>> 0)); // 48da0a: push ecx
        R.push((R.edx >>> 0)); // 48da0b: push edx
        R.push((R.ebp >>> 0)); // 48da0c: push ebp
        R.push((R.ebp >>> 0)); // 48da0d: push ebp
        R.push(0x99b80c); // 48da0e: push 0x99b80c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 48da13: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 48da18: add esp, 0x14
        R.eax = (((R.esp + 0x168) | 0)) | 0; // 48da1b: lea eax, [esp + 0x168]
        R.ecx = (((R.esp + 0x68) | 0)) | 0; // 48da22: lea ecx, [esp + 0x68]
        R.push(0x497); // 48da26: push 0x497
        R.push((R.eax >>> 0)); // 48da2b: push eax
        pc = 0x48da2c; continue;
      case 0x48da2c:
        R.push((R.ecx >>> 0)); // 48da2c: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 48da2d: call 0x90d130
        R.push((R.eax >>> 0)); // 48da32: push eax
        R.push(0x9870e8); // 48da33: push 0x9870e8
        R.push(0xae24d0); // 48da38: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 48da3d: call 0x944c9f
        R.push((R.ebp >>> 0)); // 48da42: push ebp
        R.push(0xae24d0); // 48da43: push 0xae24d0
        R.push(0x9870e0); // 48da48: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 48da4d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 48da52: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 48da55: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 48da5b: xor eax, eax
        pc = 0x48da74; continue; // 48da5d: jmp 0x48da74
      case 0x48da5f:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 48da5f: mov edx, dword ptr [edi]
        R.push(0x48da90); // 48da61: push 0x48da90
        R.push(0x14); // 48da66: push 0x14
        R.push((R.edx >>> 0)); // 48da68: push edx
        R.push((R.esi >>> 0)); // 48da69: push esi
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 48da6a: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 48da6f: add esp, 0x10
        R.eax = ((R.esi >>> 0)) | 0; // 48da72: mov eax, esi
        pc = 0x48da74; continue;
      case 0x48da74:
        R.ecx = (R.m.u32(((R.esp + 0x268) | 0) >>> 0)) | 0; // 48da74: mov ecx, dword ptr [esp + 0x268]
        R.edi = (R.pop()) | 0; // 48da7b: pop edi
        R.esi = (R.pop()) | 0; // 48da7c: pop esi
        R.ebp = (R.pop()) | 0; // 48da7d: pop ebp
        R.ebx = (R.pop()) | 0; // 48da7e: pop ebx
        /* fs */ // 48da7f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x264, 32)) | 0; // 48da86: add esp, 0x264
        return R.ret(1); // 48da8c: ret 4
      default: throw new Error(`f_48d500: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
