// 0x51f890 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 442e80=1tc, 4a19f0=0t, 4a2450=0t, 51c410=1tc, 51c800=1tc, 549ef0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_51f890(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x51f890;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x51f890:
        R.push(0xffffffff); // 51f890: push -1
        R.push(0x957798); // 51f892: push 0x957798
        R.eax = (0) | 0; // 51f897: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 51f89d: push eax
        /* fs */ // 51f89e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x18, 32)) | 0; // 51f8a5: sub esp, 0x18
        R.push((R.ebx >>> 0)); // 51f8a8: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 51f8a9: mov ebx, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 51f8ad: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 51f8ae: mov esi, ecx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 51f8b0: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 51f8b2: mov ecx, dword ptr [ebx + 4]
        R.push((R.edi >>> 0)); // 51f8b5: push edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 51f8b6: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 51f8ba: mov dword ptr [esp + 0x20], ecx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f8be: mov al, byte ptr [esi + 0x44]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51f8c1: xor edi, edi
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 51f8c3: cmp al, 0xff
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 51f8c5: mov dword ptr [esp + 0x2c], edi
        if (!R.zf) { pc = 0x51f942; continue; } // 51f8c9: jne 0x51f942
        pc = 0x51f8cb; continue;
      case 0x51f8cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f8cb: mov al, byte ptr [esi + 0xb1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51f8d1: test al, al
        if (R.zf) { pc = 0x51f936; continue; } // 51f8d3: je 0x51f936
        pc = 0x51f8d5; continue;
      case 0x51f8d5:
        R.sub(R.m.u32(((R.esi + 0x30) | 0) >>> 0), (R.edi >>> 0), 32); // 51f8d5: cmp dword ptr [esi + 0x30], edi
        if (R.cL) { pc = 0x51f8f5; continue; } // 51f8d8: jl 0x51f8f5
        pc = 0x51f8da; continue;
      case 0x51f8da:
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 51f8da: mov edx, dword ptr [esi + 0xc]
        R.push(0x1); // 51f8dd: push 1
        R.push(0x0); // 51f8df: push 0
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 51f8e1: mov ecx, dword ptr [edx + edi*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51f8e4: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x10) | 0) >>> 0)); // 51f8e6: call dword ptr [eax + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51f8e9: test al, al
        if (R.zf) { pc = 0x51f936; continue; } // 51f8eb: je 0x51f936
        pc = 0x51f8ed; continue;
      case 0x51f8ed:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 51f8ed: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51f8f0: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 51f8f1: cmp edi, eax
        if (R.cLE) { pc = 0x51f8da; continue; } // 51f8f3: jle 0x51f8da
        pc = 0x51f8f5; continue;
      case 0x51f8f5:
        R.ecx = (R.m.u32(((R.esi + 0x2c) | 0) >>> 0)) | 0; // 51f8f5: mov ecx, dword ptr [esi + 0x2c]
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 51f8f8: mov eax, dword ptr [esi + 0x30]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 51f8fb: dec ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 51f8fc: cmp eax, ecx
        if (!R.cL) { pc = 0x51f909; continue; } // 51f8fe: jge 0x51f909
        pc = 0x51f900; continue;
      case 0x51f900:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 51f900: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 51f902: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x28) | 0) >>> 0)); // 51f904: call dword ptr [edx + 0x28]
        pc = 0x51f936; continue; // 51f907: jmp 0x51f936
      case 0x51f909:
        R.eax = (R.m.u32(((R.esi + 0x4c) | 0) >>> 0)) | 0; // 51f909: mov eax, dword ptr [esi + 0x4c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f90c: test eax, eax
        if (!R.zf) { pc = 0x51f936; continue; } // 51f90e: jne 0x51f936
        pc = 0x51f910; continue;
      case 0x51f910:
        R.ecx = (R.m.u32(((0xad9da8) | 0) >>> 0)) | 0; // 51f910: mov ecx, dword ptr [0xad9da8]
        R.push((R.esi >>> 0)); // 51f916: push esi
        R.call(0x442e80, { n: 1, thisEcx: true, calleeClean: true }); // 51f917: call 0x442e80
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 51f91c: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 51f91e: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x30) | 0) >>> 0)); // 51f920: call dword ptr [eax + 0x30]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 51f923: mov ecx, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51f926: test ecx, ecx
        if (R.zf) { pc = 0x51f92f; continue; } // 51f928: je 0x51f92f
        pc = 0x51f92a; continue;
      case 0x51f92a:
        R.call(0x4a19f0, { n: 0, thisEcx: true, calleeClean: false }); // 51f92a: call 0x4a19f0
        pc = 0x51f92f; continue;
      case 0x51f92f:
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, 0x1); // 51f92f: mov dword ptr [esi + 0x4c], 1
        pc = 0x51f936; continue;
      case 0x51f936:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 51f936: mov ecx, dword ptr [esi + 8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 51f939: test ecx, ecx
        if (R.zf) { pc = 0x51f942; continue; } // 51f93b: je 0x51f942
        pc = 0x51f93d; continue;
      case 0x51f93d:
        R.call(0x4a2450, { n: 0, thisEcx: true, calleeClean: false }); // 51f93d: call 0x4a2450
        pc = 0x51f942; continue;
      case 0x51f942:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f942: mov al, byte ptr [esi + 0x44]
        R.push((R.ebp >>> 0)); // 51f945: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 51f946: mov ebp, dword ptr [esp + 0x3c]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 51f94a: cmp al, 0xff
        if (!R.zf) { pc = 0x51f970; continue; } // 51f94c: jne 0x51f970
        pc = 0x51f94e; continue;
      case 0x51f94e:
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 51f94e: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 51f951: xor edi, edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51f953: test eax, eax
        if (R.cL) { pc = 0x51f970; continue; } // 51f955: jl 0x51f970
        pc = 0x51f957; continue;
      case 0x51f957:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 51f957: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebp >>> 0)); // 51f95a: push ebp
        R.push(0xae2c90); // 51f95b: push 0xae2c90
        R.ecx = (R.m.u32(((R.ecx + R.edi * 4) | 0) >>> 0)) | 0; // 51f960: mov ecx, dword ptr [ecx + edi*4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 51f963: mov edx, dword ptr [ecx]
        R.callInd(R.m.u32(((R.edx + 0x14) | 0) >>> 0)); // 51f965: call dword ptr [edx + 0x14]
        R.eax = (R.m.u32(((R.esi + 0x30) | 0) >>> 0)) | 0; // 51f968: mov eax, dword ptr [esi + 0x30]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 51f96b: inc edi
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 51f96c: cmp edi, eax
        if (R.cLE) { pc = 0x51f957; continue; } // 51f96e: jle 0x51f957
        pc = 0x51f970; continue;
      case 0x51f970:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 51f970: test ebp, ebp
        R.ebp = (R.pop()) | 0; // 51f972: pop ebp
        if (!R.zf) { pc = 0x51faab; continue; } // 51f973: jne 0x51faab
        pc = 0x51f979; continue;
      case 0x51f979:
        R.sub(R.m.u8(((0xae2c88) | 0) >>> 0), 0x1, 8); // 51f979: cmp byte ptr [0xae2c88], 1
        if (!R.zf) { pc = 0x51fbe0; continue; } // 51f980: jne 0x51fbe0
        pc = 0x51f986; continue;
      case 0x51f986:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f986: mov ax, word ptr [esi + 0x3c]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51f98a: test ax, ax
        if (R.cLE) { pc = 0x51f9f9; continue; } // 51f98d: jle 0x51f9f9
        pc = 0x51f98f; continue;
      case 0x51f98f:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51f98f: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51f992: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51f995: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51f998: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u16(((R.eax + R.edx * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 51f99e: cmp word ptr [eax + edx*8 - 0x61], 0x8c
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 51f9a5: lea eax, [eax + edx*8]
        if (!R.zf) { pc = 0x51f9f9; continue; } // 51f9a8: jne 0x51f9f9
        pc = 0x51f9aa; continue;
      case 0x51f9aa:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + -0x66) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51f9aa: movsx cx, byte ptr [eax - 0x66]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51f9af: add cx, word ptr [esi + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x68) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f9b3: mov dx, word ptr [eax - 0x68]
        R.push((R.ecx >>> 0)); // 51f9b7: push ecx
        R.push((R.edx >>> 0)); // 51f9b8: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 51f9b9: lea ecx, [esp + 0x1c]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51f9bd: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 51f9c2: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 51f9c4: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 51f9c7: mov dword ptr [esp + 0xc], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0xe) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51f9cb: mov dx, word ptr [esp + 0xe]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x16) | 0) >>> 0), 16); // 51f9d0: cmp dx, word ptr [esp + 0x16]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x1); // 51f9d5: mov byte ptr [esp + 0x2c], 1
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 51f9da: mov dword ptr [esp + 0x10], ecx
        if (!R.zf) { pc = 0x51f9f4; continue; } // 51f9de: jne 0x51f9f4
        pc = 0x51f9e0; continue;
      case 0x51f9e0:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x14) | 0) >>> 0), 16); // 51f9e0: cmp ax, word ptr [esp + 0x14]
        if (!R.zf) { pc = 0x51f9f4; continue; } // 51f9e5: jne 0x51f9f4
        pc = 0x51f9e7; continue;
      case 0x51f9e7:
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51f9e7: movsx eax, word ptr [esi + 0x3c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51f9eb: dec eax
        R.ecx = ((R.esi >>> 0)) | 0; // 51f9ec: mov ecx, esi
        R.push((R.eax >>> 0)); // 51f9ee: push eax
        R.call(0x51c410, { n: 1, thisEcx: true, calleeClean: true }); // 51f9ef: call 0x51c410
        pc = 0x51f9f4; continue;
      case 0x51f9f4:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 51f9f4: mov byte ptr [esp + 0x2c], 0
        pc = 0x51f9f9; continue;
      case 0x51f9f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51f9f9: mov al, byte ptr [esi + 0xb1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51f9ff: test al, al
        if (!R.zf) { pc = 0x51fbe0; continue; } // 51fa01: jne 0x51fbe0
        pc = 0x51fa07; continue;
      case 0x51fa07:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fa07: mov al, byte ptr [esi + 0xac]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fa0d: movsx cx, al
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51fa11: cmp cx, word ptr [esi + 0x3c]
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fa15: je 0x51fbe0
        pc = 0x51fa1b; continue;
      case 0x51fa1b:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51fa1b: movsx edi, al
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51fa1e: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 51fa24: lea edx, [edi + edi*2]
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 51fa27: lea eax, [edi + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + R.eax * 8 + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fa2a: movsx dx, byte ptr [ecx + eax*8 + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51fa30: add dx, word ptr [esi + 0x40]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 51fa34: lea eax, [ecx + eax*8]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 51fa37: lea ecx, [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fa3b: mov ax, word ptr [eax]
        R.push((R.edx >>> 0)); // 51fa3e: push edx
        R.push((R.eax >>> 0)); // 51fa3f: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51fa40: call 0x549ef0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fa45: mov ax, word ptr [ebx + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fa49: mov cx, word ptr [esp + 0x16]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 51fa4e: cmp cx, ax
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x2); // 51fa51: mov byte ptr [esp + 0x2c], 2
        if (!R.cBE) { pc = 0x51fbe0; continue; } // 51fa56: ja 0x51fbe0
        pc = 0x51fa5c; continue;
      case 0x51fa5c:
        if (R.cf) { pc = 0x51fa73; continue; } // 51fa5c: jb 0x51fa73
        pc = 0x51fa5e; continue;
      case 0x51fa5e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fa5e: mov cx, word ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 51fa63: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 51fa65: cmp cx, word ptr [ebx]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 51fa68: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51fa6b: test eax, eax
        if (!R.zf) { pc = 0x51fbe0; continue; } // 51fa6d: jne 0x51fbe0
        pc = 0x51fa73; continue;
      case 0x51fa73:
        R.edx = (((R.m.u8(((R.esi + 0xac) | 0) >>> 0)) << 24 >> 24)) | 0; // 51fa73: movsx edx, byte ptr [esi + 0xac]
        R.push((R.edx >>> 0)); // 51fa7a: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 51fa7b: mov ecx, esi
        R.call(0x51c410, { n: 1, thisEcx: true, calleeClean: true }); // 51fa7d: call 0x51c410
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xac) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fa82: mov al, byte ptr [esi + 0xac]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51fa88: movsx ecx, al
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 51fa8b: cmp edi, ecx
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fa8d: je 0x51fbe0
        pc = 0x51fa93; continue;
      case 0x51fa93:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fa93: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51fa97: cmp dx, word ptr [esi + 0x3c]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 51fa9b: mov byte ptr [esp + 0x2c], 0
        if (R.zf) { pc = 0x51fbe0; continue; } // 51faa0: je 0x51fbe0
        pc = 0x51faa6; continue;
      case 0x51faa6:
        pc = 0x51fa1b; continue; // 51faa6: jmp 0x51fa1b
      case 0x51faab:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 51faab: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51faae: test eax, eax
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fab0: je 0x51fbe0
        pc = 0x51fab6; continue;
      case 0x51fab6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fab6: mov ax, word ptr [esi + 0x3c]
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 51faba: test ax, ax
        if (R.cLE) { pc = 0x51fb29; continue; } // 51fabd: jle 0x51fb29
        pc = 0x51fabf; continue;
      case 0x51fabf:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 51fabf: movsx eax, ax
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 51fac2: lea ecx, [eax + eax*2]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 51fac5: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51fac8: mov eax, dword ptr [esi + 0xa3]
        R.sub(R.m.u16(((R.eax + R.edx * 8 + -0x61) | 0) >>> 0), 0x8c, 16); // 51face: cmp word ptr [eax + edx*8 - 0x61], 0x8c
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 51fad5: lea eax, [eax + edx*8]
        if (!R.zf) { pc = 0x51fb29; continue; } // 51fad8: jne 0x51fb29
        pc = 0x51fada; continue;
      case 0x51fada:
        R.ecx = ((R.ecx & 0xffff0000) | (((((R.m.u8(((R.eax + -0x66) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fada: movsx cx, byte ptr [eax - 0x66]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51fadf: add cx, word ptr [esi + 0x40]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.eax + -0x68) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fae3: mov dx, word ptr [eax - 0x68]
        R.push((R.ecx >>> 0)); // 51fae7: push ecx
        R.push((R.edx >>> 0)); // 51fae8: push edx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 51fae9: lea ecx, [esp + 0x14]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51faed: call 0x549ef0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 51faf2: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 51faf4: mov ecx, dword ptr [ebx + 4]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 51faf7: mov dword ptr [esp + 0x14], eax
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fafb: mov dx, word ptr [esp + 0x16]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esp + 0xe) | 0) >>> 0), 16); // 51fb00: cmp dx, word ptr [esp + 0xe]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x3); // 51fb05: mov byte ptr [esp + 0x2c], 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 51fb0a: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x51fb24; continue; } // 51fb0e: jne 0x51fb24
        pc = 0x51fb10; continue;
      case 0x51fb10:
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0xc) | 0) >>> 0), 16); // 51fb10: cmp ax, word ptr [esp + 0xc]
        if (!R.zf) { pc = 0x51fb24; continue; } // 51fb15: jne 0x51fb24
        pc = 0x51fb17; continue;
      case 0x51fb17:
        R.eax = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 51fb17: movsx eax, word ptr [esi + 0x3c]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 51fb1b: dec eax
        R.ecx = ((R.esi >>> 0)) | 0; // 51fb1c: mov ecx, esi
        R.push((R.eax >>> 0)); // 51fb1e: push eax
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 51fb1f: call 0x51c800
        pc = 0x51fb24; continue;
      case 0x51fb24:
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 51fb24: mov byte ptr [esp + 0x2c], 0
        pc = 0x51fb29; continue;
      case 0x51fb29:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xb1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fb29: mov al, byte ptr [esi + 0xb1]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51fb2f: test al, al
        if (!R.zf) { pc = 0x51fbe0; continue; } // 51fb31: jne 0x51fbe0
        pc = 0x51fb37; continue;
      case 0x51fb37:
        R.eax = (R.m.u32(((R.esi + 0x45) | 0) >>> 0)) | 0; // 51fb37: mov eax, dword ptr [esi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 51fb3a: test eax, eax
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fb3c: je 0x51fbe0
        pc = 0x51fb42; continue;
      case 0x51fb42:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fb42: mov al, byte ptr [esi + 0xab]
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fb48: movsx cx, al
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51fb4c: cmp cx, word ptr [esi + 0x3c]
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fb50: je 0x51fbe0
        pc = 0x51fb56; continue;
      case 0x51fb56:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51fb56: movsx edi, al
        R.ecx = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 51fb59: mov ecx, dword ptr [esi + 0xa3]
        R.edx = (((R.edi + R.edi * 2) | 0)) | 0; // 51fb5f: lea edx, [edi + edi*2]
        R.eax = (((R.edi + R.edx * 4) | 0)) | 0; // 51fb62: lea eax, [edi + edx*4]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.ecx + R.eax * 8 + 0x2) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fb65: movsx dx, byte ptr [ecx + eax*8 + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x40) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 51fb6b: add dx, word ptr [esi + 0x40]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 51fb6f: lea eax, [ecx + eax*8]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 51fb72: lea ecx, [esp + 0x14]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fb76: mov ax, word ptr [eax]
        R.push((R.edx >>> 0)); // 51fb79: push edx
        R.push((R.eax >>> 0)); // 51fb7a: push eax
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 51fb7b: call 0x549ef0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fb80: mov cx, word ptr [esp + 0x16]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x4); // 51fb85: mov byte ptr [esp + 0x2c], 4
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x2) | 0) >>> 0), 16); // 51fb8a: cmp cx, word ptr [ebx + 2]
        if (!R.zf) { pc = 0x51fb9a; continue; } // 51fb8e: jne 0x51fb9a
        pc = 0x51fb90; continue;
      case 0x51fb90:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 51fb90: mov dx, word ptr [esp + 0x14]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebx) | 0) >>> 0), 16); // 51fb95: cmp dx, word ptr [ebx]
        if (R.zf) { pc = 0x51fbb1; continue; } // 51fb98: je 0x51fbb1
        pc = 0x51fb9a; continue;
      case 0x51fb9a:
        R.eax = (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) << 24 >> 24)) | 0; // 51fb9a: movsx eax, byte ptr [esi + 0xab]
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 51fba1: mov ecx, dword ptr [esi + 0xad]
        R.edx = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 51fba7: mov edx, dword ptr [ecx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fbaa: mov al, byte ptr [edx + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 51fbad: test al, al
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fbaf: je 0x51fbe0
        pc = 0x51fbb1; continue;
      case 0x51fbb1:
        R.eax = (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) << 24 >> 24)) | 0; // 51fbb1: movsx eax, byte ptr [esi + 0xab]
        R.push((R.eax >>> 0)); // 51fbb8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 51fbb9: mov ecx, esi
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 51fbbb: call 0x51c800
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0xab) | 0) >>> 0)) & 0xff) << 0)) | 0; // 51fbc0: mov al, byte ptr [esi + 0xab]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 51fbc6: movsx ecx, al
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 51fbc9: cmp edi, ecx
        if (R.zf) { pc = 0x51fbe0; continue; } // 51fbcb: je 0x51fbe0
        pc = 0x51fbcd; continue;
      case 0x51fbcd:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 51fbcd: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3c) | 0) >>> 0), 16); // 51fbd1: cmp dx, word ptr [esi + 0x3c]
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 51fbd5: mov byte ptr [esp + 0x2c], 0
        if (!R.zf) { pc = 0x51fb56; continue; } // 51fbda: jne 0x51fb56
        pc = 0x51fbe0; continue;
      case 0x51fbe0:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 51fbe0: mov ecx, dword ptr [esp + 0x24]
        R.edi = (R.pop()) | 0; // 51fbe4: pop edi
        R.esi = (R.pop()) | 0; // 51fbe5: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 51fbe6: xor al, al
        R.ebx = (R.pop()) | 0; // 51fbe8: pop ebx
        /* fs */ // 51fbe9: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 51fbf0: add esp, 0x24
        return R.ret(2); // 51fbf3: ret 8
      default: throw new Error(`f_51f890: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
