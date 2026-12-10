// 0x942560 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 93c590=2, 9415c0=1, 9415e0=6, 944250=0, 9443a0=2, 944480=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_942560(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x942560;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x942560:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 942560: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 942563: push ebx
        R.push((R.ebp >>> 0)); // 942564: push ebp
        R.push((R.esi >>> 0)); // 942565: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 942566: mov esi, dword ptr [esp + 0x1c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 94256a: xor ebx, ebx
        R.push((R.edi >>> 0)); // 94256c: push edi
        R.push((R.ebx >>> 0)); // 94256d: push ebx
        R.push(0x73); // 94256e: push 0x73
        R.push((R.esi >>> 0)); // 942570: push esi
        R.call(0x944250, { n: 0, thisEcx: false, calleeClean: false }); // 942571: call 0x944250
        R.edi = ((R.eax >>> 0)) | 0; // 942576: mov edi, eax
        R.m.w32(((R.edi) | 0) >>> 0, (R.esi >>> 0)); // 942578: mov dword ptr [edi], esi
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 94257a: mov esi, dword ptr [esp + 0x30]
        R.push((R.esi >>> 0)); // 94257e: push esi
        R.m.w32(((R.edi + 0x3c) | 0) >>> 0, (R.ebx >>> 0)); // 94257f: mov dword ptr [edi + 0x3c], ebx
        R.m.w32(((R.edi + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 942582: mov dword ptr [edi + 0x38], ebx
        R.m.w32(((R.edi + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 942585: mov dword ptr [edi + 0x54], ebx
        R.m.w32(((R.edi + 0x50) | 0) >>> 0, (R.ebx >>> 0)); // 942588: mov dword ptr [edi + 0x50], ebx
        R.m.w32(((R.edi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 94258b: mov dword ptr [edi + 0x4c], ebx
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 94258e: call 0x9415c0
        R.ebp = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 942593: movsx ebp, ax
        R.push((R.esi >>> 0)); // 942596: push esi
        R.m.w16(((R.edi + 0x34) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 942597: mov word ptr [edi + 0x34], bp
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 94259b: call 0x9415c0
        R.push((R.esi >>> 0)); // 9425a0: push esi
        R.m.w16(((R.edi + 0x68) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9425a1: mov word ptr [edi + 0x68], ax
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 9425a5: call 0x9415c0
        R.push((R.esi >>> 0)); // 9425aa: push esi
        R.m.w16(((R.edi + 0x6a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9425ab: mov word ptr [edi + 0x6a], ax
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 9425af: call 0x9415c0
        R.push((R.esi >>> 0)); // 9425b4: push esi
        R.m.w16(((R.edi + 0x6c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9425b5: mov word ptr [edi + 0x6c], ax
        R.call(0x9415c0, { n: 8, thisEcx: false, calleeClean: false }); // 9425b9: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 9425be: add esp, 0x20
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 9425c1: cmp ebp, ebx
        R.m.w16(((R.edi + 0x6e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9425c3: mov word ptr [edi + 0x6e], ax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 9425c7: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.edi + 0x58) | 0) >>> 0, (R.ebx >>> 0)); // 9425cb: mov dword ptr [edi + 0x58], ebx
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 9425ce: mov dword ptr [edi + 0x64], ebx
        R.m.w32(((R.edi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 9425d1: mov dword ptr [edi + 0x60], ebx
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.ebx >>> 0)); // 9425d4: mov dword ptr [edi + 0xa], ebx
        R.m.w32(((R.edi + 0xe) | 0) >>> 0, (R.ebx >>> 0)); // 9425d7: mov dword ptr [edi + 0xe], ebx
        R.m.w16(((R.edi + 0x32) | 0) >>> 0, 0x2); // 9425da: mov word ptr [edi + 0x32], 2
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9425e0: mov word ptr [edi + 4], bx
        R.m.w32(((R.edi + 0x6) | 0) >>> 0, (R.ebx >>> 0)); // 9425e4: mov dword ptr [edi + 6], ebx
        if (!R.cL) { pc = 0x942768; continue; } // 9425e7: jge 0x942768
        pc = 0x9425ed; continue;
      case 0x9425ed:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9425ed: mov eax, dword ptr [edi]
        R.push(0x800); // 9425ef: push 0x800
        R.push((R.eax >>> 0)); // 9425f4: push eax
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 9425f5: xor ebp, ebp
        R.m.w32(((R.edi + 0x5c) | 0) >>> 0, 0x400); // 9425f7: mov dword ptr [edi + 0x5c], 0x400
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 9425fe: call 0x9443a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 942603: add esp, 8
        R.ebx = ((R.eax >>> 0)) | 0; // 942606: mov ebx, eax
        pc = 0x942608; continue;
      case 0x942608:
        R.ecx = (R.m.u32(((R.edi + 0x5c) | 0) >>> 0)) | 0; // 942608: mov ecx, dword ptr [edi + 0x5c]
        R.edx = (((R.ecx + -0xa) | 0)) | 0; // 94260b: lea edx, [ecx - 0xa]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 94260e: cmp ebp, edx
        if (R.cL) { pc = 0x94262f; continue; } // 942610: jl 0x94262f
        pc = 0x942612; continue;
      case 0x942612:
        R.eax = ((R.ecx >>> 0)) | 0; // 942612: mov eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 942614: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 942615: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 942617: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 942619: add eax, ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94261b: mov ecx, dword ptr [edi]
        R.m.w32(((R.edi + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 94261d: mov dword ptr [edi + 0x5c], eax
        R.eax = (R.add((R.eax >>> 0), (R.eax >>> 0), 32)) | 0; // 942620: add eax, eax
        R.push((R.eax >>> 0)); // 942622: push eax
        R.push((R.ebx >>> 0)); // 942623: push ebx
        R.push((R.ecx >>> 0)); // 942624: push ecx
        R.call(0x944480, { n: 3, thisEcx: false, calleeClean: false }); // 942625: call 0x944480
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 94262a: add esp, 0xc
        R.ebx = ((R.eax >>> 0)) | 0; // 94262d: mov ebx, eax
        pc = 0x94262f; continue;
      case 0x94262f:
        R.push((R.esi >>> 0)); // 94262f: push esi
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 942630: call 0x9415c0
        R.ecx = ((R.eax >>> 0)) | 0; // 942635: mov ecx, eax
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942637: mov word ptr [ebx + ebp*2], ax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x100, 32)) | 0; // 94263b: and ecx, 0x100
        R.push((R.esi >>> 0)); // 942641: push esi
        R.ecx = (R.shr((R.ecx >>> 0), 0x8, 32)) | 0; // 942642: shr ecx, 8
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 942645: mov dword ptr [esp + 0x28], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 942649: mov dword ptr [esp + 0x2c], ecx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 94264d: inc ebp
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 94264e: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942653: mov word ptr [ebx + ebp*2], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942657: mov al, byte ptr [esp + 0x28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94265b: add esp, 8
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 94265e: inc ebp
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 94265f: test al, 1
        R.push((R.esi >>> 0)); // 942661: push esi
        if (R.zf) { pc = 0x942679; continue; } // 942662: je 0x942679
        pc = 0x942664; continue;
      case 0x942664:
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 942664: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942669: mov word ptr [ebx + ebp*2], ax
        R.push((R.esi >>> 0)); // 94266d: push esi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 94266e: inc ebp
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 94266f: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 942674: add esp, 8
        pc = 0x942681; continue; // 942677: jmp 0x942681
      case 0x942679:
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 942679: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 94267e: add esp, 4
        pc = 0x942681; continue;
      case 0x942681:
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942681: mov word ptr [ebx + ebp*2], ax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942685: mov al, byte ptr [esp + 0x20]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 942689: inc ebp
        R.logic(((R.eax >>> 0) & 0xff) & 0x8, 8); // 94268a: test al, 8
        if (R.zf) { pc = 0x942699; continue; } // 94268c: je 0x942699
        pc = 0x94268e; continue;
      case 0x94268e:
        R.push((R.esi >>> 0)); // 94268e: push esi
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 94268f: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 942694: add esp, 4
        pc = 0x9426e1; continue; // 942697: jmp 0x9426e1
      case 0x942699:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 942699: test al, 0x40
        if (R.zf) { pc = 0x9426b3; continue; } // 94269b: je 0x9426b3
        pc = 0x94269d; continue;
      case 0x94269d:
        R.push((R.esi >>> 0)); // 94269d: push esi
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 94269e: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9426a3: mov word ptr [ebx + ebp*2], ax
        R.push((R.esi >>> 0)); // 9426a7: push esi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9426a8: inc ebp
        R.call(0x9415c0, { n: 2, thisEcx: false, calleeClean: false }); // 9426a9: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 9426ae: add esp, 8
        pc = 0x9426e1; continue; // 9426b1: jmp 0x9426e1
      case 0x9426b3:
        R.logic(((R.eax >>> 0) & 0xff) & 0x80, 8); // 9426b3: test al, 0x80
        if (R.zf) { pc = 0x9426e6; continue; } // 9426b5: je 0x9426e6
        pc = 0x9426b7; continue;
      case 0x9426b7:
        R.push((R.esi >>> 0)); // 9426b7: push esi
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 9426b8: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9426bd: mov word ptr [ebx + ebp*2], ax
        R.push((R.esi >>> 0)); // 9426c1: push esi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9426c2: inc ebp
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 9426c3: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9426c8: mov word ptr [ebx + ebp*2], ax
        R.push((R.esi >>> 0)); // 9426cc: push esi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9426cd: inc ebp
        R.call(0x9415c0, { n: 0, thisEcx: false, calleeClean: false }); // 9426ce: call 0x9415c0
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9426d3: mov word ptr [ebx + ebp*2], ax
        R.push((R.esi >>> 0)); // 9426d7: push esi
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9426d8: inc ebp
        R.call(0x9415c0, { n: 4, thisEcx: false, calleeClean: false }); // 9426d9: call 0x9415c0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 9426de: add esp, 0x10
        pc = 0x9426e1; continue;
      case 0x9426e1:
        R.m.w16(((R.ebx + R.ebp * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9426e1: mov word ptr [ebx + ebp*2], ax
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9426e5: inc ebp
        pc = 0x9426e6; continue;
      case 0x9426e6:
        R.logic(R.m.u8(((R.esp + 0x20) | 0) >>> 0) & 0x20, 8); // 9426e6: test byte ptr [esp + 0x20], 0x20
        if (!R.zf) { pc = 0x942608; continue; } // 9426eb: jne 0x942608
        pc = 0x9426f1; continue;
      case 0x9426f1:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9426f1: mov eax, dword ptr [esp + 0x24]
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, 0x0); // 9426f5: mov dword ptr [edi + 0x64], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9426fc: test eax, eax
        if (R.zf) { pc = 0x942748; continue; } // 9426fe: je 0x942748
        pc = 0x942700; continue;
      case 0x942700:
        R.push((R.esi >>> 0)); // 942700: push esi
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 942701: call 0x9415c0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942706: mov cl, byte ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 94270a: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 94270d: movsx eax, ax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 942710: test cl, cl
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 942712: mov dword ptr [edi + 0x64], eax
        if (R.zf) { pc = 0x942739; continue; } // 942715: je 0x942739
        pc = 0x942717; continue;
      case 0x942717:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 942717: test eax, eax
        if (R.cLE) { pc = 0x942748; continue; } // 942719: jle 0x942748
        pc = 0x94271b; continue;
      case 0x94271b:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 94271b: mov edx, dword ptr [edi]
        R.push(0x3); // 94271d: push 3
        R.push((R.eax >>> 0)); // 94271f: push eax
        R.push((R.edx >>> 0)); // 942720: push edx
        R.call(0x944250, { n: 0, thisEcx: false, calleeClean: false }); // 942721: call 0x944250
        R.ecx = (R.m.u32(((R.edi + 0x64) | 0) >>> 0)) | 0; // 942726: mov ecx, dword ptr [edi + 0x64]
        R.m.w32(((R.edi + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 942729: mov dword ptr [edi + 0x60], eax
        R.push((R.ecx >>> 0)); // 94272c: push ecx
        R.push((R.eax >>> 0)); // 94272d: push eax
        R.push((R.esi >>> 0)); // 94272e: push esi
        R.call(0x9415e0, { n: 6, thisEcx: false, calleeClean: false }); // 94272f: call 0x9415e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 942734: add esp, 0x18
        pc = 0x942748; continue; // 942737: jmp 0x942748
      case 0x942739:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 942739: mov ecx, dword ptr [esi + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94273c: add ecx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 94273e: mov dword ptr [esi + 4], ecx
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, 0x0); // 942741: mov dword ptr [edi + 0x64], 0
        pc = 0x942748; continue;
      case 0x942748:
        R.push(0x0); // 942748: push 0
        R.push((R.edi >>> 0)); // 94274a: push edi
        R.call(0x93c590, { n: 2, thisEcx: false, calleeClean: false }); // 94274b: call 0x93c590
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 942750: mov edx, dword ptr [edi + 0x40]
        R.esi = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 942753: mov esi, dword ptr [edi + 0x44]
        R.m.w32(((R.edi + 0x54) | 0) >>> 0, (R.ebx >>> 0)); // 942756: mov dword ptr [edi + 0x54], ebx
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 942759: mov ebx, dword ptr [esp + 0x20]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94275d: add esp, 8
        R.m.w32(((R.edi + 0x58) | 0) >>> 0, (R.ebp >>> 0)); // 942760: mov dword ptr [edi + 0x58], ebp
        pc = 0x9429cb; continue; // 942763: jmp 0x9429cb
      case 0x942768:
        if (R.cLE) { pc = 0x942a25; continue; } // 942768: jle 0x942a25
        pc = 0x94276e; continue;
      case 0x94276e:
        R.sub((R.ebp >>> 0), 0x8, 32); // 94276e: cmp ebp, 8
        if (!R.cLE) { pc = 0x942781; continue; } // 942771: jg 0x942781
        pc = 0x942773; continue;
      case 0x942773:
        R.eax = (((R.edi + 0x12) | 0)) | 0; // 942773: lea eax, [edi + 0x12]
        R.m.w32(((R.edi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 942776: mov dword ptr [edi + 0x38], eax
        R.eax = (R.add((R.eax >>> 0), 0x10, 32)) | 0; // 942779: add eax, 0x10
        R.m.w32(((R.edi + 0x3c) | 0) >>> 0, (R.eax >>> 0)); // 94277c: mov dword ptr [edi + 0x3c], eax
        pc = 0x94279d; continue; // 94277f: jmp 0x94279d
      case 0x942781:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 942781: mov eax, dword ptr [edi]
        R.edx = (((R.ebp * 4) | 0)) | 0; // 942783: lea edx, [ebp*4]
        R.push((R.edx >>> 0)); // 94278a: push edx
        R.push((R.eax >>> 0)); // 94278b: push eax
        R.call(0x9443a0, { n: 2, thisEcx: false, calleeClean: false }); // 94278c: call 0x9443a0
        R.ecx = (((R.eax + R.ebp * 2) | 0)) | 0; // 942791: lea ecx, [eax + ebp*2]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 942794: add esp, 8
        R.m.w32(((R.edi + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 942797: mov dword ptr [edi + 0x38], eax
        R.m.w32(((R.edi + 0x3c) | 0) >>> 0, (R.ecx >>> 0)); // 94279a: mov dword ptr [edi + 0x3c], ecx
        pc = 0x94279d; continue;
      case 0x94279d:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 94279d: test ebp, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 94279f: mov dword ptr [esp + 0x20], 0
        if (R.cLE) { pc = 0x9427d4; continue; } // 9427a7: jle 0x9427d4
        pc = 0x9427a9; continue;
      case 0x9427a9:
        R.edx = (R.m.u32(((R.edi + 0x38) | 0) >>> 0)) | 0; // 9427a9: mov edx, dword ptr [edi + 0x38]
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 9427ac: mov eax, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 9427b0: push esi
        R.m.w16(((R.edx + R.eax * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9427b1: mov word ptr [edx + eax*2], bx
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 9427b5: call 0x9415c0
        R.ecx = (R.m.u32(((R.edi + 0x3c) | 0) >>> 0)) | 0; // 9427ba: mov ecx, dword ptr [edi + 0x3c]
        R.ebx = ((R.eax >>> 0)) | 0; // 9427bd: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9427bf: mov eax, dword ptr [esp + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9427c3: add esp, 4
        R.m.w16(((R.ecx + R.eax * 2) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 9427c6: mov word ptr [ecx + eax*2], bx
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 9427ca: inc ebx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9427cb: inc eax
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 9427cc: cmp eax, ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 9427ce: mov dword ptr [esp + 0x20], eax
        if (R.cL) { pc = 0x9427a9; continue; } // 9427d2: jl 0x9427a9
        pc = 0x9427d4; continue;
      case 0x9427d4:
        R.push((R.esi >>> 0)); // 9427d4: push esi
        R.ebx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9427d5: movsx ebx, bx
        R.call(0x9415c0, { n: 1, thisEcx: false, calleeClean: false }); // 9427d8: call 0x9415c0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x2c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9427dd: mov cl, byte ptr [esp + 0x2c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9427e1: add esp, 4
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9427e4: movsx eax, ax
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 9427e7: test cl, cl
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, (R.eax >>> 0)); // 9427e9: mov dword ptr [edi + 0x64], eax
        if (R.zf) { pc = 0x942810; continue; } // 9427ec: je 0x942810
        pc = 0x9427ee; continue;
      case 0x9427ee:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9427ee: test eax, eax
        if (R.cLE) { pc = 0x94281f; continue; } // 9427f0: jle 0x94281f
        pc = 0x9427f2; continue;
      case 0x9427f2:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 9427f2: mov edx, dword ptr [edi]
        R.push(0x3); // 9427f4: push 3
        R.push((R.eax >>> 0)); // 9427f6: push eax
        R.push((R.edx >>> 0)); // 9427f7: push edx
        R.call(0x944250, { n: 0, thisEcx: false, calleeClean: false }); // 9427f8: call 0x944250
        R.ecx = (R.m.u32(((R.edi + 0x64) | 0) >>> 0)) | 0; // 9427fd: mov ecx, dword ptr [edi + 0x64]
        R.m.w32(((R.edi + 0x60) | 0) >>> 0, (R.eax >>> 0)); // 942800: mov dword ptr [edi + 0x60], eax
        R.push((R.ecx >>> 0)); // 942803: push ecx
        R.push((R.eax >>> 0)); // 942804: push eax
        R.push((R.esi >>> 0)); // 942805: push esi
        R.call(0x9415e0, { n: 6, thisEcx: false, calleeClean: false }); // 942806: call 0x9415e0
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 94280b: add esp, 0x18
        pc = 0x94281f; continue; // 94280e: jmp 0x94281f
      case 0x942810:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 942810: mov ecx, dword ptr [esi + 4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 942813: add ecx, eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 942815: mov dword ptr [esi + 4], ecx
        R.m.w32(((R.edi + 0x64) | 0) >>> 0, 0x0); // 942818: mov dword ptr [edi + 0x64], 0
        pc = 0x94281f; continue;
      case 0x94281f:
        R.push((R.ebx >>> 0)); // 94281f: push ebx
        R.push((R.edi >>> 0)); // 942820: push edi
        R.call(0x93c590, { n: 2, thisEcx: false, calleeClean: false }); // 942821: call 0x93c590
        R.edx = (R.m.u32(((R.edi + 0x40) | 0) >>> 0)) | 0; // 942826: mov edx, dword ptr [edi + 0x40]
        R.eax = (R.m.u32(((R.edi + 0x44) | 0) >>> 0)) | 0; // 942829: mov eax, dword ptr [edi + 0x44]
        R.ecx = (R.m.u32(((R.edi + 0x48) | 0) >>> 0)) | 0; // 94282c: mov ecx, dword ptr [edi + 0x48]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 94282f: mov dword ptr [esp + 0x18], edx
        R.edx = (((((R.ebx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 942833: movsx edx, bx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 942836: mov dword ptr [esp + 0x1c], eax
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 94283a: add esp, 8
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 94283d: xor eax, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 94283f: mov dword ptr [esp + 0x24], ecx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 942843: test ebx, ebx
        R.m.w16(((R.edi + 0x4) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 942845: mov word ptr [edi + 4], bp
        R.m.w32(((R.edi + 0x6) | 0) >>> 0, (R.edx >>> 0)); // 942849: mov dword ptr [edi + 6], edx
        if (R.cLE) { pc = 0x94289f; continue; } // 94284c: jle 0x94289f
        pc = 0x94284e; continue;
      case 0x94284e:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 94284e: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 942851: mov edx, dword ptr [esi]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942853: inc eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942854: mov cl, byte ptr [ecx + edx]
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 942857: mov edx, dword ptr [esp + 0x24]
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94285b: mov byte ptr [esp + 0x28], cl
        R.m.w8(((R.eax + R.edx + -0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 94285f: mov byte ptr [eax + edx - 1], cl
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 942863: mov edx, dword ptr [esi + 4]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 942866: inc edx
        R.logic(((R.ecx >>> 0) & 0xff) & 0x8, 8); // 942867: test cl, 8
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 94286a: mov dword ptr [esi + 4], edx
        if (R.zf) { pc = 0x94289b; continue; } // 94286d: je 0x94289b
        pc = 0x94286f; continue;
      case 0x94286f:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94286f: mov ebp, dword ptr [esi]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 942871: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942873: mov cl, byte ptr [edx + ebp]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 942876: inc edx
        R.ebp = ((R.ecx >>> 0)) | 0; // 942877: mov ebp, ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 942879: mov dword ptr [esi + 4], edx
        R.edx = ((R.ebp >>> 0)) | 0; // 94287c: mov edx, ebp
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 94287e: dec ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 94287f: test edx, edx
        if (R.cLE) { pc = 0x94289b; continue; } // 942881: jle 0x94289b
        pc = 0x942883; continue;
      case 0x942883:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 942883: mov cl, byte ptr [esp + 0x28]
        pc = 0x942887; continue;
      case 0x942887:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 942887: cmp eax, ebx
        if (!R.cL) { pc = 0x94289f; continue; } // 942889: jge 0x94289f
        pc = 0x94288b; continue;
      case 0x94288b:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 94288b: mov edx, dword ptr [esp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94288f: inc eax
        R.m.w8(((R.eax + R.edx + -0x1) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 942890: mov byte ptr [eax + edx - 1], cl
        R.edx = ((R.ebp >>> 0)) | 0; // 942894: mov edx, ebp
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 942896: dec ebp
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 942897: test edx, edx
        if (!R.cLE) { pc = 0x942887; continue; } // 942899: jg 0x942887
        pc = 0x94289b; continue;
      case 0x94289b:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 94289b: cmp eax, ebx
        if (R.cL) { pc = 0x94284e; continue; } // 94289d: jl 0x94284e
        pc = 0x94289f; continue;
      case 0x94289f:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 94289f: xor ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9428a1: xor edx, edx
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 9428a3: test ebx, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 9428a5: mov dword ptr [esp + 0x20], edx
        if (R.cLE) { pc = 0x94291f; continue; } // 9428a9: jle 0x94291f
        pc = 0x9428ab; continue;
      case 0x9428ab:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9428ab: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 9428af: mov dword ptr [esp + 0x28], eax
        pc = 0x9428b3; continue;
      case 0x9428b3:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 9428b3: mov eax, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9428b7: mov al, byte ptr [edx + eax]
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 9428ba: test al, 2
        if (R.zf) { pc = 0x9428dc; continue; } // 9428bc: je 0x9428dc
        pc = 0x9428be; continue;
      case 0x9428be:
        R.ebp = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9428be: mov ebp, dword ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 9428c0: test al, 0x10
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9428c2: mov eax, dword ptr [esi + 4]
        R.ebp = ((R.ebp & 0xffff0000) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9428c5: movzx bp, byte ptr [eax + ebp]
        if (R.zf) { pc = 0x9428d4; continue; } // 9428ca: je 0x9428d4
        pc = 0x9428cc; continue;
      case 0x9428cc:
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9428cc: add ecx, ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9428ce: inc eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9428cf: mov dword ptr [esi + 4], eax
        pc = 0x942908; continue; // 9428d2: jmp 0x942908
      case 0x9428d4:
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 9428d4: sub ecx, ebp
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 9428d6: inc eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9428d7: mov dword ptr [esi + 4], eax
        pc = 0x942908; continue; // 9428da: jmp 0x942908
      case 0x9428dc:
        R.logic(((R.eax >>> 0) & 0xff) & 0x10, 8); // 9428dc: test al, 0x10
        if (!R.zf) { pc = 0x942908; continue; } // 9428de: jne 0x942908
        pc = 0x9428e0; continue;
      case 0x9428e0:
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 9428e0: mov ebp, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 9428e3: mov eax, dword ptr [esi]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9428e5: movzx dx, byte ptr [eax + ebp]
        R.m.w16(((R.esp + 0x18) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 9428ea: mov word ptr [esp + 0x18], dx
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9428ef: inc ebp
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 9428f0: xor edx, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 9428f2: mov dword ptr [esi + 4], ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9428f5: mov dl, byte ptr [eax + ebp]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9428f8: inc ebp
        R.edx = ((R.edx & 0xffff00ff) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 8)) | 0; // 9428f9: mov dh, byte ptr [esp + 0x18]
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 9428fd: mov dword ptr [esi + 4], ebp
        R.eax = ((R.edx >>> 0)) | 0; // 942900: mov eax, edx
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 942902: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 942906: add ecx, eax
        pc = 0x942908; continue;
      case 0x942908:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 942908: mov eax, dword ptr [esp + 0x28]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 94290c: inc edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edx >>> 0)); // 94290d: mov dword ptr [esp + 0x20], edx
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 942911: mov word ptr [eax], cx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 942914: add eax, 2
        R.sub((R.edx >>> 0), (R.ebx >>> 0), 32); // 942917: cmp edx, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 942919: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x9428b3; continue; } // 94291d: jl 0x9428b3
        pc = 0x94291f; continue;
      case 0x94291f:
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 94291f: xor ebp, ebp
        R.sub((R.ebx >>> 0), (R.ebp >>> 0), 32); // 942921: cmp ebx, ebp
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ebp >>> 0)); // 942923: mov dword ptr [esp + 0x28], ebp
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 942927: mov dword ptr [esp + 0x20], ebp
        if (R.cLE) { pc = 0x9429c3; continue; } // 94292b: jle 0x9429c3
        pc = 0x942931; continue;
      case 0x942931:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 942931: mov eax, dword ptr [esp + 0x14]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 942935: mov dword ptr [esp + 0x18], eax
        pc = 0x942939; continue;
      case 0x942939:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 942939: mov ecx, dword ptr [esp + 0x24]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94293d: mov al, byte ptr [ecx + ebp]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 942940: mov dl, al
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x1, 8)) & 0xff) << 0)) | 0; // 942942: and dl, 1
        R.logic(((R.eax >>> 0) & 0xff) & 0x4, 8); // 942945: test al, 4
        R.m.w8(((R.ecx + R.ebp) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 942947: mov byte ptr [ecx + ebp], dl
        if (R.zf) { pc = 0x942976; continue; } // 94294a: je 0x942976
        pc = 0x94294c; continue;
      case 0x94294c:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94294c: mov ecx, dword ptr [esi]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 94294e: test al, 0x20
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 942950: mov eax, dword ptr [esi + 4]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u8(((R.ecx + R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942953: movzx dx, byte ptr [ecx + eax]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 942958: mov ecx, dword ptr [esp + 0x28]
        if (R.zf) { pc = 0x94296a; continue; } // 94295c: je 0x94296a
        pc = 0x94295e; continue;
      case 0x94295e:
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 94295e: add ecx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 942960: inc eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 942961: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 942965: mov dword ptr [esi + 4], eax
        pc = 0x9429a3; continue; // 942968: jmp 0x9429a3
      case 0x94296a:
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 94296a: sub ecx, edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 94296c: inc eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 94296d: mov dword ptr [esp + 0x28], ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 942971: mov dword ptr [esi + 4], eax
        pc = 0x9429a3; continue; // 942974: jmp 0x9429a3
      case 0x942976:
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 942976: test al, 0x20
        if (!R.zf) { pc = 0x9429a3; continue; } // 942978: jne 0x9429a3
        pc = 0x94297a; continue;
      case 0x94297a:
        R.ebp = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 94297a: mov ebp, dword ptr [esi + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 94297d: mov eax, dword ptr [esi]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 94297f: xor edx, edx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942981: movzx cx, byte ptr [eax + ebp]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 942986: inc ebp
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 942987: mov dword ptr [esi + 4], ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 94298a: mov dl, byte ptr [eax + ebp]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 94298d: inc ebp
        R.edx = ((R.edx & 0xffff00ff) | (((((R.ecx >>> 0) & 0xff)) & 0xff) << 8)) | 0; // 94298e: mov dh, cl
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 942990: mov ecx, dword ptr [esp + 0x28]
        R.eax = ((R.edx >>> 0)) | 0; // 942994: mov eax, edx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebp >>> 0)); // 942996: mov dword ptr [esi + 4], ebp
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 942999: mov ebp, dword ptr [esp + 0x20]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 94299d: add ecx, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.ecx >>> 0)); // 94299f: mov dword ptr [esp + 0x28], ecx
        pc = 0x9429a3; continue;
      case 0x9429a3:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 9429a3: mov eax, dword ptr [esp + 0x18]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9429a7: mov cx, word ptr [esp + 0x28]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 9429ac: inc ebp
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9429ad: mov word ptr [eax], cx
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 9429b0: add eax, 2
        R.sub((R.ebp >>> 0), (R.ebx >>> 0), 32); // 9429b3: cmp ebp, ebx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 9429b5: mov dword ptr [esp + 0x20], ebp
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 9429b9: mov dword ptr [esp + 0x18], eax
        if (R.cL) { pc = 0x942939; continue; } // 9429bd: jl 0x942939
        pc = 0x9429c3; continue;
      case 0x9429c3:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9429c3: mov edx, dword ptr [esp + 0x10]
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 9429c7: mov esi, dword ptr [esp + 0x14]
        pc = 0x9429cb; continue;
      case 0x9429cb:
        R.m.w16(((R.esi + R.ebx * 2) | 0) >>> 0, 0x0); // 9429cb: mov word ptr [esi + ebx*2], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x68) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9429d1: mov ax, word ptr [edi + 0x68]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2c) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 9429d5: sub ax, word ptr [esp + 0x2c]
        R.m.w16(((R.edx + R.ebx * 2) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 9429da: mov word ptr [edx + ebx*2], ax
        R.m.w16(((R.esi + R.ebx * 2 + 0x2) | 0) >>> 0, 0x0); // 9429de: mov word ptr [esi + ebx*2 + 2], 0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edx + R.ebx * 2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9429e5: mov cx, word ptr [edx + ebx*2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x30) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 9429e9: add cx, word ptr [esp + 0x30]
        R.m.w16(((R.edx + R.ebx * 2 + 0x2) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 9429ee: mov word ptr [edx + ebx*2 + 2], cx
        R.eax = (((R.m.u16(((R.edx + R.ebx * 2) | 0) >>> 0)) << 16 >> 16)) | 0; // 9429f3: movsx eax, word ptr [edx + ebx*2]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9429f7: movsx ecx, cx
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 9429fa: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x34) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9429fc: mov cx, word ptr [esp + 0x34]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.add(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x6e) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 942a01: add cx, word ptr [edi + 0x6e]
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 942a05: sar eax, 1
        R.m.w16(((R.esi + R.ebx * 2 + 0x4) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 942a07: mov word ptr [esi + ebx*2 + 4], cx
        R.m.w16(((R.edx + R.ebx * 2 + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942a0c: mov word ptr [edx + ebx*2 + 4], ax
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + R.ebx * 2 + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 942a11: mov cx, word ptr [esi + ebx*2 + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x38) | 0) >>> 0), 16)) & 0xffff) << 0)) | 0; // 942a16: sub cx, word ptr [esp + 0x38]
        R.m.w16(((R.esi + R.ebx * 2 + 0x6) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 942a1b: mov word ptr [esi + ebx*2 + 6], cx
        R.m.w16(((R.edx + R.ebx * 2 + 0x6) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 942a20: mov word ptr [edx + ebx*2 + 6], ax
        pc = 0x942a25; continue;
      case 0x942a25:
        R.m.w16(((R.edi + 0x36) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 942a25: mov word ptr [edi + 0x36], bx
        R.eax = ((R.edi >>> 0)) | 0; // 942a29: mov eax, edi
        R.edi = (R.pop()) | 0; // 942a2b: pop edi
        R.esi = (R.pop()) | 0; // 942a2c: pop esi
        R.ebp = (R.pop()) | 0; // 942a2d: pop ebp
        R.ebx = (R.pop()) | 0; // 942a2e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 942a2f: add esp, 0xc
        return R.ret(0); // 942a32: ret 
      default: throw new Error(`f_942560: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
