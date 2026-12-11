// 0x57fd60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 57dab0=0t, 57e7e0=0t, 57ed10=3tc, 57f600=0t, 57f920=0t, 57fa10=0t, 5ae6d0=2c, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57fd60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57fd60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57fd60:
        R.push(0xffffffff); // 57fd60: push -1
        R.push(0x9589a6); // 57fd62: push 0x9589a6
        R.eax = (0) | 0; // 57fd67: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 57fd6d: push eax
        /* fs */ // 57fd6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x218, 32)) | 0; // 57fd75: sub esp, 0x218
        R.push((R.ebx >>> 0)); // 57fd7b: push ebx
        R.push((R.ebp >>> 0)); // 57fd7c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 57fd7d: mov ebp, dword ptr [esp + 0x230]
        R.push((R.esi >>> 0)); // 57fd84: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57fd85: mov esi, ecx
        R.push((R.edi >>> 0)); // 57fd87: push edi
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 57fd88: mov eax, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 57fd8b: mov ecx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 57fd8e: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 57fd92: mov dword ptr [esp + 0x1c], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fd96: mov dx, word ptr [esi + 0xb8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fd9d: mov ax, word ptr [esi + 0xb6]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 57fda4: add dx, word ptr [esi + 0x40]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57fda8: xor ebx, ebx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 57fdaa: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x230) | 0) >>> 0, (R.ebx >>> 0)); // 57fdae: mov dword ptr [esp + 0x230], ebx
        R.push((R.edx >>> 0)); // 57fdb5: push edx
        R.push((R.eax >>> 0)); // 57fdb6: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 57fdb7: call 0x549ef0
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 57fdbc: mov edx, dword ptr [ebp]
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 57fdbf: mov ecx, dword ptr [ebp + 4]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fdc2: mov ax, word ptr [esp + 0x22]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 57fdc7: mov dword ptr [esp + 0x10], edx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 57fdcb: mov dword ptr [esp + 0x14], ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57fdcf: mov cx, word ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 57fdd4: cmp cx, ax
        R.m.w8(((R.esp + 0x230) | 0) >>> 0, 0x1); // 57fdd7: mov byte ptr [esp + 0x230], 1
        if (R.cf) { pc = 0x57ff1f; continue; } // 57fddf: jb 0x57ff1f
        pc = 0x57fde5; continue;
      case 0x57fde5:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 57fde5: mov edi, dword ptr [esp + 0x20]
        if (!R.cBE) { pc = 0x57fdfb; continue; } // 57fde9: ja 0x57fdfb
        pc = 0x57fdeb; continue;
      case 0x57fdeb:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57fdeb: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 57fded: cmp dx, di
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 57fdf0: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 57fdf3: cmp ecx, ebx
        if (!R.zf) { pc = 0x57ff1f; continue; } // 57fdf5: jne 0x57ff1f
        pc = 0x57fdfb; continue;
      case 0x57fdfb:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 57fdfb: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 57fdfe: mov edx, dword ptr [ebp + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 57fe01: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 57fe05: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 57fe0a: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x57ff80; continue; } // 57fe0e: jne 0x57ff80
        pc = 0x57fe14; continue;
      case 0x57fe14:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 57fe14: cmp cx, di
        if (!R.zf) { pc = 0x57ff80; continue; } // 57fe17: jne 0x57ff80
        pc = 0x57fe1d; continue;
      case 0x57fe1d:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 57fe1d: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x57ff80; continue; } // 57fe20: jne 0x57ff80
        pc = 0x57fe26; continue;
      case 0x57fe26:
        R.sub(R.m.u32(((R.esp + 0x23c) | 0) >>> 0), (R.ebx >>> 0), 32); // 57fe26: cmp dword ptr [esp + 0x23c], ebx
        if (R.zf) { pc = 0x57ff80; continue; } // 57fe2d: je 0x57ff80
        pc = 0x57fe33; continue;
      case 0x57fe33:
        R.ecx = ((R.esi >>> 0)) | 0; // 57fe33: mov ecx, esi
        R.call(0x57f600, { n: 0, thisEcx: true, calleeClean: false }); // 57fe35: call 0x57f600
        R.ecx = ((R.esi >>> 0)) | 0; // 57fe3a: mov ecx, esi
        R.call(0x57dab0, { n: 0, thisEcx: true, calleeClean: false }); // 57fe3c: call 0x57dab0
        R.ecx = ((R.esi >>> 0)) | 0; // 57fe41: mov ecx, esi
        R.call(0x57e7e0, { n: 0, thisEcx: true, calleeClean: false }); // 57fe43: call 0x57e7e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57fe48: test eax, eax
        if (!R.zf) { pc = 0x57fe7c; continue; } // 57fe4a: jne 0x57fe7c
        pc = 0x57fe4c; continue;
      case 0x57fe4c:
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 57fe4c: lea eax, [esp + 0x28]
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 57fe50: lea ecx, [esp + 0x128]
        R.push((R.eax >>> 0)); // 57fe57: push eax
        R.push((R.ecx >>> 0)); // 57fe58: push ecx
        R.push((R.ebx >>> 0)); // 57fe59: push ebx
        R.push((R.ebx >>> 0)); // 57fe5a: push ebx
        R.push(0x9c4674); // 57fe5b: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57fe60: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57fe65: add esp, 0x14
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 57fe68: lea edx, [esp + 0x28]
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 57fe6c: lea eax, [esp + 0x128]
        R.push(0x5a8); // 57fe73: push 0x5a8
        R.push((R.edx >>> 0)); // 57fe78: push edx
        R.push((R.eax >>> 0)); // 57fe79: push eax
        pc = 0x57fef1; continue; // 57fe7a: jmp 0x57fef1
      case 0x57fe7c:
        R.ecx = ((R.esi >>> 0)) | 0; // 57fe7c: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 57fe7e: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57fe83: test eax, eax
        if (!R.zf) { pc = 0x57feb7; continue; } // 57fe85: jne 0x57feb7
        pc = 0x57fe87; continue;
      case 0x57fe87:
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 57fe87: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 57fe8e: lea edx, [esp + 0x28]
        R.push((R.ecx >>> 0)); // 57fe92: push ecx
        R.push((R.edx >>> 0)); // 57fe93: push edx
        R.push((R.ebx >>> 0)); // 57fe94: push ebx
        R.push((R.ebx >>> 0)); // 57fe95: push ebx
        R.push(0x9c4674); // 57fe96: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57fe9b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57fea0: add esp, 0x14
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 57fea3: lea eax, [esp + 0x128]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 57feaa: lea ecx, [esp + 0x28]
        R.push(0x5af); // 57feae: push 0x5af
        R.push((R.eax >>> 0)); // 57feb3: push eax
        R.push((R.ecx >>> 0)); // 57feb4: push ecx
        pc = 0x57fef1; continue; // 57feb5: jmp 0x57fef1
      case 0x57feb7:
        R.push((R.ebx >>> 0)); // 57feb7: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 57feb8: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 57feba: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57febf: test eax, eax
        if (!R.zf) { pc = 0x57ff26; continue; } // 57fec1: jne 0x57ff26
        pc = 0x57fec3; continue;
      case 0x57fec3:
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 57fec3: lea edx, [esp + 0x128]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 57feca: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 57fece: push edx
        R.push((R.eax >>> 0)); // 57fecf: push eax
        R.push((R.ebx >>> 0)); // 57fed0: push ebx
        R.push((R.ebx >>> 0)); // 57fed1: push ebx
        R.push(0x9c4674); // 57fed2: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57fed7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57fedc: add esp, 0x14
        R.ecx = (((R.esp + 0x128) | 0)) | 0; // 57fedf: lea ecx, [esp + 0x128]
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 57fee6: lea edx, [esp + 0x28]
        R.push(0x5b6); // 57feea: push 0x5b6
        R.push((R.ecx >>> 0)); // 57feef: push ecx
        R.push((R.edx >>> 0)); // 57fef0: push edx
        pc = 0x57fef1; continue;
      case 0x57fef1:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57fef1: call 0x90d130
        R.push((R.eax >>> 0)); // 57fef6: push eax
        R.push(0x9870e8); // 57fef7: push 0x9870e8
        R.push(0xae24d0); // 57fefc: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57ff01: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57ff06: push ebx
        R.push(0xae24d0); // 57ff07: push 0xae24d0
        R.push(0x9870e0); // 57ff0c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57ff11: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57ff16: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57ff19: mov dword ptr [0xb67a34], ebx
        pc = 0x57ff1f; continue;
      case 0x57ff1f:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 57ff1f: xor al, al
        pc = 0x57ffb1; continue; // 57ff21: jmp 0x57ffb1
      case 0x57ff26:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57ff26: xor edi, edi
        pc = 0x57ff28; continue;
      case 0x57ff28:
        R.push(0x6); // 57ff28: push 6
        R.push((R.ebx >>> 0)); // 57ff2a: push ebx
        R.push((R.edi >>> 0)); // 57ff2b: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57ff2c: mov ecx, esi
        R.call(0x57ed10, { n: 3, thisEcx: true, calleeClean: true }); // 57ff2e: call 0x57ed10
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 57ff33: inc edi
        R.sub((R.edi >>> 0), 0x8, 32); // 57ff34: cmp edi, 8
        if (R.cL) { pc = 0x57ff28; continue; } // 57ff37: jl 0x57ff28
        pc = 0x57ff39; continue;
      case 0x57ff39:
        R.eax = (R.m.u32(((R.esi + 0xf7) | 0) >>> 0)) | 0; // 57ff39: mov eax, dword ptr [esi + 0xf7]
        R.push((R.eax >>> 0)); // 57ff3f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57ff40: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57ff45: add esp, 4
        R.ecx = ((R.esi >>> 0)) | 0; // 57ff48: mov ecx, esi
        R.m.w32(((R.esi + 0xf7) | 0) >>> 0, (R.ebx >>> 0)); // 57ff4a: mov dword ptr [esi + 0xf7], ebx
        R.call(0x57f920, { n: 0, thisEcx: true, calleeClean: false }); // 57ff50: call 0x57f920
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57ff55: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 57ff57: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 57ff59: call dword ptr [edx + 0x5c]
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57ff5c: mov eax, dword ptr [esi + 0xee]
        R.push((R.eax >>> 0)); // 57ff62: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57ff63: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57ff68: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 57ff6b: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 57ff71: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 57ff77: mov dword ptr [esi + 0x45], 1
        pc = 0x57ffa1; continue; // 57ff7e: jmp 0x57ffa1
      case 0x57ff80:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 57ff80: mov ecx, dword ptr [esi + 4]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57ff83: lea eax, [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57ff87: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 57ff89: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 57ff8f: push edx
        R.push((R.eax >>> 0)); // 57ff90: push eax
        R.call(0x5ae6d0, { n: 2, thisEcx: false, calleeClean: true }); // 57ff91: call 0x5ae6d0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57ff96: test al, al
        if (R.zf) { pc = 0x57ffa1; continue; } // 57ff98: je 0x57ffa1
        pc = 0x57ff9a; continue;
      case 0x57ff9a:
        R.ecx = ((R.esi >>> 0)) | 0; // 57ff9a: mov ecx, esi
        R.call(0x57fa10, { n: 0, thisEcx: true, calleeClean: false }); // 57ff9c: call 0x57fa10
        pc = 0x57ffa1; continue;
      case 0x57ffa1:
        R.ecx = (R.m.u32(((R.esp + 0x23c) | 0) >>> 0)) | 0; // 57ffa1: mov ecx, dword ptr [esp + 0x23c]
        R.push((R.ecx >>> 0)); // 57ffa8: push ecx
        R.push((R.ebp >>> 0)); // 57ffa9: push ebp
        R.ecx = ((R.esi >>> 0)) | 0; // 57ffaa: mov ecx, esi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 57ffac: call 0x6847c0
        pc = 0x57ffb1; continue;
      case 0x57ffb1:
        R.ecx = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 57ffb1: mov ecx, dword ptr [esp + 0x228]
        R.edi = (R.pop()) | 0; // 57ffb8: pop edi
        R.esi = (R.pop()) | 0; // 57ffb9: pop esi
        R.ebp = (R.pop()) | 0; // 57ffba: pop ebp
        R.ebx = (R.pop()) | 0; // 57ffbb: pop ebx
        /* fs */ // 57ffbc: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 57ffc3: add esp, 0x224
        return R.ret(2); // 57ffc9: ret 8
      default: throw new Error(`f_57fd60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
