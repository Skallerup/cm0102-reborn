// 0x92d540 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92d540(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92d540;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92d540:
        R.eax = (0) | 0; // 92d540: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 92d546: push -1
        R.push(0x965fee); // 92d548: push 0x965fee
        R.push((R.eax >>> 0)); // 92d54d: push eax
        /* fs */ // 92d54e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 92d555: sub esp, 0x40c
        R.push((R.ebp >>> 0)); // 92d55b: push ebp
        R.push((R.esi >>> 0)); // 92d55c: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92d55d: mov esi, ecx
        R.push((R.edi >>> 0)); // 92d55f: push edi
        R.eax = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 92d560: movsx eax, word ptr [esi + 0x3e]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 92d564: shl eax, 2
        R.push((R.eax >>> 0)); // 92d567: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 92d568: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 92d56d: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92d56f: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 92d572: test ebp, ebp
        if (!R.zf) { pc = 0x92d5a9; continue; } // 92d574: jne 0x92d5a9
        pc = 0x92d576; continue;
      case 0x92d576:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 92d576: lea ecx, [esp + 0x18]
        R.edx = (((R.esp + 0x218) | 0)) | 0; // 92d57a: lea edx, [esp + 0x218]
        R.push((R.ecx >>> 0)); // 92d581: push ecx
        R.push((R.edx >>> 0)); // 92d582: push edx
        R.push((R.eax >>> 0)); // 92d583: push eax
        R.push((R.eax >>> 0)); // 92d584: push eax
        R.push(0xad5888); // 92d585: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92d58a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92d58f: add esp, 0x14
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 92d592: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 92d596: lea ecx, [esp + 0x218]
        R.push(0x366); // 92d59d: push 0x366
        R.push((R.eax >>> 0)); // 92d5a2: push eax
        R.push((R.ecx >>> 0)); // 92d5a3: push ecx
        pc = 0x92d701; continue; // 92d5a4: jmp 0x92d701
      case 0x92d5a9:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 92d5a9: mov edi, dword ptr [esp + 0x428]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92d5b0: xor eax, eax
        R.push((R.ebx >>> 0)); // 92d5b2: push ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92d5b3: mov dword ptr [esp + 0x10], eax
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 92d5b7: xor ecx, ecx
        pc = 0x92d5b9; continue;
      case 0x92d5b9:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x4, 16); // 92d5b9: cmp cx, 4
        if (!R.cL) { pc = 0x92d605; continue; } // 92d5bd: jge 0x92d605
        pc = 0x92d5bf; continue;
      case 0x92d5bf:
        R.edx = (R.m.u32(((R.esp + 0x430) | 0) >>> 0)) | 0; // 92d5bf: mov edx, dword ptr [esp + 0x430]
        R.ebx = (((R.edi + 0x2) | 0)) | 0; // 92d5c6: lea ebx, [edi + 2]
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92d5c9: movsx eax, ax
        R.edx = (((R.edx + R.eax * 4) | 0)) | 0; // 92d5cc: lea edx, [edx + eax*4]
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 92d5cf: add eax, edx
        R.edx = (((R.m.u8(((R.eax + 0x4) | 0) >>> 0)) << 24 >> 24)) | 0; // 92d5d1: movsx edx, byte ptr [eax + 4]
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 92d5d5: cmp edx, ebx
        if (!R.zf) { pc = 0x92d5f6; continue; } // 92d5d7: jne 0x92d5f6
        pc = 0x92d5d9; continue;
      case 0x92d5d9:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92d5d9: mov eax, dword ptr [eax]
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 92d5db: mov ebx, dword ptr [0xae23b4]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 92d5e1: add ebx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 92d5e3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 92d5e6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 92d5e9: add edx, eax
        R.eax = (((R.ebx + R.edx * 4) | 0)) | 0; // 92d5eb: lea eax, [ebx + edx*4]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 92d5ee: movsx edx, cx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 92d5f1: inc ecx
        R.m.w32(((R.ebp + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 92d5f2: mov dword ptr [ebp + edx*4], eax
        pc = 0x92d5f6; continue;
      case 0x92d5f6:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92d5f6: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 92d5fa: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x20, 16); // 92d5fb: cmp ax, 0x20
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92d5ff: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x92d5b9; continue; } // 92d603: jl 0x92d5b9
        pc = 0x92d605; continue;
      case 0x92d605:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 92d605: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 92d607: lea ecx, [esp + 0x14]
        R.push(0x0); // 92d60b: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 92d60d: lea edx, [esp + 0x1c]
        R.push((R.ecx >>> 0)); // 92d611: push ecx
        R.push((R.edx >>> 0)); // 92d612: push edx
        R.push((R.edi >>> 0)); // 92d613: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 92d614: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x3c) | 0) >>> 0)); // 92d616: call dword ptr [eax + 0x3c]
        R.push(0xee); // 92d619: push 0xee
        R.ebx = ((R.eax >>> 0)) | 0; // 92d61e: mov ebx, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 92d620: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92d625: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 92d628: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92d62c: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 92d62e: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x92d69b; continue; } // 92d639: je 0x92d69b
        pc = 0x92d63b; continue;
      case 0x92d63b:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d63b: mov cx, word ptr [esi + 0xd9]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92d642: mov dl, byte ptr [esi + 0x51]
        R.push(0x2); // 92d645: push 2
        R.push(0x0); // 92d647: push 0
        R.push(0xffffffff); // 92d649: push -1
        R.push((R.ecx >>> 0)); // 92d64b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 92d64c: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 92d650: push 0
        R.push(0x4); // 92d652: push 4
        R.push((R.edx >>> 0)); // 92d654: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d655: mov dx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 92d659: push ecx
        R.push((R.edi >>> 0)); // 92d65a: push edi
        R.push((R.edx >>> 0)); // 92d65b: push edx
        R.ecx = (((R.esi + 0xbe) | 0)) | 0; // 92d65c: lea ecx, [esi + 0xbe]
        R.edx = (((R.esi + 0xc5) | 0)) | 0; // 92d662: lea edx, [esi + 0xc5]
        R.push((R.ecx >>> 0)); // 92d668: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92d669: mov cl, byte ptr [esi + 0xc4]
        R.push((R.edx >>> 0)); // 92d66f: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92d670: mov dl, byte ptr [esi + 0xc3]
        R.push((R.ecx >>> 0)); // 92d676: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92d677: mov cl, byte ptr [esi + 0xc2]
        R.push((R.edx >>> 0)); // 92d67d: push edx
        R.edx = (R.m.u32(((R.esp + 0x50) | 0) >>> 0)) | 0; // 92d67e: mov edx, dword ptr [esp + 0x50]
        R.push((R.ecx >>> 0)); // 92d682: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 92d683: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 92d686: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 92d687: mov dx, word ptr [esi + 0x3e]
        R.push((R.ebx >>> 0)); // 92d68b: push ebx
        R.push((R.ecx >>> 0)); // 92d68c: push ecx
        R.push(0x1); // 92d68d: push 1
        R.push((R.ebp >>> 0)); // 92d68f: push ebp
        R.push((R.edx >>> 0)); // 92d690: push edx
        R.push((R.esi >>> 0)); // 92d691: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 92d692: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 92d694: call 0x68b100
        pc = 0x92d69d; continue; // 92d699: jmp 0x92d69d
      case 0x92d69b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92d69b: xor eax, eax
        pc = 0x92d69d; continue;
      case 0x92d69d:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 92d69d: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 92d6a0: push ebp
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 92d6a1: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 92d6ac: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 92d6af: call 0x9452ca
        R.push((R.ebx >>> 0)); // 92d6b4: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 92d6b5: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 92d6ba: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 92d6bd: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 92d6c0: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 92d6c3: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92d6c6: test ecx, ecx
        R.ebx = (R.pop()) | 0; // 92d6c8: pop ebx
        if (!R.zf) { pc = 0x92d738; continue; } // 92d6c9: jne 0x92d738
        pc = 0x92d6cb; continue;
      case 0x92d6cb:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 92d6cb: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 92d6d2: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 92d6d9: push eax
        R.push((R.ecx >>> 0)); // 92d6da: push ecx
        R.push(0x0); // 92d6db: push 0
        R.push(0x0); // 92d6dd: push 0
        R.push(0xad5888); // 92d6df: push 0xad5888
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 92d6e4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 92d6e9: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 92d6ec: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 92d6f3: lea eax, [esp + 0x318]
        R.push(0x380); // 92d6fa: push 0x380
        R.push((R.edx >>> 0)); // 92d6ff: push edx
        R.push((R.eax >>> 0)); // 92d700: push eax
        pc = 0x92d701; continue;
      case 0x92d701:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 92d701: call 0x90d130
        R.push((R.eax >>> 0)); // 92d706: push eax
        R.push(0x9870e8); // 92d707: push 0x9870e8
        R.push(0xae24d0); // 92d70c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 92d711: call 0x944c9f
        R.push(0x0); // 92d716: push 0
        R.push(0xae24d0); // 92d718: push 0xae24d0
        R.push(0x9870e0); // 92d71d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 92d722: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 92d727: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 92d72a: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92d734: xor eax, eax
        pc = 0x92d747; continue; // 92d736: jmp 0x92d747
      case 0x92d738:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 92d738: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 92d73b: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 92d73d: call 0x684230
        R.eax = (0x1) | 0; // 92d742: mov eax, 1
        pc = 0x92d747; continue;
      case 0x92d747:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 92d747: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 92d74e: pop edi
        R.esi = (R.pop()) | 0; // 92d74f: pop esi
        R.ebp = (R.pop()) | 0; // 92d750: pop ebp
        /* fs */ // 92d751: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 92d758: add esp, 0x418
        return R.ret(2); // 92d75e: ret 8
      default: throw new Error(`f_92d540: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
