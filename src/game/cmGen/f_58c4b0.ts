// 0x58c4b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 58bcb0=0t, 58c100=0t, 58c6b0=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 6847c0=2tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_58c4b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x58c4b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x58c4b0:
        R.push(0xffffffff); // 58c4b0: push -1
        R.push(0x958deb); // 58c4b2: push 0x958deb
        R.eax = (0) | 0; // 58c4b7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 58c4bd: push eax
        /* fs */ // 58c4be: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 58c4c5: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 58c4cb: push ebx
        R.push((R.ebp >>> 0)); // 58c4cc: push ebp
        R.push((R.esi >>> 0)); // 58c4cd: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 58c4ce: mov esi, ecx
        R.push((R.edi >>> 0)); // 58c4d0: push edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0xb8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c4d1: mov ax, word ptr [esi + 0xb8]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xb6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c4d8: mov cx, word ptr [esi + 0xb6]
        R.eax = ((R.eax & 0xffff0000) | (((R.add(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 58c4df: add ax, word ptr [esi + 0x40]
        R.push((R.eax >>> 0)); // 58c4e3: push eax
        R.push((R.ecx >>> 0)); // 58c4e4: push ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 58c4e5: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 58c4e9: call 0x549ef0
        R.edi = (R.m.u32(((R.esp + 0x230) | 0) >>> 0)) | 0; // 58c4ee: mov edi, dword ptr [esp + 0x230]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 58c4f5: xor ebx, ebx
        R.m.w32(((R.esp + 0x228) | 0) >>> 0, (R.ebx >>> 0)); // 58c4f7: mov dword ptr [esp + 0x228], ebx
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58c4fe: mov edx, dword ptr [edi]
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58c500: mov eax, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 58c503: mov dword ptr [esp + 0x10], edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c507: mov cx, word ptr [esp + 0x12]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 58c50c: mov dword ptr [esp + 0x14], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x1a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 58c510: mov ax, word ptr [esp + 0x1a]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 58c515: cmp cx, ax
        if (R.cf) { pc = 0x58c657; continue; } // 58c518: jb 0x58c657
        pc = 0x58c51e; continue;
      case 0x58c51e:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 58c51e: mov ebp, dword ptr [esp + 0x18]
        if (!R.cBE) { pc = 0x58c534; continue; } // 58c522: ja 0x58c534
        pc = 0x58c524; continue;
      case 0x58c524:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 58c524: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 58c526: cmp dx, bp
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 58c529: setl cl
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 58c52c: cmp ecx, ebx
        if (!R.zf) { pc = 0x58c657; continue; } // 58c52e: jne 0x58c657
        pc = 0x58c534; continue;
      case 0x58c534:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 58c534: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 58c536: mov edx, dword ptr [edi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 58c539: mov dword ptr [esp + 0x10], ecx
        R.sub(R.m.u16(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 58c53d: cmp word ptr [esp + 0x12], ax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 58c542: mov dword ptr [esp + 0x14], edx
        if (!R.zf) { pc = 0x58c684; continue; } // 58c546: jne 0x58c684
        pc = 0x58c54c; continue;
      case 0x58c54c:
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 58c54c: cmp cx, bp
        if (!R.zf) { pc = 0x58c684; continue; } // 58c54f: jne 0x58c684
        pc = 0x58c555; continue;
      case 0x58c555:
        R.sub(R.m.u32(((R.esi + 0x45) | 0) >>> 0), (R.ebx >>> 0), 32); // 58c555: cmp dword ptr [esi + 0x45], ebx
        if (!R.zf) { pc = 0x58c684; continue; } // 58c558: jne 0x58c684
        pc = 0x58c55e; continue;
      case 0x58c55e:
        R.sub(R.m.u32(((R.esp + 0x234) | 0) >>> 0), (R.ebx >>> 0), 32); // 58c55e: cmp dword ptr [esp + 0x234], ebx
        if (!R.zf) { pc = 0x58c684; continue; } // 58c565: jne 0x58c684
        pc = 0x58c56b; continue;
      case 0x58c56b:
        R.ecx = ((R.esi >>> 0)) | 0; // 58c56b: mov ecx, esi
        R.call(0x58c6b0, { n: 0, thisEcx: true, calleeClean: false }); // 58c56d: call 0x58c6b0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 58c572: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 58c574: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 58c576: call dword ptr [eax + 0x5c]
        R.ecx = ((R.esi >>> 0)) | 0; // 58c579: mov ecx, esi
        R.call(0x58bcb0, { n: 0, thisEcx: true, calleeClean: false }); // 58c57b: call 0x58bcb0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58c580: test eax, eax
        if (!R.zf) { pc = 0x58c5b4; continue; } // 58c582: jne 0x58c5b4
        pc = 0x58c584; continue;
      case 0x58c584:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 58c584: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 58c588: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 58c58f: push ecx
        R.push((R.edx >>> 0)); // 58c590: push edx
        R.push((R.ebx >>> 0)); // 58c591: push ebx
        R.push((R.ebx >>> 0)); // 58c592: push ebx
        R.push(0x9c7474); // 58c593: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c598: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c59d: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 58c5a0: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 58c5a4: lea ecx, [esp + 0x120]
        R.push(0x32b); // 58c5ab: push 0x32b
        R.push((R.eax >>> 0)); // 58c5b0: push eax
        R.push((R.ecx >>> 0)); // 58c5b1: push ecx
        pc = 0x58c629; continue; // 58c5b2: jmp 0x58c629
      case 0x58c5b4:
        R.ecx = ((R.esi >>> 0)) | 0; // 58c5b4: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 58c5b6: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58c5bb: test eax, eax
        if (!R.zf) { pc = 0x58c5ef; continue; } // 58c5bd: jne 0x58c5ef
        pc = 0x58c5bf; continue;
      case 0x58c5bf:
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 58c5bf: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 58c5c6: lea eax, [esp + 0x20]
        R.push((R.edx >>> 0)); // 58c5ca: push edx
        R.push((R.eax >>> 0)); // 58c5cb: push eax
        R.push((R.ebx >>> 0)); // 58c5cc: push ebx
        R.push((R.ebx >>> 0)); // 58c5cd: push ebx
        R.push(0x9c7474); // 58c5ce: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c5d3: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c5d8: add esp, 0x14
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 58c5db: lea ecx, [esp + 0x120]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 58c5e2: lea edx, [esp + 0x20]
        R.push(0x332); // 58c5e6: push 0x332
        R.push((R.ecx >>> 0)); // 58c5eb: push ecx
        R.push((R.edx >>> 0)); // 58c5ec: push edx
        pc = 0x58c629; continue; // 58c5ed: jmp 0x58c629
      case 0x58c5ef:
        R.push((R.ebx >>> 0)); // 58c5ef: push ebx
        R.ecx = ((R.esi >>> 0)) | 0; // 58c5f0: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 58c5f2: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 58c5f7: test eax, eax
        if (!R.zf) { pc = 0x58c65b; continue; } // 58c5f9: jne 0x58c65b
        pc = 0x58c5fb; continue;
      case 0x58c5fb:
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 58c5fb: lea eax, [esp + 0x120]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 58c602: lea ecx, [esp + 0x20]
        R.push((R.eax >>> 0)); // 58c606: push eax
        R.push((R.ecx >>> 0)); // 58c607: push ecx
        R.push((R.ebx >>> 0)); // 58c608: push ebx
        R.push((R.ebx >>> 0)); // 58c609: push ebx
        R.push(0x9c7474); // 58c60a: push 0x9c7474
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 58c60f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 58c614: add esp, 0x14
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 58c617: lea edx, [esp + 0x120]
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 58c61e: lea eax, [esp + 0x20]
        R.push(0x339); // 58c622: push 0x339
        R.push((R.edx >>> 0)); // 58c627: push edx
        R.push((R.eax >>> 0)); // 58c628: push eax
        pc = 0x58c629; continue;
      case 0x58c629:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 58c629: call 0x90d130
        R.push((R.eax >>> 0)); // 58c62e: push eax
        R.push(0x9870e8); // 58c62f: push 0x9870e8
        R.push(0xae24d0); // 58c634: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 58c639: call 0x944c9f
        R.push((R.ebx >>> 0)); // 58c63e: push ebx
        R.push(0xae24d0); // 58c63f: push 0xae24d0
        R.push(0x9870e0); // 58c644: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 58c649: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 58c64e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 58c651: mov dword ptr [0xb67a34], ebx
        pc = 0x58c657; continue;
      case 0x58c657:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 58c657: xor al, al
        pc = 0x58c694; continue; // 58c659: jmp 0x58c694
      case 0x58c65b:
        R.ecx = ((R.esi >>> 0)) | 0; // 58c65b: mov ecx, esi
        R.call(0x58c100, { n: 0, thisEcx: true, calleeClean: false }); // 58c65d: call 0x58c100
        R.ecx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 58c662: mov ecx, dword ptr [esi + 0xee]
        R.push((R.ecx >>> 0)); // 58c668: push ecx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 58c669: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 58c66e: add esp, 4
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.ebx >>> 0)); // 58c671: mov dword ptr [esi + 0xee], ebx
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ebx >>> 0)); // 58c677: mov dword ptr [esi + 0xf2], ebx
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 58c67d: mov dword ptr [esi + 0x45], 1
        pc = 0x58c684; continue;
      case 0x58c684:
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 58c684: mov edx, dword ptr [esp + 0x234]
        R.ecx = ((R.esi >>> 0)) | 0; // 58c68b: mov ecx, esi
        R.push((R.edx >>> 0)); // 58c68d: push edx
        R.push((R.edi >>> 0)); // 58c68e: push edi
        R.call(0x6847c0, { n: 2, thisEcx: true, calleeClean: true }); // 58c68f: call 0x6847c0
        pc = 0x58c694; continue;
      case 0x58c694:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 58c694: mov ecx, dword ptr [esp + 0x220]
        R.edi = (R.pop()) | 0; // 58c69b: pop edi
        R.esi = (R.pop()) | 0; // 58c69c: pop esi
        R.ebp = (R.pop()) | 0; // 58c69d: pop ebp
        R.ebx = (R.pop()) | 0; // 58c69e: pop ebx
        /* fs */ // 58c69f: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 58c6a6: add esp, 0x21c
        return R.ret(2); // 58c6ac: ret 8
      default: throw new Error(`f_58c4b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
