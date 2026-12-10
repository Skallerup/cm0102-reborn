// 0x7e85b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 54cdb0=2tc, 556e90=3tc, 55cae0=3tc, 5acbe0=9tc, 5e8290=9, 68d020=0t, 68d040=0t, 68d1b0=0t, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e85b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e85b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7e85b0:
        R.eax = (0) | 0; // 7e85b0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 7e85b6: push -1
        R.push(0x9608b1); // 7e85b8: push 0x9608b1
        R.push((R.eax >>> 0)); // 7e85bd: push eax
        /* fs */ // 7e85be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x220, 32)) | 0; // 7e85c5: sub esp, 0x220
        R.push((R.ebx >>> 0)); // 7e85cb: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 7e85cc: mov ebx, dword ptr [esp + 0x234]
        R.push((R.ebp >>> 0)); // 7e85d3: push ebp
        R.push((R.esi >>> 0)); // 7e85d4: push esi
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e85d5: mov edx, dword ptr [ebx]
        R.esi = ((R.ecx >>> 0)) | 0; // 7e85d7: mov esi, ecx
        R.push((R.edi >>> 0)); // 7e85d9: push edi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e85da: mov al, byte ptr [esi + 5]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e85dd: mov cl, byte ptr [esi + 4]
        R.push((R.eax >>> 0)); // 7e85e0: push eax
        R.push((R.ecx >>> 0)); // 7e85e1: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e85e2: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e85e8: push edx
        R.call(0x55cae0, { n: 3, thisEcx: true, calleeClean: true }); // 7e85e9: call 0x55cae0
        R.edi = ((R.eax >>> 0)) | 0; // 7e85ee: mov edi, eax
        R.sub((R.edi >>> 0), 0xffffffff, 32); // 7e85f0: cmp edi, -1
        if (R.zf) { pc = 0x7e865a; continue; } // 7e85f3: je 0x7e865a
        pc = 0x7e85f5; continue;
      case 0x7e85f5:
        R.eax = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e85f5: mov eax, dword ptr [esi + 0xb]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7e85f8: xor ebp, ebp
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7e85fa: cmp eax, ebp
        if (!R.zf) { pc = 0x7e8677; continue; } // 7e85fc: jne 0x7e8677
        pc = 0x7e85fe; continue;
      case 0x7e85fe:
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 7e85fe: lea eax, [esp + 0x30]
        R.ecx = (((R.esp + 0x130) | 0)) | 0; // 7e8602: lea ecx, [esp + 0x130]
        R.push((R.eax >>> 0)); // 7e8609: push eax
        R.push((R.ecx >>> 0)); // 7e860a: push ecx
        R.push((R.ebp >>> 0)); // 7e860b: push ebp
        R.push((R.ebp >>> 0)); // 7e860c: push ebp
        R.push(0xa7a858); // 7e860d: push 0xa7a858
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7e8612: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7e8617: add esp, 0x14
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 7e861a: lea edx, [esp + 0x30]
        R.eax = (((R.esp + 0x130) | 0)) | 0; // 7e861e: lea eax, [esp + 0x130]
        R.push(0x330); // 7e8625: push 0x330
        R.push((R.edx >>> 0)); // 7e862a: push edx
        R.push((R.eax >>> 0)); // 7e862b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7e862c: call 0x90d130
        R.push((R.eax >>> 0)); // 7e8631: push eax
        R.push(0x9870e8); // 7e8632: push 0x9870e8
        R.push(0xae24d0); // 7e8637: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7e863c: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7e8641: push ebp
        R.push(0xae24d0); // 7e8642: push 0xae24d0
        R.push(0x9870e0); // 7e8647: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7e864c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7e8651: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7e8654: mov dword ptr [0xb67a34], ebp
        pc = 0x7e865a; continue;
      case 0x7e865a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e865a: xor eax, eax
        pc = 0x7e865c; continue;
      case 0x7e865c:
        R.ecx = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 7e865c: mov ecx, dword ptr [esp + 0x230]
        R.edi = (R.pop()) | 0; // 7e8663: pop edi
        R.esi = (R.pop()) | 0; // 7e8664: pop esi
        R.ebp = (R.pop()) | 0; // 7e8665: pop ebp
        R.ebx = (R.pop()) | 0; // 7e8666: pop ebx
        /* fs */ // 7e8667: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x22c, 32)) | 0; // 7e866e: add esp, 0x22c
        return R.ret(4); // 7e8674: ret 0x10
      case 0x7e8677:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8677: mov cl, byte ptr [esi + 5]
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e867a: mov edx, dword ptr [ebx]
        R.push((R.ebp >>> 0)); // 7e867c: push ebp
        R.push((R.ecx >>> 0)); // 7e867d: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e867e: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 7e8684: push edx
        R.call(0x556e90, { n: 3, thisEcx: true, calleeClean: true }); // 7e8685: call 0x556e90
        R.ecx = (R.m.u32(((R.esi + 0xb) | 0) >>> 0)) | 0; // 7e868a: mov ecx, dword ptr [esi + 0xb]
        R.eax = (((R.edi * 8) | 0)) | 0; // 7e868d: lea eax, [edi*8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 7e8694: sub eax, edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx + R.eax * 2 + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8696: mov ax, word ptr [ecx + eax*2 + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 7e869b: cmp ax, 0xffff
        if (R.zf) { pc = 0x7e865a; continue; } // 7e869f: je 0x7e865a
        pc = 0x7e86a1; continue;
      case 0x7e86a1:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7e86a1: movsx eax, ax
        R.ebx = (0x2) | 0; // 7e86a4: mov ebx, 2
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7e86a9: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 7e86ac: mov eax, dword ptr [0xae28f0]
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 7e86b1: mov ecx, dword ptr [eax + 4]
        R.eax = (R.m.u32(((R.esp + 0x244) | 0) >>> 0)) | 0; // 7e86b4: mov eax, dword ptr [esp + 0x244]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7e86bb: cmp eax, ebp
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 7e86bd: lea esi, [ecx + edx*4]
        if (R.zf) { pc = 0x7e86c7; continue; } // 7e86c0: je 0x7e86c7
        pc = 0x7e86c2; continue;
      case 0x7e86c2:
        R.logic(R.m.u8(((R.esi + 0x13) | 0) >>> 0) & ((R.ebx >>> 0) & 0xff), 8); // 7e86c2: test byte ptr [esi + 0x13], bl
        if (R.zf) { pc = 0x7e865a; continue; } // 7e86c5: je 0x7e865a
        pc = 0x7e86c7; continue;
      case 0x7e86c7:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 7e86c7: mov ecx, dword ptr [0xae2c90]
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 7e86cd: mov edx, dword ptr [0xae2c94]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e86d3: mov ax, word ptr [esi + 6]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7e86d7: mov dword ptr [esp + 0x10], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 7e86db: mov dword ptr [esp + 0x14], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e86df: mov dx, word ptr [esp + 0x12]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 7e86e4: cmp dx, ax
        if (R.cf) { pc = 0x7e8700; continue; } // 7e86e7: jb 0x7e8700
        pc = 0x7e86e9; continue;
      case 0x7e86e9:
        if (!R.cBE) { pc = 0x7e884c; continue; } // 7e86e9: ja 0x7e884c
        pc = 0x7e86ef; continue;
      case 0x7e86ef:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e86ef: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x4) | 0) >>> 0), 16); // 7e86f1: cmp cx, word ptr [esi + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7e86f5: setl al
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7e86f8: cmp eax, ebp
        if (R.zf) { pc = 0x7e884c; continue; } // 7e86fa: je 0x7e884c
        pc = 0x7e8700; continue;
      case 0x7e8700:
        R.ebx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 7e8700: mov ebx, dword ptr [esp + 0x24c]
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 7e8707: cmp ebx, ebp
        if (R.zf) { pc = 0x7e865a; continue; } // 7e8709: je 0x7e865a
        pc = 0x7e870f; continue;
      case 0x7e870f:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e870f: lea ecx, [esp + 0x18]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7e8713: call 0x68d020
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8718: mov ax, word ptr [ebx + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e871c: mov cx, word ptr [ebx + 0x2a]
        R.push((R.eax >>> 0)); // 7e8720: push eax
        R.push((R.ecx >>> 0)); // 7e8721: push ecx
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e8722: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x240) | 0) >>> 0, (R.ebp >>> 0)); // 7e8726: mov dword ptr [esp + 0x240], ebp
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7e872d: call 0x549ef0
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7e8732: mov ecx, dword ptr [esi + 4]
        R.ebp = (R.m.u32(((R.esp + 0x12) | 0) >>> 0)) | 0; // 7e8735: mov ebp, dword ptr [esp + 0x12]
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7e8739: mov edx, dword ptr [esi + 8]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 7e873c: mov dword ptr [esp + 0x28], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8740: mov ax, word ptr [esp + 0x2a]
        R.m.w8(((R.esp + 0x238) | 0) >>> 0, 0x1); // 7e8745: mov byte ptr [esp + 0x238], 1
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7e874d: cmp ax, bp
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 7e8750: mov dword ptr [esp + 0x2c], edx
        if (!R.cBE) { pc = 0x7e8766; continue; } // 7e8754: ja 0x7e8766
        pc = 0x7e8756; continue;
      case 0x7e8756:
        if (R.cf) { pc = 0x7e877f; continue; } // 7e8756: jb 0x7e877f
        pc = 0x7e8758; continue;
      case 0x7e8758:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e8758: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x10) | 0) >>> 0), 16); // 7e875a: cmp cx, word ptr [esp + 0x10]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7e875f: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e8762: test eax, eax
        if (R.zf) { pc = 0x7e877f; continue; } // 7e8764: je 0x7e877f
        pc = 0x7e8766; continue;
      case 0x7e8766:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e8766: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x238) | 0) >>> 0, 0xffffffff); // 7e876a: mov dword ptr [esp + 0x238], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7e8775: call 0x68d040
        pc = 0x7e865a; continue; // 7e877a: jmp 0x7e865a
      case 0x7e877f:
        R.eax = (R.m.u32(((R.esp + 0x240) | 0) >>> 0)) | 0; // 7e877f: mov eax, dword ptr [esp + 0x240]
        R.edi = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 7e8786: mov edi, dword ptr [ebx + 0x1c]
        R.sub(R.m.u32(((R.eax + 0x39) | 0) >>> 0), (R.edi >>> 0), 32); // 7e8789: cmp dword ptr [eax + 0x39], edi
        if (R.zf) { pc = 0x7e879d; continue; } // 7e878c: je 0x7e879d
        pc = 0x7e878e; continue;
      case 0x7e878e:
        R.sub(R.m.u32(((R.eax + 0x24) | 0) >>> 0), (R.edi >>> 0), 32); // 7e878e: cmp dword ptr [eax + 0x24], edi
        if (R.zf) { pc = 0x7e879d; continue; } // 7e8791: je 0x7e879d
        pc = 0x7e8793; continue;
      case 0x7e8793:
        R.edi = (R.m.u32(((R.ebx + 0x20) | 0) >>> 0)) | 0; // 7e8793: mov edi, dword ptr [ebx + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8796: mov al, byte ptr [ebx + 0x41]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7e8799: xor edx, edx
        pc = 0x7e87a2; continue; // 7e879b: jmp 0x7e87a2
      case 0x7e879d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e879d: mov al, byte ptr [ebx + 0x40]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7e87a0: xor edx, edx
        pc = 0x7e87a2; continue;
      case 0x7e87a2:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e87a2: test al, al
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e87a4: sete dl
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7e87a7: test edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 7e87a9: sete dl
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e87ac: mov ax, word ptr [esi + 6]
        R.push((R.edx >>> 0)); // 7e87b0: push edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e87b1: mov cx, word ptr [esi + 4]
        R.push(0xfffffffe); // 7e87b5: push -2
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 7e87b7: lea edx, [esp + 0x20]
        R.push(0xffffffff); // 7e87bb: push -1
        R.push((R.edx >>> 0)); // 7e87bd: push edx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7e87be: mov edx, dword ptr [edi]
        R.push((R.edx >>> 0)); // 7e87c0: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7e87c1: mov edx, dword ptr [esp + 0x24]
        R.push((R.ebp >>> 0)); // 7e87c5: push ebp
        R.push((R.edx >>> 0)); // 7e87c6: push edx
        R.push((R.eax >>> 0)); // 7e87c7: push eax
        R.push((R.ecx >>> 0)); // 7e87c8: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e87c9: mov ecx, dword ptr [0xae2a58]
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 7e87cf: call 0x5acbe0
        R.eax = (R.m.u32(((R.esp + 0x1a) | 0) >>> 0)) | 0; // 7e87d4: mov eax, dword ptr [esp + 0x1a]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e87d8: lea ecx, [esp + 0x18]
        R.m.w32(((R.esp + 0x22) | 0) >>> 0, (R.eax >>> 0)); // 7e87dc: mov dword ptr [esp + 0x22], eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 7e87e0: xor edi, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e87e2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e87e7: test eax, eax
        if (R.zf) { pc = 0x7e8823; continue; } // 7e87e9: je 0x7e8823
        pc = 0x7e87eb; continue;
      case 0x7e87eb:
        R.sub(R.m.u8(((R.eax + 0x43) | 0) >>> 0), 0xff, 8); // 7e87eb: cmp byte ptr [eax + 0x43], 0xff
        if (!R.zf) { pc = 0x7e8816; continue; } // 7e87ef: jne 0x7e8816
        pc = 0x7e87f1; continue;
      case 0x7e87f1:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e87f1: mov eax, dword ptr [eax]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e87f3: test eax, eax
        if (R.cL) { pc = 0x7e8816; continue; } // 7e87f5: jl 0x7e8816
        pc = 0x7e87f7; continue;
      case 0x7e87f7:
        R.edx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 7e87f7: mov edx, dword ptr [ebx]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7e87f9: test edx, edx
        if (R.cL) { pc = 0x7e8816; continue; } // 7e87fb: jl 0x7e8816
        pc = 0x7e87fd; continue;
      case 0x7e87fd:
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 7e87fd: mov ecx, dword ptr [0xadadfc]
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 7e8803: mov eax, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e8806: mov al, byte ptr [eax + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 7e8809: cmp al, 0xff
        if (R.zf) { pc = 0x7e8816; continue; } // 7e880b: je 0x7e8816
        pc = 0x7e880d; continue;
      case 0x7e880d:
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 7e880d: mov ecx, dword ptr [ecx + edx*4]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.ecx + 0x50) | 0) >>> 0), 8); // 7e8810: cmp al, byte ptr [ecx + 0x50]
        if (!R.zf) { pc = 0x7e8816; continue; } // 7e8813: jne 0x7e8816
        pc = 0x7e8815; continue;
      case 0x7e8815:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 7e8815: inc edi
        pc = 0x7e8816; continue;
      case 0x7e8816:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e8816: lea ecx, [esp + 0x18]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e881a: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e881f: test eax, eax
        if (!R.zf) { pc = 0x7e87eb; continue; } // 7e8821: jne 0x7e87eb
        pc = 0x7e8823; continue;
      case 0x7e8823:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 7e8823: movsx dx, byte ptr [esi]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7e8827: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 7e8829: cmp dx, di
        R.eax = ((R.eax & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7e882c: setge al
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 7e882f: lea ecx, [esp + 0x18]
        R.esi = ((R.eax >>> 0)) | 0; // 7e8833: mov esi, eax
        R.m.w32(((R.esp + 0x238) | 0) >>> 0, 0xffffffff); // 7e8835: mov dword ptr [esp + 0x238], 0xffffffff
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 7e8840: call 0x68d040
        R.eax = ((R.esi >>> 0)) | 0; // 7e8845: mov eax, esi
        pc = 0x7e865c; continue; // 7e8847: jmp 0x7e865c
      case 0x7e884c:
        R.sub(R.m.u16(((R.esi + 0x2) | 0) >>> 0), 0xffff, 16); // 7e884c: cmp word ptr [esi + 2], -1
        if (R.zf) { pc = 0x7e88a3; continue; } // 7e8851: je 0x7e88a3
        pc = 0x7e8853; continue;
      case 0x7e8853:
        R.eax = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 7e8853: mov eax, dword ptr [esp + 0x24c]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7e885a: cmp eax, ebp
        if (R.zf) { pc = 0x7e8899; continue; } // 7e885c: je 0x7e8899
        pc = 0x7e885e; continue;
      case 0x7e885e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e885e: mov cx, word ptr [eax + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7e8862: mov dx, word ptr [eax + 0x2a]
        R.push((R.ecx >>> 0)); // 7e8866: push ecx
        R.push((R.edx >>> 0)); // 7e8867: push edx
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 7e8868: lea ecx, [esp + 0x30]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 7e886c: call 0x549ef0
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 7e8871: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 7e8874: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 7e8877: push ecx
        R.push((R.edx >>> 0)); // 7e8878: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 7e8879: mov ecx, eax
        R.m.w32(((R.esp + 0x240) | 0) >>> 0, (R.ebx >>> 0)); // 7e887b: mov dword ptr [esp + 0x240], ebx
        R.call(0x54cdb0, { n: 2, thisEcx: true, calleeClean: true }); // 7e8882: call 0x54cdb0
        R.ecx = (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e8887: movsx ecx, word ptr [esi + 2]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7e888b: xor edx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e888d: cmp eax, ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7e888f: setl dl
        R.eax = ((R.edx >>> 0)) | 0; // 7e8892: mov eax, edx
        pc = 0x7e865c; continue; // 7e8894: jmp 0x7e865c
      case 0x7e8899:
        R.eax = (0x1) | 0; // 7e8899: mov eax, 1
        pc = 0x7e865c; continue; // 7e889e: jmp 0x7e865c
      case 0x7e88a3:
        R.eax = (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e88a3: movsx eax, byte ptr [esi + 1]
        R.ecx = (((R.m.u16(((R.esp + 0x248) | 0) >>> 0)) << 16 >> 16)) | 0; // 7e88a7: movsx ecx, word ptr [esp + 0x248]
        R.edx = (((R.m.u8(((R.esi) | 0) >>> 0)) << 24 >> 24)) | 0; // 7e88af: movsx edx, byte ptr [esi]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7e88b2: add eax, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7e88b4: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7e88b6: cmp eax, edx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7e88b8: setle cl
        R.eax = ((R.ecx >>> 0)) | 0; // 7e88bb: mov eax, ecx
        pc = 0x7e865c; continue; // 7e88bd: jmp 0x7e865c
      default: throw new Error(`f_7e85b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
