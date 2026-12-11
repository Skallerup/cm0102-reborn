// 0x7f9890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d1b0=0t, 7f9a60=2c, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7f9890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7f9890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7f9890:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 7f9890: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 7f9896: push ebx
        R.push((R.ebp >>> 0)); // 7f9897: push ebp
        R.push((R.esi >>> 0)); // 7f9898: push esi
        R.esi = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 7f9899: mov esi, dword ptr [esp + 0x220]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7f98a0: mov dword ptr [esp + 0x18], ecx
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 7f98a4: mov ax, word ptr [esi]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 7f98a7: test ax, ax
        if (R.zf) { pc = 0x7f9a50; continue; } // 7f98aa: je 0x7f9a50
        pc = 0x7f98b0; continue;
      case 0x7f98b0:
        R.ebx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 7f98b0: movsx ebx, ax
        R.eax = ((R.ebx >>> 0)) | 0; // 7f98b3: mov eax, ebx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7f98b5: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 7f98b8: add eax, ebx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7f98ba: lea eax, [eax + eax*2]
        R.ecx = (((R.ebx + R.eax * 2) | 0)) | 0; // 7f98bd: lea ecx, [ebx + eax*2]
        R.push((R.ecx >>> 0)); // 7f98c0: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 7f98c1: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 7f98c6: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f98c8: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7f98cb: test ebp, ebp
        if (!R.zf) { pc = 0x7f993b; continue; } // 7f98cd: jne 0x7f993b
        pc = 0x7f98cf; continue;
      case 0x7f98cf:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7f98cf: test ebx, ebx
        if (R.zf) { pc = 0x7f993b; continue; } // 7f98d1: je 0x7f993b
        pc = 0x7f98d3; continue;
      case 0x7f98d3:
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 7f98d3: lea edx, [esp + 0x1c]
        R.eax = (((R.esp + 0x11c) | 0)) | 0; // 7f98d7: lea eax, [esp + 0x11c]
        R.push((R.edx >>> 0)); // 7f98de: push edx
        R.push((R.eax >>> 0)); // 7f98df: push eax
        R.push((R.ebp >>> 0)); // 7f98e0: push ebp
        R.push((R.ebp >>> 0)); // 7f98e1: push ebp
        R.push(0xa7b094); // 7f98e2: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7f98e7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7f98ec: add esp, 0x14
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7f98ef: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 7f98f3: lea edx, [esp + 0x11c]
        R.push(0x7dd); // 7f98fa: push 0x7dd
        R.push((R.ecx >>> 0)); // 7f98ff: push ecx
        R.push((R.edx >>> 0)); // 7f9900: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7f9901: call 0x90d130
        R.push((R.eax >>> 0)); // 7f9906: push eax
        R.push(0x9870e8); // 7f9907: push 0x9870e8
        R.push(0xae24d0); // 7f990c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7f9911: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7f9916: push ebp
        R.push(0xae24d0); // 7f9917: push 0xae24d0
        R.push(0x9870e0); // 7f991c: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7f9921: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7f9926: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7f9929: mov dword ptr [0xb67a34], ebp
        R.esi = (R.pop()) | 0; // 7f992f: pop esi
        R.ebp = (R.pop()) | 0; // 7f9930: pop ebp
        R.ebx = (R.pop()) | 0; // 7f9931: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7f9932: add esp, 0x210
        return R.ret(1); // 7f9938: ret 4
      case 0x7f993b:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 7f993b: mov eax, dword ptr [esi + 2]
        R.push((R.edi >>> 0)); // 7f993e: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 7f993f: mov ecx, esi
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 7f9941: mov dword ptr [esi + 0xa], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7f9944: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f9949: test eax, eax
        if (R.zf) { pc = 0x7f997a; continue; } // 7f994b: je 0x7f997a
        pc = 0x7f994d; continue;
      case 0x7f994d:
        R.ecx = ((R.ebp >>> 0)) | 0; // 7f994d: mov ecx, ebp
        pc = 0x7f9955; continue; // 7f994f: jmp 0x7f9955
      case 0x7f9951:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f9951: mov ecx, dword ptr [esp + 0x10]
        pc = 0x7f9955; continue;
      case 0x7f9955:
        R.edi = ((R.ecx >>> 0)) | 0; // 7f9955: mov edi, ecx
        R.ecx = (R.add((R.ecx >>> 0), 0x67, 32)) | 0; // 7f9957: add ecx, 0x67
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7f995a: mov dword ptr [esp + 0x10], ecx
        R.ecx = (0x19) | 0; // 7f995e: mov ecx, 0x19
        R.esi = ((R.eax >>> 0)) | 0; // 7f9963: mov esi, eax
        R.str('rep movsd'); // 7f9965: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 7f9967: mov ecx, dword ptr [esp + 0x224]
        R.str('movsw'); // 7f996e: movsw word ptr es:[edi], word ptr [esi]
        R.str('movsb'); // 7f9970: movsb byte ptr es:[edi], byte ptr [esi]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7f9971: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7f9976: test eax, eax
        if (!R.zf) { pc = 0x7f9951; continue; } // 7f9978: jne 0x7f9951
        pc = 0x7f997a; continue;
      case 0x7f997a:
        R.push(0x7fc2a0); // 7f997a: push 0x7fc2a0
        R.push(0x67); // 7f997f: push 0x67
        R.push((R.ebx >>> 0)); // 7f9981: push ebx
        R.push((R.ebp >>> 0)); // 7f9982: push ebp
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 7f9983: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7f9988: add esp, 0x10
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 7f998b: xor esi, esi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7f998d: test ebx, ebx
        if (R.cLE) { pc = 0x7f9a46; continue; } // 7f998f: jle 0x7f9a46
        pc = 0x7f9995; continue;
      case 0x7f9995:
        R.eax = ((R.esi >>> 0)) | 0; // 7f9995: mov eax, esi
        R.edx = (((R.esi + R.ebp) | 0)) | 0; // 7f9997: lea edx, [esi + ebp]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7f999a: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 7f999d: add eax, esi
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7f999f: mov edi, dword ptr [0xae23b4]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 7f99a5: mov byte ptr [esp + 0x14], 1
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 7f99aa: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.edx + R.ecx * 2 + 0x50) | 0) >>> 0)) | 0; // 7f99ad: mov eax, dword ptr [edx + ecx*2 + 0x50]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7f99b1: add edi, eax
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 7f99b3: lea ecx, [edx + ecx*2]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 7f99b6: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7f99b9: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f99bc: add edx, eax
        R.eax = (R.m.u32(((R.ecx + 0x2b) | 0) >>> 0)) | 0; // 7f99be: mov eax, dword ptr [ecx + 0x2b]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f99c1: lea ecx, [eax + eax*4]
        R.edi = (((R.edi + R.edx * 4) | 0)) | 0; // 7f99c4: lea edi, [edi + edx*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7f99c7: lea eax, [eax + ecx*2]
        R.ecx = ((R.esi >>> 0)) | 0; // 7f99ca: mov ecx, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7f99cc: mov dword ptr [esp + 0x10], ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7f99d0: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7f99d3: mov eax, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.edx * 2) | 0)) | 0; // 7f99d8: lea edx, [eax + edx*2]
        R.eax = (((R.esi + 0x1) | 0)) | 0; // 7f99db: lea eax, [esi + 1]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7f99de: cmp eax, ebx
        if (!R.cL) { pc = 0x7f9a1f; continue; } // 7f99e0: jge 0x7f9a1f
        pc = 0x7f99e2; continue;
      case 0x7f99e2:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7f99e2: mov ecx, dword ptr [edi]
        R.edi = (((R.eax + R.ebp) | 0)) | 0; // 7f99e4: lea edi, [eax + ebp]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 7f99e7: mov dword ptr [esp + 0x18], ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 7f99eb: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7f99ed: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 7f99f0: add ecx, eax
        R.ecx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 7f99f2: lea ecx, [ecx + ecx*2]
        R.edi = (((R.edi + R.ecx * 2 + 0x2b) | 0)) | 0; // 7f99f5: lea edi, [edi + ecx*2 + 0x2b]
        pc = 0x7f99f9; continue;
      case 0x7f99f9:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7f99f9: mov ecx, dword ptr [esp + 0x18]
        R.sub(R.m.u32(((R.edi + 0x25) | 0) >>> 0), (R.ecx >>> 0), 32); // 7f99fd: cmp dword ptr [edi + 0x25], ecx
        if (!R.zf) { pc = 0x7f9a1b; continue; } // 7f9a00: jne 0x7f9a1b
        pc = 0x7f9a02; continue;
      case 0x7f9a02:
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 7f9a02: mov ecx, dword ptr [edi]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx) | 0) >>> 0), 32); // 7f9a04: cmp ecx, dword ptr [edx]
        if (!R.zf) { pc = 0x7f9a1b; continue; } // 7f9a06: jne 0x7f9a1b
        pc = 0x7f9a08; continue;
      case 0x7f9a08:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7f9a08: mov cl, byte ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x67, 32)) | 0; // 7f9a0c: add edi, 0x67
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7f9a0f: inc cl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7f9a11: inc eax
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7f9a12: inc esi
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7f9a13: cmp eax, ebx
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 7f9a15: mov byte ptr [esp + 0x14], cl
        if (R.cL) { pc = 0x7f99f9; continue; } // 7f9a19: jl 0x7f99f9
        pc = 0x7f9a1b; continue;
      case 0x7f9a1b:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7f9a1b: mov ecx, dword ptr [esp + 0x10]
        pc = 0x7f9a1f; continue;
      case 0x7f9a1f:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7f9a1f: mov edx, dword ptr [esp + 0x14]
        R.eax = ((R.ecx >>> 0)) | 0; // 7f9a23: mov eax, ecx
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 7f9a25: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 7f9a28: add eax, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 7f9a2a: add ecx, ebp
        R.push((R.edx >>> 0)); // 7f9a2c: push edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 7f9a2d: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 7f9a30: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7f9a33: mov ecx, dword ptr [esp + 0x20]
        R.push((R.edx >>> 0)); // 7f9a37: push edx
        R.call(0x7f9a60, { n: 2, thisEcx: false, calleeClean: true }); // 7f9a38: call 0x7f9a60
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 7f9a3d: inc esi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7f9a3e: cmp esi, ebx
        if (R.cL) { pc = 0x7f9995; continue; } // 7f9a40: jl 0x7f9995
        pc = 0x7f9a46; continue;
      case 0x7f9a46:
        R.push((R.ebp >>> 0)); // 7f9a46: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 7f9a47: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7f9a4c: add esp, 4
        R.edi = (R.pop()) | 0; // 7f9a4f: pop edi
        pc = 0x7f9a50; continue;
      case 0x7f9a50:
        R.esi = (R.pop()) | 0; // 7f9a50: pop esi
        R.ebp = (R.pop()) | 0; // 7f9a51: pop ebp
        R.ebx = (R.pop()) | 0; // 7f9a52: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 7f9a53: add esp, 0x210
        return R.ret(1); // 7f9a59: ret 4
      default: throw new Error(`f_7f9890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
