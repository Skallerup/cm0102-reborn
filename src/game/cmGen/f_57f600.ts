// 0x57f600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57f600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57f600;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57f600:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 57f600: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 57f606: push ebx
        R.push((R.ebp >>> 0)); // 57f607: push ebp
        R.push((R.esi >>> 0)); // 57f608: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57f609: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57f60b: xor ebx, ebx
        R.push((R.edi >>> 0)); // 57f60d: push edi
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, 0x33); // 57f60e: mov dword ptr [esi + 0xf2], 0x33
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57f618: mov byte ptr [esi + 0xf6], bl
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 57f61e: mov ecx, dword ptr [0xb5e134]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 57f624: or edi, 0xffffffff
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 57f627: cmp ecx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 57f629: mov dword ptr [esp + 0x10], edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 57f62d: mov dword ptr [esp + 0x14], edi
        if (!R.zf) { pc = 0x57f691; continue; } // 57f631: jne 0x57f691
        pc = 0x57f633; continue;
      case 0x57f633:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57f633: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 57f637: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 57f63e: push eax
        R.push((R.ecx >>> 0)); // 57f63f: push ecx
        R.push((R.ebx >>> 0)); // 57f640: push ebx
        R.push((R.ebx >>> 0)); // 57f641: push ebx
        R.push(0x9c4674); // 57f642: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57f647: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57f64c: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57f64f: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57f653: lea eax, [esp + 0x118]
        R.push(0x4c3); // 57f65a: push 0x4c3
        R.push((R.edx >>> 0)); // 57f65f: push edx
        R.push((R.eax >>> 0)); // 57f660: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57f661: call 0x90d130
        R.push((R.eax >>> 0)); // 57f666: push eax
        R.push(0x9870e8); // 57f667: push 0x9870e8
        R.push(0xae24d0); // 57f66c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57f671: call 0x944c9f
        R.push((R.ebx >>> 0)); // 57f676: push ebx
        R.push(0xae24d0); // 57f677: push 0xae24d0
        R.push(0x9870e0); // 57f67c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57f681: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57f686: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 57f689: mov dword ptr [0xb67a34], ebx
        pc = 0x57f6f0; continue; // 57f68f: jmp 0x57f6f0
      case 0x57f691:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 57f691: lea edx, [esp + 0x14]
        R.push(0x1); // 57f695: push 1
        R.push((R.edx >>> 0)); // 57f697: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57f698: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57f69c: lea eax, [esp + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 57f6a0: add dx, 2
        R.push((R.eax >>> 0)); // 57f6a4: push eax
        R.eax = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 57f6a5: mov eax, dword ptr [0x9cf7a4]
        R.push((R.edx >>> 0)); // 57f6aa: push edx
        R.push((R.eax >>> 0)); // 57f6ab: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 57f6ac: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 57f6b1: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57f6b3: test al, al
        if (R.cLE) { pc = 0x57f6f0; continue; } // 57f6b5: jle 0x57f6f0
        pc = 0x57f6b7; continue;
      case 0x57f6b7:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57f6b7: movsx ecx, dl
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x10) | 0) >>> 0)) | 0; // 57f6ba: mov ecx, dword ptr [esp + ecx*4 + 0x10]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 57f6be: cmp ecx, edi
        if (R.zf) { pc = 0x57f6f0; continue; } // 57f6c0: je 0x57f6f0
        pc = 0x57f6c2; continue;
      case 0x57f6c2:
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 57f6c2: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 57f6c5: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 57f6c8: add ebp, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57f6ca: mov ecx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.ecx + R.ebp * 2 + 0x71) | 0) >>> 0)) | 0; // 57f6d0: mov ecx, dword ptr [ecx + ebp*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 57f6d4: test ecx, ecx
        if (R.zf) { pc = 0x57f6ea; continue; } // 57f6d6: je 0x57f6ea
        pc = 0x57f6d8; continue;
      case 0x57f6d8:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57f6d8: mov ecx, dword ptr [ecx]
        R.ebp = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 57f6da: mov ebp, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 57f6e0: cmp ecx, ebp
        if (!R.zf) { pc = 0x57f6ea; continue; } // 57f6e2: jne 0x57f6ea
        pc = 0x57f6e4; continue;
      case 0x57f6e4:
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xf6) | 0) >>> 0), 1, 8)); // 57f6e4: inc byte ptr [esi + 0xf6]
        pc = 0x57f6ea; continue;
      case 0x57f6ea:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 57f6ea: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 57f6ec: cmp dl, al
        if (R.cL) { pc = 0x57f6b7; continue; } // 57f6ee: jl 0x57f6b7
        pc = 0x57f6f0; continue;
      case 0x57f6f0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xf6) | 0) >>> 0)) & 0xff) << 0)) | 0; // 57f6f0: mov al, byte ptr [esi + 0xf6]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 57f6f6: test al, al
        if (R.cL) { pc = 0x57f6fe; continue; } // 57f6f8: jl 0x57f6fe
        pc = 0x57f6fa; continue;
      case 0x57f6fa:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 57f6fa: cmp al, 2
        if (R.cLE) { pc = 0x57f768; continue; } // 57f6fc: jle 0x57f768
        pc = 0x57f6fe; continue;
      case 0x57f6fe:
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 57f6fe: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57f705: lea eax, [esp + 0x18]
        R.push((R.edx >>> 0)); // 57f709: push edx
        R.push((R.eax >>> 0)); // 57f70a: push eax
        R.push(0x0); // 57f70b: push 0
        R.push(0x0); // 57f70d: push 0
        R.push(0x9c4674); // 57f70f: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57f714: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57f719: add esp, 0x14
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 57f71c: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57f723: lea edx, [esp + 0x18]
        R.push(0x4dd); // 57f727: push 0x4dd
        R.push((R.ecx >>> 0)); // 57f72c: push ecx
        R.push((R.edx >>> 0)); // 57f72d: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57f72e: call 0x90d130
        R.push((R.eax >>> 0)); // 57f733: push eax
        R.push(0x9870e8); // 57f734: push 0x9870e8
        R.push(0xae24d0); // 57f739: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57f73e: call 0x944c9f
        R.push(0x0); // 57f743: push 0
        R.push(0xae24d0); // 57f745: push 0xae24d0
        R.push(0x9870e0); // 57f74a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57f74f: call 0x5e8290
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57f754: mov dword ptr [0xb67a34], 0
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57f75e: add esp, 0x24
        R.m.w8(((R.esi + 0xf6) | 0) >>> 0, 0x1); // 57f761: mov byte ptr [esi + 0xf6], 1
        pc = 0x57f768; continue;
      case 0x57f768:
        R.eax = (((R.m.u8(((R.esi + 0xf6) | 0) >>> 0)) << 24 >> 24)) | 0; // 57f768: movsx eax, byte ptr [esi + 0xf6]
        R.ecx = (0x33) | 0; // 57f76f: mov ecx, 0x33
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 57f774: xor ebp, ebp
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57f776: sub ecx, eax
        R.eax = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57f778: mov eax, dword ptr [esi + 0xee]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 57f77e: cmp eax, ebp
        R.m.w32(((R.esi + 0xf2) | 0) >>> 0, (R.ecx >>> 0)); // 57f780: mov dword ptr [esi + 0xf2], ecx
        if (R.zf) { pc = 0x57f791; continue; } // 57f786: je 0x57f791
        pc = 0x57f788; continue;
      case 0x57f788:
        R.push((R.eax >>> 0)); // 57f788: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57f789: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57f78e: add esp, 4
        pc = 0x57f791; continue;
      case 0x57f791:
        R.edx = (R.m.u32(((R.esi + 0xf2) | 0) >>> 0)) | 0; // 57f791: mov edx, dword ptr [esi + 0xf2]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 57f797: shl edx, 2
        R.push((R.edx >>> 0)); // 57f79a: push edx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57f79b: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57f7a0: add esp, 4
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 57f7a3: cmp eax, ebp
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.eax >>> 0)); // 57f7a5: mov dword ptr [esi + 0xee], eax
        if (!R.zf) { pc = 0x57f816; continue; } // 57f7ab: jne 0x57f816
        pc = 0x57f7ad; continue;
      case 0x57f7ad:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57f7ad: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57f7b4: lea ecx, [esp + 0x18]
        R.push((R.eax >>> 0)); // 57f7b8: push eax
        R.push((R.ecx >>> 0)); // 57f7b9: push ecx
        R.push((R.ebp >>> 0)); // 57f7ba: push ebp
        R.push((R.ebp >>> 0)); // 57f7bb: push ebp
        R.push(0x9c4674); // 57f7bc: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57f7c1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57f7c6: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 57f7c9: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 57f7d0: lea eax, [esp + 0x18]
        R.push(0x4ec); // 57f7d4: push 0x4ec
        R.push((R.edx >>> 0)); // 57f7d9: push edx
        R.push((R.eax >>> 0)); // 57f7da: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57f7db: call 0x90d130
        R.push((R.eax >>> 0)); // 57f7e0: push eax
        R.push(0x9870e8); // 57f7e1: push 0x9870e8
        R.push(0xae24d0); // 57f7e6: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57f7eb: call 0x944c9f
        R.push((R.ebp >>> 0)); // 57f7f0: push ebp
        R.push(0xae24d0); // 57f7f1: push 0xae24d0
        R.push(0x9870e0); // 57f7f6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57f7fb: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57f800: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 57f803: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57f809: xor eax, eax
        R.edi = (R.pop()) | 0; // 57f80b: pop edi
        R.esi = (R.pop()) | 0; // 57f80c: pop esi
        R.ebp = (R.pop()) | 0; // 57f80d: pop ebp
        R.ebx = (R.pop()) | 0; // 57f80e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 57f80f: add esp, 0x208
        return R.ret(0); // 57f815: ret 
      case 0x57f816:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 57f816: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57f81b: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57f821: test eax, eax
        if (R.cLE) { pc = 0x57f877; continue; } // 57f823: jle 0x57f877
        pc = 0x57f825; continue;
      case 0x57f825:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 57f825: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57f828: test eax, eax
        if (R.zf) { pc = 0x57f863; continue; } // 57f82a: je 0x57f863
        pc = 0x57f82c; continue;
      case 0x57f82c:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57f82c: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa10) | 0) >>> 0)) | 0; // 57f82e: mov eax, dword ptr [0x9cfa10]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 57f833: cmp ecx, eax
        if (!R.zf) { pc = 0x57f863; continue; } // 57f835: jne 0x57f863
        pc = 0x57f837; continue;
      case 0x57f837:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xf2) | 0) >>> 0), 32); // 57f837: cmp ebx, dword ptr [esi + 0xf2]
        if (!R.cL) { pc = 0x57f863; continue; } // 57f83d: jge 0x57f863
        pc = 0x57f83f; continue;
      case 0x57f83f:
        R.push((R.edi >>> 0)); // 57f83f: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 57f840: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 57f845: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 57f847: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57f84b: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 57f84e: cmp ecx, edx
        if (R.zf) { pc = 0x57f863; continue; } // 57f850: je 0x57f863
        pc = 0x57f852; continue;
      case 0x57f852:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 57f852: cmp ecx, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x57f863; continue; } // 57f856: je 0x57f863
        pc = 0x57f858; continue;
      case 0x57f858:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57f858: mov edx, dword ptr [esi + 0xee]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 57f85e: inc ebx
        R.m.w32(((R.edx + R.ebx * 4 + -0x4) | 0) >>> 0, (R.eax >>> 0)); // 57f85f: mov dword ptr [edx + ebx*4 - 4], eax
        pc = 0x57f863; continue;
      case 0x57f863:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 57f863: mov ecx, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 57f869: inc ebp
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57f86a: movsx eax, bp
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 57f86d: add edi, 0x122
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 57f873: cmp eax, ecx
        if (R.cL) { pc = 0x57f825; continue; } // 57f875: jl 0x57f825
        pc = 0x57f877; continue;
      case 0x57f877:
        R.sub((R.ebx >>> 0), R.m.u32(((R.esi + 0xf2) | 0) >>> 0), 32); // 57f877: cmp ebx, dword ptr [esi + 0xf2]
        if (!R.cL) { pc = 0x57f8ef; continue; } // 57f87d: jge 0x57f8ef
        pc = 0x57f87f; continue;
      case 0x57f87f:
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 57f87f: lea ecx, [esp + 0x118]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 57f886: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 57f88a: push ecx
        R.push((R.edx >>> 0)); // 57f88b: push edx
        R.push(0x0); // 57f88c: push 0
        R.push(0x0); // 57f88e: push 0
        R.push(0x9c4674); // 57f890: push 0x9c4674
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57f895: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57f89a: add esp, 0x14
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 57f89d: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 57f8a4: lea ecx, [esp + 0x18]
        R.push(0x506); // 57f8a8: push 0x506
        R.push((R.eax >>> 0)); // 57f8ad: push eax
        R.push((R.ecx >>> 0)); // 57f8ae: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57f8af: call 0x90d130
        R.push((R.eax >>> 0)); // 57f8b4: push eax
        R.push(0x9870e8); // 57f8b5: push 0x9870e8
        R.push(0xae24d0); // 57f8ba: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57f8bf: call 0x944c9f
        R.push(0x0); // 57f8c4: push 0
        R.push(0xae24d0); // 57f8c6: push 0xae24d0
        R.push(0x9870e0); // 57f8cb: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57f8d0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57f8d5: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 57f8d8: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 57f8e2: xor eax, eax
        R.edi = (R.pop()) | 0; // 57f8e4: pop edi
        R.esi = (R.pop()) | 0; // 57f8e5: pop esi
        R.ebp = (R.pop()) | 0; // 57f8e6: pop ebp
        R.ebx = (R.pop()) | 0; // 57f8e7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 57f8e8: add esp, 0x208
        return R.ret(0); // 57f8ee: ret 
      case 0x57f8ef:
        R.edx = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 57f8ef: mov edx, dword ptr [esi + 0xee]
        R.push(0x4b07d0); // 57f8f5: push 0x4b07d0
        R.push(0x4); // 57f8fa: push 4
        R.push((R.ebx >>> 0)); // 57f8fc: push ebx
        R.push((R.edx >>> 0)); // 57f8fd: push edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 57f8fe: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 57f903: add esp, 0x10
        R.eax = (0x1) | 0; // 57f906: mov eax, 1
        R.edi = (R.pop()) | 0; // 57f90b: pop edi
        R.esi = (R.pop()) | 0; // 57f90c: pop esi
        R.ebp = (R.pop()) | 0; // 57f90d: pop ebp
        R.ebx = (R.pop()) | 0; // 57f90e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 57f90f: add esp, 0x208
        return R.ret(0); // 57f915: ret 
      default: throw new Error(`f_57f600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
