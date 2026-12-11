// 0x92a6b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 929aa0=0t, 929e60=0t, 92a8b0=0t, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92a6b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92a6b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92a6b0:
        R.push(0xffffffff); // 92a6b0: push -1
        R.push(0x965f0b); // 92a6b2: push 0x965f0b
        R.eax = (0) | 0; // 92a6b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92a6bd: push eax
        /* fs */ // 92a6be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 92a6c5: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 92a6cb: push ebx
        R.push((R.ebp >>> 0)); // 92a6cc: push ebp
        R.push((R.esi >>> 0)); // 92a6cd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92a6ce: mov esi, ecx
        R.push((R.edi >>> 0)); // 92a6d0: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a6d1: mov ax, word ptr [esi + 0xb8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a6d8: mov cx, word ptr [esi + 0xb6]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 92a6df: add ax, word ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 92a6e3: push eax
        R.push((R.ecx >>> 0)); // 92a6e4: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 92a6e5: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 92a6e9: call 0x549ef0
        R.edi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 92a6ee: mov edi, dword ptr [esp + 0x230]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 92a6f5: xor ebx, ebx
        R.m.w32(((R.esp + 0x228) | 0) >>> 0, (R.ebx >>> 0)); // 92a6f7: mov dword ptr [esp + 0x228], ebx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 92a6fe: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 92a700: mov eax, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 92a703: mov dword ptr [esp + 0x10], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a707: mov cx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 92a70c: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92a710: mov ax, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 92a715: cmp cx, ax
        if (R.cf) { pc = 0x92a857; continue; } // 92a718: jb 0x92a857
        pc = 0x92a71e; continue;
      case 0x92a71e:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 92a71e: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x92a734; continue; } // 92a722: ja 0x92a734
        pc = 0x92a724; continue;
      case 0x92a724:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92a724: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 92a726: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 92a729: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 92a72c: cmp ecx, ebx
        if (!R.zf) { pc = 0x92a857; continue; } // 92a72e: jne 0x92a857
        pc = 0x92a734; continue;
      case 0x92a734:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 92a734: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 92a736: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 92a739: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 92a73d: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 92a742: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x92a884; continue; } // 92a746: jne 0x92a884
        pc = 0x92a74c; continue;
      case 0x92a74c:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 92a74c: cmp cx, bp
        if (!R.zf) { pc = 0x92a884; continue; } // 92a74f: jne 0x92a884
        pc = 0x92a755; continue;
      case 0x92a755:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 92a755: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x92a884; continue; } // 92a758: jne 0x92a884
        pc = 0x92a75e; continue;
      case 0x92a75e:
        R.sub(R.m.u32(((R.esp + 0x234) | 0) >>> 0), (R.ebx >>> 0), 32); // 92a75e: cmp dword ptr [esp + 0x234], ebx
        if (!R.zf) { pc = 0x92a884; continue; } // 92a765: jne 0x92a884
        pc = 0x92a76b; continue;
      case 0x92a76b:
        R.ecx = ((R.esi >>> 0)) | 0; // 92a76b: mov ecx, esi
        R.call(0x92a8b0, { n: 0, thisEcx: true, calleeClean: false }); // 92a76d: call 0x92a8b0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92a772: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 92a774: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 92a776: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 92a779: mov ecx, esi
        R.call(0x929aa0, { n: 0, thisEcx: true, calleeClean: false }); // 92a77b: call 0x929aa0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92a780: test eax, eax
        if (!R.zf) { pc = 0x92a7b4; continue; } // 92a782: jne 0x92a7b4
        pc = 0x92a784; continue;
      case 0x92a784:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 92a784: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 92a788: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 92a78f: push ecx
        R.push((R.edx >>> 0)); // 92a790: push edx
        R.push((R.ebx >>> 0)); // 92a791: push ebx
        R.push((R.ebx >>> 0)); // 92a792: push ebx
        R.push(0xad5764); // 92a793: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92a798: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92a79d: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 92a7a0: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 92a7a4: lea ecx, [esp + 0x120]
        R.push(0x3c7); // 92a7ab: push 0x3c7
        R.push((R.eax >>> 0)); // 92a7b0: push eax
        R.push((R.ecx >>> 0)); // 92a7b1: push ecx
        pc = 0x92a829; continue; // 92a7b2: jmp 0x92a829
      case 0x92a7b4:
        R.ecx = ((R.esi >>> 0)) | 0; // 92a7b4: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 92a7b6: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92a7bb: test eax, eax
        if (!R.zf) { pc = 0x92a7ef; continue; } // 92a7bd: jne 0x92a7ef
        pc = 0x92a7bf; continue;
      case 0x92a7bf:
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 92a7bf: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 92a7c6: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 92a7ca: push edx
        R.push((R.eax >>> 0)); // 92a7cb: push eax
        R.push((R.ebx >>> 0)); // 92a7cc: push ebx
        R.push((R.ebx >>> 0)); // 92a7cd: push ebx
        R.push(0xad5764); // 92a7ce: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92a7d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92a7d8: add esp, 0x14
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 92a7db: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 92a7e2: lea edx, [esp + 0x20]
        R.push(0x3ce); // 92a7e6: push 0x3ce
        R.push((R.ecx >>> 0)); // 92a7eb: push ecx
        R.push((R.edx >>> 0)); // 92a7ec: push edx
        pc = 0x92a829; continue; // 92a7ed: jmp 0x92a829
      case 0x92a7ef:
        R.push((R.ebx >>> 0)); // 92a7ef: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 92a7f0: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 92a7f2: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92a7f7: test eax, eax
        if (!R.zf) { pc = 0x92a85b; continue; } // 92a7f9: jne 0x92a85b
        pc = 0x92a7fb; continue;
      case 0x92a7fb:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 92a7fb: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 92a802: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 92a806: push eax
        R.push((R.ecx >>> 0)); // 92a807: push ecx
        R.push((R.ebx >>> 0)); // 92a808: push ebx
        R.push((R.ebx >>> 0)); // 92a809: push ebx
        R.push(0xad5764); // 92a80a: push 0xad5764
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92a80f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92a814: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 92a817: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 92a81e: lea eax, [esp + 0x20]
        R.push(0x3d5); // 92a822: push 0x3d5
        R.push((R.edx >>> 0)); // 92a827: push edx
        R.push((R.eax >>> 0)); // 92a828: push eax
        pc = 0x92a829; continue;
      case 0x92a829:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92a829: call 0x90d130
        R.push((R.eax >>> 0)); // 92a82e: push eax
        R.push(0x9870e8); // 92a82f: push 0x9870e8
        R.push(0xae24d0); // 92a834: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92a839: call 0x944c9f
        R.push((R.ebx >>> 0)); // 92a83e: push ebx
        R.push(0xae24d0); // 92a83f: push 0xae24d0
        R.push(0x9870e0); // 92a844: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92a849: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92a84e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 92a851: mov dword ptr [0xb67a34], ebx
        pc = 0x92a857; continue;
      case 0x92a857:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 92a857: xor al, al
        pc = 0x92a894; continue; // 92a859: jmp 0x92a894
      case 0x92a85b:
        R.ecx = ((R.esi >>> 0)) | 0; // 92a85b: mov ecx, esi
        R.call(0x929e60, { n: 0, thisEcx: true, calleeClean: false }); // 92a85d: call 0x929e60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 92a862: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 92a868: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 92a869: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92a86e: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 92a871: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 92a877: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 92a87d: mov dword ptr [esi + 0x45], 1
        pc = 0x92a884; continue;
      case 0x92a884:
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 92a884: mov edx, dword ptr [esp + 0x234]
        R.ecx = ((R.esi >>> 0)) | 0; // 92a88b: mov ecx, esi
        R.push((R.edx >>> 0)); // 92a88d: push edx
        R.push((R.edi >>> 0)); // 92a88e: push edi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 92a88f: call 0x6847c0
        pc = 0x92a894; continue;
      case 0x92a894:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 92a894: mov ecx, dword ptr [esp + 0x220]
        R.edi = (R.pop()) | 0; // 92a89b: pop edi
        R.esi = (R.pop()) | 0; // 92a89c: pop esi
        R.ebp = (R.pop()) | 0; // 92a89d: pop ebp
        R.ebx = (R.pop()) | 0; // 92a89e: pop ebx
        /* fs */ // 92a89f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 92a8a6: add esp, 0x21c
        return R.ret(2); // 92a8ac: ret 8
      default: throw new Error(`f_92a6b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
