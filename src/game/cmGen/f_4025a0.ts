// 0x4025a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4019c0=0t, 401ea0=1tc, 4022c0=0t, 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4025a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4025a0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4025a0:
        R.push(0xffffffff); // 4025a0: push -1
        R.push(0x953546); // 4025a2: push 0x953546
        R.eax = (0) | 0; // 4025a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4025ad: push eax
        /* fs */ // 4025ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 4025b5: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 4025bb: push ebx
        R.push((R.ebp >>> 0)); // 4025bc: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 4025bd: mov ebp, dword ptr [esp + 0x230]
        R.push((R.esi >>> 0)); // 4025c4: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4025c5: mov esi, ecx
        R.push((R.edi >>> 0)); // 4025c7: push edi
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4025c8: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4025cb: mov ecx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 4025ce: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 4025d2: mov dword ptr [esp + 0x24], ecx
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 4025d6: mov eax, dword ptr [esp + 0x23c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4025dd: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4025df: cmp eax, ebx
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 4025e1: mov dword ptr [esp + 0x230], ebx
        if (!R.zf) { pc = 0x4025f0; continue; } // 4025e8: jne 0x4025f0
        pc = 0x4025ea; continue;
      case 0x4025ea:
        R.push((R.ebx >>> 0)); // 4025ea: push ebx
        pc = 0x4027a2; continue; // 4025eb: jmp 0x4027a2
      case 0x4025f0:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4025f0: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4025f7: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 4025fe: add dx, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 402602: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 402606: push edx
        R.push((R.eax >>> 0)); // 402607: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 402608: call 0x549ef0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 40260d: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 402610: mov ecx, dword ptr [ebp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402613: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 402618: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 40261c: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 402620: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 402625: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 402628: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x402763; continue; } // 402630: jb 0x402763
        pc = 0x402636; continue;
      case 0x402636:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 402636: mov edi, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x40264c; continue; } // 40263a: ja 0x40264c
        pc = 0x40263c; continue;
      case 0x40263c:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 40263c: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 40263e: cmp dx, di
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 402641: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 402644: cmp ecx, ebx
        if (!R.zf) { pc = 0x402763; continue; } // 402646: jne 0x402763
        pc = 0x40264c; continue;
      case 0x40264c:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 40264c: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 40264f: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 402652: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 402656: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 40265b: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x40279a; continue; } // 40265f: jne 0x40279a
        pc = 0x402665; continue;
      case 0x402665:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 402665: cmp cx, di
        if (!R.zf) { pc = 0x40279a; continue; } // 402668: jne 0x40279a
        pc = 0x40266e; continue;
      case 0x40266e:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 40266e: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x40279a; continue; } // 402671: jne 0x40279a
        pc = 0x402677; continue;
      case 0x402677:
        R.ecx = ((R.esi >>> 0)) | 0; // 402677: mov ecx, esi
        R.call(0x4022c0, { n: 0, thisEcx: true, calleeClean: false }); // 402679: call 0x4022c0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 40267e: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 402680: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 402682: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 402685: mov ecx, esi
        R.call(0x4019c0, { n: 0, thisEcx: true, calleeClean: false }); // 402687: call 0x4019c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 40268c: test eax, eax
        if (!R.zf) { pc = 0x4026c0; continue; } // 40268e: jne 0x4026c0
        pc = 0x402690; continue;
      case 0x402690:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 402690: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 402694: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 40269b: push ecx
        R.push((R.edx >>> 0)); // 40269c: push edx
        R.push((R.ebx >>> 0)); // 40269d: push ebx
        R.push((R.ebx >>> 0)); // 40269e: push ebx
        R.push(0x9870f8); // 40269f: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4026a4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4026a9: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4026ac: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4026b0: lea ecx, [esp + 0x128]
        R.push(0x3c2); // 4026b7: push 0x3c2
        R.push((R.eax >>> 0)); // 4026bc: push eax
        R.push((R.ecx >>> 0)); // 4026bd: push ecx
        pc = 0x402735; continue; // 4026be: jmp 0x402735
      case 0x4026c0:
        R.ecx = ((R.esi >>> 0)) | 0; // 4026c0: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 4026c2: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4026c7: test eax, eax
        if (!R.zf) { pc = 0x4026fb; continue; } // 4026c9: jne 0x4026fb
        pc = 0x4026cb; continue;
      case 0x4026cb:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 4026cb: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 4026d2: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 4026d6: push edx
        R.push((R.eax >>> 0)); // 4026d7: push eax
        R.push((R.ebx >>> 0)); // 4026d8: push ebx
        R.push((R.ebx >>> 0)); // 4026d9: push ebx
        R.push(0x9870f8); // 4026da: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4026df: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4026e4: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 4026e7: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 4026ee: lea edx, [esp + 0x28]
        R.push(0x3c8); // 4026f2: push 0x3c8
        R.push((R.ecx >>> 0)); // 4026f7: push ecx
        R.push((R.edx >>> 0)); // 4026f8: push edx
        pc = 0x402735; continue; // 4026f9: jmp 0x402735
      case 0x4026fb:
        R.push((R.ebx >>> 0)); // 4026fb: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 4026fc: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 4026fe: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 402703: test eax, eax
        if (!R.zf) { pc = 0x402767; continue; } // 402705: jne 0x402767
        pc = 0x402707; continue;
      case 0x402707:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 402707: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 40270e: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 402712: push eax
        R.push((R.ecx >>> 0)); // 402713: push ecx
        R.push((R.ebx >>> 0)); // 402714: push ebx
        R.push((R.ebx >>> 0)); // 402715: push ebx
        R.push(0x9870f8); // 402716: push 0x9870f8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 40271b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 402720: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 402723: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 40272a: lea eax, [esp + 0x28]
        R.push(0x3cf); // 40272e: push 0x3cf
        R.push((R.edx >>> 0)); // 402733: push edx
        R.push((R.eax >>> 0)); // 402734: push eax
        pc = 0x402735; continue;
      case 0x402735:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 402735: call 0x90d130
        R.push((R.eax >>> 0)); // 40273a: push eax
        R.push(0x9870e8); // 40273b: push 0x9870e8
        R.push(0xae24d0); // 402740: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 402745: call 0x944c9f
        R.push((R.ebx >>> 0)); // 40274a: push ebx
        R.push(0xae24d0); // 40274b: push 0xae24d0
        R.push(0x9870e0); // 402750: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 402755: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 40275a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 40275d: mov dword ptr [0xb67a34], ebx
        pc = 0x402763; continue;
      case 0x402763:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 402763: xor al, al
        pc = 0x4027aa; continue; // 402765: jmp 0x4027aa
      case 0x402767:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 402767: xor edi, edi
        pc = 0x402769; continue;
      case 0x402769:
        R.push((R.edi >>> 0)); // 402769: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 40276a: mov ecx, esi
        R.call(0x401ea0, { n: 1, thisEcx: true, calleeClean: true }); // 40276c: call 0x401ea0
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 402771: inc edi
        R.sub((R.edi >>> 0), 0x3, 32); // 402772: cmp edi, 3
        if (R.cL) { pc = 0x402769; continue; } // 402775: jl 0x402769
        pc = 0x402777; continue;
      case 0x402777:
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 402777: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 40277d: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 40277e: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 402783: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 402786: mov dword ptr [esi + 0xee], ebx
        R.m.w16(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 40278c: mov word ptr [esi + 0xf2], bx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 402793: mov dword ptr [esi + 0x45], 1
        pc = 0x40279a; continue;
      case 0x40279a:
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 40279a: mov edx, dword ptr [esp + 0x23c]
        R.push((R.edx >>> 0)); // 4027a1: push edx
        pc = 0x4027a2; continue;
      case 0x4027a2:
        R.push((R.ebp >>> 0)); // 4027a2: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 4027a3: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 4027a5: call 0x6847c0
        pc = 0x4027aa; continue;
      case 0x4027aa:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 4027aa: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 4027b1: pop edi
        R.esi = (R.pop()) | 0; // 4027b2: pop esi
        R.ebp = (R.pop()) | 0; // 4027b3: pop ebp
        R.ebx = (R.pop()) | 0; // 4027b4: pop ebx
        /* fs */ // 4027b5: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 4027bc: add esp, 0x224
        return R.ret(2); // 4027c2: ret 8
      default: throw new Error(`f_4025a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
