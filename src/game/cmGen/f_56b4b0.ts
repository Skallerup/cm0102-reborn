// 0x56b4b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 56b3c0=0t, 56b730=0t, 56bab0=0t, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56b4b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56b4b0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56b4b0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56b4b0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56b4b6: push ebx
        R.push((R.esi >>> 0)); // 56b4b7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 56b4b8: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56b4ba: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 56b4bc: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 56b4c2: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b4c5: cmp eax, ebx
        if (R.zf) { pc = 0x56b4d8; continue; } // 56b4c7: je 0x56b4d8
        pc = 0x56b4c9; continue;
      case 0x56b4c9:
        R.push((R.eax >>> 0)); // 56b4c9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56b4ca: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b4cf: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 56b4d2: mov dword ptr [esi + 0xa7], ebx
        pc = 0x56b4d8; continue;
      case 0x56b4d8:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 56b4d8: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b4de: cmp eax, ebx
        if (R.zf) { pc = 0x56b4f1; continue; } // 56b4e0: je 0x56b4f1
        pc = 0x56b4e2; continue;
      case 0x56b4e2:
        R.push((R.eax >>> 0)); // 56b4e2: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56b4e3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b4e8: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 56b4eb: mov dword ptr [esi + 0xa3], ebx
        pc = 0x56b4f1; continue;
      case 0x56b4f1:
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 56b4f1: mov eax, dword ptr [esi + 0xb2]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b4f7: cmp eax, ebx
        if (R.zf) { pc = 0x56b50a; continue; } // 56b4f9: je 0x56b50a
        pc = 0x56b4fb; continue;
      case 0x56b4fb:
        R.push((R.eax >>> 0)); // 56b4fb: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56b4fc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b501: add esp, 4
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 56b504: mov dword ptr [esi + 0xb2], ebx
        pc = 0x56b50a; continue;
      case 0x56b50a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56b50a: mov eax, dword ptr [esi + 0xad]
        R.push((R.edi >>> 0)); // 56b510: push edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b511: cmp eax, ebx
        if (R.zf) { pc = 0x56b55a; continue; } // 56b513: je 0x56b55a
        pc = 0x56b515; continue;
      case 0x56b515:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56b515: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 56b517: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x56b545; continue; } // 56b51b: jle 0x56b545
        pc = 0x56b51d; continue;
      case 0x56b51d:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56b51d: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 56b523: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b526: cmp eax, ebx
        if (R.zf) { pc = 0x56b53c; continue; } // 56b528: je 0x56b53c
        pc = 0x56b52a; continue;
      case 0x56b52a:
        R.push((R.eax >>> 0)); // 56b52a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56b52b: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56b530: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b536: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 56b539: mov dword ptr [ecx + edi*4], ebx
        pc = 0x56b53c; continue;
      case 0x56b53c:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b53c: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56b540: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 56b541: cmp edi, edx
        if (R.cL) { pc = 0x56b51d; continue; } // 56b543: jl 0x56b51d
        pc = 0x56b545; continue;
      case 0x56b545:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 56b545: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 56b54b: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56b54c: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b551: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 56b554: mov dword ptr [esi + 0xad], ebx
        pc = 0x56b55a; continue;
      case 0x56b55a:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 56b55a: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 56b55d: xor edi, edi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b55f: cmp eax, ebx
        if (R.cL) { pc = 0x56b57b; continue; } // 56b561: jl 0x56b57b
        pc = 0x56b563; continue;
      case 0x56b563:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 56b563: mov ecx, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 56b566: mov ecx, dword ptr [ecx + edi*4]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56b569: cmp ecx, ebx
        if (R.zf) { pc = 0x56b573; continue; } // 56b56b: je 0x56b573
        pc = 0x56b56d; continue;
      case 0x56b56d:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 56b56d: mov edx, dword ptr [ecx]
        R.push(0x1); // 56b56f: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 56b571: call dword ptr [edx]
        pc = 0x56b573; continue;
      case 0x56b573:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 56b573: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 56b576: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 56b577: cmp edi, eax
        if (R.cLE) { pc = 0x56b563; continue; } // 56b579: jle 0x56b563
        pc = 0x56b57b; continue;
      case 0x56b57b:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 56b57b: mov ecx, dword ptr [esi + 8]
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, 0xffffffff); // 56b57e: mov dword ptr [esi + 0x30], 0xffffffff
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56b585: cmp ecx, ebx
        R.edi = (R.pop()) | 0; // 56b587: pop edi
        if (R.zf) { pc = 0x56b591; continue; } // 56b588: je 0x56b591
        pc = 0x56b58a; continue;
      case 0x56b58a:
        R.push(0x1); // 56b58a: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 56b58c: call 0x4a1c50
        pc = 0x56b591; continue;
      case 0x56b591:
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 56b591: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 56b595: mov ecx, esi
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b597: mov byte ptr [esi + 0xab], bl
        R.call(0x56b730, { n: 0, thisEcx: true, calleeClean: false }); // 56b59d: call 0x56b730
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56b5a2: test eax, eax
        if (!R.zf) { pc = 0x56b5d8; continue; } // 56b5a4: jne 0x56b5d8
        pc = 0x56b5a6; continue;
      case 0x56b5a6:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56b5a6: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56b5aa: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 56b5b1: push eax
        R.push((R.ecx >>> 0)); // 56b5b2: push ecx
        R.push((R.ebx >>> 0)); // 56b5b3: push ebx
        R.push((R.ebx >>> 0)); // 56b5b4: push ebx
        R.push(0x9c4180); // 56b5b5: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56b5ba: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56b5bf: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56b5c2: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56b5c6: lea eax, [esp + 0x108]
        R.push(0x1ee); // 56b5cd: push 0x1ee
        R.push((R.edx >>> 0)); // 56b5d2: push edx
        pc = 0x56b691; continue; // 56b5d3: jmp 0x56b691
      case 0x56b5d8:
        R.ecx = ((R.esi >>> 0)) | 0; // 56b5d8: mov ecx, esi
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b5da: mov byte ptr [esi + 0xb1], bl
        R.call(0x56b3c0, { n: 0, thisEcx: true, calleeClean: false }); // 56b5e0: call 0x56b3c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56b5e5: test eax, eax
        if (!R.cL) { pc = 0x56b619; continue; } // 56b5e7: jge 0x56b619
        pc = 0x56b5e9; continue;
      case 0x56b5e9:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 56b5e9: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 56b5f0: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 56b5f4: push ecx
        R.push((R.edx >>> 0)); // 56b5f5: push edx
        R.push((R.ebx >>> 0)); // 56b5f6: push ebx
        R.push((R.ebx >>> 0)); // 56b5f7: push ebx
        R.push(0x9c4180); // 56b5f8: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56b5fd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56b602: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56b605: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56b60c: lea ecx, [esp + 8]
        R.push(0x1f8); // 56b610: push 0x1f8
        R.push((R.eax >>> 0)); // 56b615: push eax
        R.push((R.ecx >>> 0)); // 56b616: push ecx
        pc = 0x56b692; continue; // 56b617: jmp 0x56b692
      case 0x56b619:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56b619: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56b61b: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 56b61d: call dword ptr [edx + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56b623: test eax, eax
        if (!R.cL) { pc = 0x56b656; continue; } // 56b625: jge 0x56b656
        pc = 0x56b627; continue;
      case 0x56b627:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56b627: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56b62e: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56b632: push eax
        R.push((R.ecx >>> 0)); // 56b633: push ecx
        R.push((R.ebx >>> 0)); // 56b634: push ebx
        R.push((R.ebx >>> 0)); // 56b635: push ebx
        R.push(0x9c4180); // 56b636: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56b63b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56b640: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56b643: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56b64a: lea eax, [esp + 8]
        R.push(0x1ff); // 56b64e: push 0x1ff
        R.push((R.edx >>> 0)); // 56b653: push edx
        pc = 0x56b691; continue; // 56b654: jmp 0x56b691
      case 0x56b656:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56b656: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56b658: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 56b65a: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56b660: test eax, eax
        if (!R.cL) { pc = 0x56b6c9; continue; } // 56b662: jge 0x56b6c9
        pc = 0x56b664; continue;
      case 0x56b664:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 56b664: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 56b66b: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 56b66f: push eax
        R.push((R.ecx >>> 0)); // 56b670: push ecx
        R.push((R.ebx >>> 0)); // 56b671: push ebx
        R.push((R.ebx >>> 0)); // 56b672: push ebx
        R.push(0x9c4180); // 56b673: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56b678: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56b67d: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 56b680: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 56b687: lea eax, [esp + 8]
        R.push(0x206); // 56b68b: push 0x206
        R.push((R.edx >>> 0)); // 56b690: push edx
        pc = 0x56b691; continue;
      case 0x56b691:
        R.push((R.eax >>> 0)); // 56b691: push eax
        pc = 0x56b692; continue;
      case 0x56b692:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56b692: call 0x90d130
        R.push((R.eax >>> 0)); // 56b697: push eax
        R.push(0x9870e8); // 56b698: push 0x9870e8
        R.push(0xae24d0); // 56b69d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56b6a2: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56b6a7: push ebx
        R.push(0xae24d0); // 56b6a8: push 0xae24d0
        R.push(0x9870e0); // 56b6ad: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56b6b2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56b6b7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56b6ba: mov dword ptr [0xb67a34], ebx
        R.esi = (R.pop()) | 0; // 56b6c0: pop esi
        R.ebx = (R.pop()) | 0; // 56b6c1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56b6c2: add esp, 0x200
        return R.ret(0); // 56b6c8: ret 
      case 0x56b6c9:
        R.ecx = ((R.esi >>> 0)) | 0; // 56b6c9: mov ecx, esi
        R.call(0x56bab0, { n: 0, thisEcx: true, calleeClean: false }); // 56b6cb: call 0x56bab0
        R.eax = (R.m.u32(((R.esi + 0xb2) | 0) >>> 0)) | 0; // 56b6d0: mov eax, dword ptr [esi + 0xb2]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56b6d6: cmp eax, ebx
        if (R.zf) { pc = 0x56b6e9; continue; } // 56b6d8: je 0x56b6e9
        pc = 0x56b6da; continue;
      case 0x56b6da:
        R.push((R.eax >>> 0)); // 56b6da: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 56b6db: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56b6e0: add esp, 4
        R.m.w32(((R.esi + 0xb2) | 0) >>> 0, (R.ebx >>> 0)); // 56b6e3: mov dword ptr [esi + 0xb2], ebx
        pc = 0x56b6e9; continue;
      case 0x56b6e9:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 56b6e9: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 56b6eb: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 56b6ed: call dword ptr [edx + 0x5c]
        R.esi = (R.pop()) | 0; // 56b6f0: pop esi
        R.ebx = (R.pop()) | 0; // 56b6f1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56b6f2: add esp, 0x200
        return R.ret(0); // 56b6f8: ret 
      default: throw new Error(`f_56b4b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
