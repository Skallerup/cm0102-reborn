// 0x79a100 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 7995a0=0t, 799a60=1tc, 799e30=0t, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_79a100(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x79a100;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x79a100:
        R.push(0xffffffff); // 79a100: push -1
        R.push(0x95ec26); // 79a102: push 0x95ec26
        R.eax = (0) | 0; // 79a107: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 79a10d: push eax
        /* fs */ // 79a10e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 79a115: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 79a11b: push ebx
        R.push((R.ebp >>> 0)); // 79a11c: push ebp
        R.push((R.esi >>> 0)); // 79a11d: push esi
        R.push((R.edi >>> 0)); // 79a11e: push edi
        R.edi = (R.m.u32(((R.esp + 0x238) | 0) >>> 0)) | 0; // 79a11f: mov edi, dword ptr [esp + 0x238]
        R.esi = ((R.ecx >>> 0)) | 0; // 79a126: mov esi, ecx
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79a128: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 79a12a: mov ecx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 79a12d: mov dword ptr [esp + 0x20], eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 79a131: mov dword ptr [esp + 0x24], ecx
        R.eax = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 79a135: mov eax, dword ptr [esp + 0x23c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 79a13c: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 79a13e: cmp eax, ebx
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 79a140: mov dword ptr [esp + 0x230], ebx
        if (!R.zf) { pc = 0x79a14f; continue; } // 79a147: jne 0x79a14f
        pc = 0x79a149; continue;
      case 0x79a149:
        R.push((R.ebx >>> 0)); // 79a149: push ebx
        pc = 0x79a2f7; continue; // 79a14a: jmp 0x79a2f7
      case 0x79a14f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79a14f: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79a156: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 79a15d: add dx, word ptr [esi + 0x40]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 79a161: lea ecx, [esp + 0x18]
        R.push((R.edx >>> 0)); // 79a165: push edx
        R.push((R.eax >>> 0)); // 79a166: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 79a167: call 0x549ef0
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79a16c: mov edx, dword ptr [edi]
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 79a16e: mov ecx, dword ptr [edi + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79a171: mov ax, word ptr [esp + 0x1a]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 79a176: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 79a17a: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 79a17e: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 79a183: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 79a186: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x79a2c0; continue; } // 79a18e: jb 0x79a2c0
        pc = 0x79a194; continue;
      case 0x79a194:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 79a194: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x79a1aa; continue; } // 79a198: ja 0x79a1aa
        pc = 0x79a19a; continue;
      case 0x79a19a:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 79a19a: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 79a19c: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 79a19f: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 79a1a2: cmp ecx, ebx
        if (!R.zf) { pc = 0x79a2c0; continue; } // 79a1a4: jne 0x79a2c0
        pc = 0x79a1aa; continue;
      case 0x79a1aa:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 79a1aa: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 79a1ac: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 79a1af: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 79a1b3: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 79a1b8: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x79a2ef; continue; } // 79a1bc: jne 0x79a2ef
        pc = 0x79a1c2; continue;
      case 0x79a1c2:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 79a1c2: cmp cx, bp
        if (!R.zf) { pc = 0x79a2ef; continue; } // 79a1c5: jne 0x79a2ef
        pc = 0x79a1cb; continue;
      case 0x79a1cb:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 79a1cb: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x79a2ef; continue; } // 79a1ce: jne 0x79a2ef
        pc = 0x79a1d4; continue;
      case 0x79a1d4:
        R.ecx = ((R.esi >>> 0)) | 0; // 79a1d4: mov ecx, esi
        R.call(0x799e30, { n: 0, thisEcx: true, calleeClean: false }); // 79a1d6: call 0x799e30
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 79a1db: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 79a1dd: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 79a1df: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 79a1e2: mov ecx, esi
        R.call(0x7995a0, { n: 0, thisEcx: true, calleeClean: false }); // 79a1e4: call 0x7995a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79a1e9: test eax, eax
        if (!R.zf) { pc = 0x79a21d; continue; } // 79a1eb: jne 0x79a21d
        pc = 0x79a1ed; continue;
      case 0x79a1ed:
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 79a1ed: lea ecx, [esp + 0x28]
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 79a1f1: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 79a1f8: push ecx
        R.push((R.edx >>> 0)); // 79a1f9: push edx
        R.push((R.ebx >>> 0)); // 79a1fa: push ebx
        R.push((R.ebx >>> 0)); // 79a1fb: push ebx
        R.push(0xa6a0ec); // 79a1fc: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79a201: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79a206: add esp, 0x14
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 79a209: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 79a20d: lea ecx, [esp + 0x128]
        R.push(0x405); // 79a214: push 0x405
        R.push((R.eax >>> 0)); // 79a219: push eax
        R.push((R.ecx >>> 0)); // 79a21a: push ecx
        pc = 0x79a292; continue; // 79a21b: jmp 0x79a292
      case 0x79a21d:
        R.ecx = ((R.esi >>> 0)) | 0; // 79a21d: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 79a21f: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79a224: test eax, eax
        if (!R.zf) { pc = 0x79a258; continue; } // 79a226: jne 0x79a258
        pc = 0x79a228; continue;
      case 0x79a228:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 79a228: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 79a22f: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 79a233: push edx
        R.push((R.eax >>> 0)); // 79a234: push eax
        R.push((R.ebx >>> 0)); // 79a235: push ebx
        R.push((R.ebx >>> 0)); // 79a236: push ebx
        R.push(0xa6a0ec); // 79a237: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79a23c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79a241: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 79a244: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 79a24b: lea edx, [esp + 0x28]
        R.push(0x40b); // 79a24f: push 0x40b
        R.push((R.ecx >>> 0)); // 79a254: push ecx
        R.push((R.edx >>> 0)); // 79a255: push edx
        pc = 0x79a292; continue; // 79a256: jmp 0x79a292
      case 0x79a258:
        R.push((R.ebx >>> 0)); // 79a258: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 79a259: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 79a25b: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 79a260: test eax, eax
        if (!R.zf) { pc = 0x79a2c4; continue; } // 79a262: jne 0x79a2c4
        pc = 0x79a264; continue;
      case 0x79a264:
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 79a264: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 79a26b: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 79a26f: push eax
        R.push((R.ecx >>> 0)); // 79a270: push ecx
        R.push((R.ebx >>> 0)); // 79a271: push ebx
        R.push((R.ebx >>> 0)); // 79a272: push ebx
        R.push(0xa6a0ec); // 79a273: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 79a278: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 79a27d: add esp, 0x14
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 79a280: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 79a287: lea eax, [esp + 0x28]
        R.push(0x412); // 79a28b: push 0x412
        R.push((R.edx >>> 0)); // 79a290: push edx
        R.push((R.eax >>> 0)); // 79a291: push eax
        pc = 0x79a292; continue;
      case 0x79a292:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 79a292: call 0x90d130
        R.push((R.eax >>> 0)); // 79a297: push eax
        R.push(0x9870e8); // 79a298: push 0x9870e8
        R.push(0xae24d0); // 79a29d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 79a2a2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 79a2a7: push ebx
        R.push(0xae24d0); // 79a2a8: push 0xae24d0
        R.push(0x9870e0); // 79a2ad: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 79a2b2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 79a2b7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 79a2ba: mov dword ptr [0xb67a34], ebx
        pc = 0x79a2c0; continue;
      case 0x79a2c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 79a2c0: xor al, al
        pc = 0x79a2ff; continue; // 79a2c2: jmp 0x79a2ff
      case 0x79a2c4:
        R.push((R.ebx >>> 0)); // 79a2c4: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 79a2c5: mov ecx, esi
        R.call(0x799a60, { n: 1, thisEcx: true, calleeClean: true }); // 79a2c7: call 0x799a60
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 79a2cc: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 79a2d2: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 79a2d3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 79a2d8: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 79a2db: mov dword ptr [esi + 0xee], ebx
        R.m.w16(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 79a2e1: mov word ptr [esi + 0xf2], bx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 79a2e8: mov dword ptr [esi + 0x45], 1
        pc = 0x79a2ef; continue;
      case 0x79a2ef:
        R.edx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 79a2ef: mov edx, dword ptr [esp + 0x23c]
        R.push((R.edx >>> 0)); // 79a2f6: push edx
        pc = 0x79a2f7; continue;
      case 0x79a2f7:
        R.push((R.edi >>> 0)); // 79a2f7: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 79a2f8: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 79a2fa: call 0x6847c0
        pc = 0x79a2ff; continue;
      case 0x79a2ff:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 79a2ff: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 79a306: pop edi
        R.esi = (R.pop()) | 0; // 79a307: pop esi
        R.ebp = (R.pop()) | 0; // 79a308: pop ebp
        R.ebx = (R.pop()) | 0; // 79a309: pop ebx
        /* fs */ // 79a30a: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 79a311: add esp, 0x224
        return R.ret(2); // 79a317: ret 8
      default: throw new Error(`f_79a100: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
