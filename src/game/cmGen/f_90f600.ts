// 0x90f600 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 68a160=0, 68a1c0=16, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_90f600(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x90f600;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x90f600:
        R.esp = (R.sub((R.esp >>> 0), 0x204, 32)) | 0; // 90f600: sub esp, 0x204
        R.push((R.ebx >>> 0)); // 90f606: push ebx
        R.push((R.ebp >>> 0)); // 90f607: push ebp
        R.push((R.esi >>> 0)); // 90f608: push esi
        R.push((R.edi >>> 0)); // 90f609: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 90f60a: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f60c: mov cl, byte ptr [esp + 0x218]
        R.sub(((R.ecx >>> 0) & 0xff), 0xff, 8); // 90f613: cmp cl, 0xff
        if (!R.zf) { pc = 0x90f75e; continue; } // 90f616: jne 0x90f75e
        pc = 0x90f61c; continue;
      case 0x90f61c:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90f61c: mov eax, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90f623: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90f625: cmp eax, ebx
        if (R.zf) { pc = 0x90f62b; continue; } // 90f627: je 0x90f62b
        pc = 0x90f629; continue;
      case 0x90f629:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 90f629: mov dword ptr [eax], ebx
        pc = 0x90f62b; continue;
      case 0x90f62b:
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 90f62b: mov eax, dword ptr [esp + 0x21c]
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 90f632: mov ecx, dword ptr [esp + 0x220]
        R.push(0x68); // 90f639: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 90f63b: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90f640: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90f643: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 90f648: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90f64a: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 90f64d: cmp esi, ebx
        if (!R.zf) { pc = 0x90f684; continue; } // 90f64f: jne 0x90f684
        pc = 0x90f651; continue;
      case 0x90f651:
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 90f651: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 90f655: lea eax, [esp + 0x114]
        R.push((R.edx >>> 0)); // 90f65c: push edx
        R.push((R.eax >>> 0)); // 90f65d: push eax
        R.push((R.ebx >>> 0)); // 90f65e: push ebx
        R.push((R.ebx >>> 0)); // 90f65f: push ebx
        R.push(0xad443c); // 90f660: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f665: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f66a: add esp, 0x14
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 90f66d: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 90f671: lea edx, [esp + 0x114]
        R.push(0xde); // 90f678: push 0xde
        R.push((R.ecx >>> 0)); // 90f67d: push ecx
        R.push((R.edx >>> 0)); // 90f67e: push edx
        pc = 0x90fafb; continue; // 90f67f: jmp 0x90fafb
      case 0x90f684:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90f684: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 90f688: push eax
        R.push(0x4); // 90f689: push 4
        R.push((R.ebx >>> 0)); // 90f68b: push ebx
        R.push((R.ebx >>> 0)); // 90f68c: push ebx
        R.push(0x12); // 90f68d: push 0x12
        R.push((R.ebx >>> 0)); // 90f68f: push ebx
        R.push((R.esi >>> 0)); // 90f690: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 90f691: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90f696: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 90f69a: push ebx
        R.push((R.ecx >>> 0)); // 90f69b: push ecx
        R.push(0x1); // 90f69c: push 1
        R.push(0x5); // 90f69e: push 5
        R.push((R.ebx >>> 0)); // 90f6a0: push ebx
        R.push(0x3); // 90f6a1: push 3
        R.push(0x8); // 90f6a3: push 8
        R.push((R.ebx >>> 0)); // 90f6a5: push ebx
        R.push((R.esi >>> 0)); // 90f6a6: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 90f6a7: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa); // 90f6ac: mov word ptr [esi + 7], 0xa
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90f6b2: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90f6b6: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x400); // 90f6ba: mov word ptr [esi + 0xd], 0x400
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 90f6c0: mov byte ptr [esi + 0x17], 0xa
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 90f6c4: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90f6ca: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 90f6ce: mov byte ptr [esi + 0x20], 0
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 90f6d2: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xe); // 90f6d6: mov byte ptr [esi + 0x22], 0xe
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 90f6da: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 90f6dd: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 90f6e0: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f6e3: mov al, byte ptr [edi + 0xba]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f6e9: add esp, 0x40
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90f6ec: test al, al
        if (!R.zf) { pc = 0x90f712; continue; } // 90f6ee: jne 0x90f712
        pc = 0x90f6f0; continue;
      case 0x90f6f0:
        R.eax = (0x32) | 0; // 90f6f0: mov eax, 0x32
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x19); // 90f6f5: mov word ptr [esi + 0x1a], 0x19
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f6fb: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f6ff: mov word ptr [esi + 0x1c], ax
        R.eax = ((R.esi >>> 0)) | 0; // 90f703: mov eax, esi
        R.edi = (R.pop()) | 0; // 90f705: pop edi
        R.esi = (R.pop()) | 0; // 90f706: pop esi
        R.ebp = (R.pop()) | 0; // 90f707: pop ebp
        R.ebx = (R.pop()) | 0; // 90f708: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90f709: add esp, 0x204
        return R.ret(4); // 90f70f: ret 0x10
      case 0x90f712:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 90f712: cmp al, 1
        if (R.zf) { pc = 0x90f73c; continue; } // 90f714: je 0x90f73c
        pc = 0x90f716; continue;
      case 0x90f716:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 90f716: cmp al, 2
        if (R.zf) { pc = 0x90f73c; continue; } // 90f718: je 0x90f73c
        pc = 0x90f71a; continue;
      case 0x90f71a:
        R.eax = (0x2e) | 0; // 90f71a: mov eax, 0x2e
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x17); // 90f71f: mov word ptr [esi + 0x1a], 0x17
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f725: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f729: mov word ptr [esi + 0x1c], ax
        R.eax = ((R.esi >>> 0)) | 0; // 90f72d: mov eax, esi
        R.edi = (R.pop()) | 0; // 90f72f: pop edi
        R.esi = (R.pop()) | 0; // 90f730: pop esi
        R.ebp = (R.pop()) | 0; // 90f731: pop ebp
        R.ebx = (R.pop()) | 0; // 90f732: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90f733: add esp, 0x204
        return R.ret(4); // 90f739: ret 0x10
      case 0x90f73c:
        R.eax = (0x30) | 0; // 90f73c: mov eax, 0x30
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x18); // 90f741: mov word ptr [esi + 0x1a], 0x18
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f747: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90f74b: mov word ptr [esi + 0x1c], ax
        R.eax = ((R.esi >>> 0)) | 0; // 90f74f: mov eax, esi
        R.edi = (R.pop()) | 0; // 90f751: pop edi
        R.esi = (R.pop()) | 0; // 90f752: pop esi
        R.ebp = (R.pop()) | 0; // 90f753: pop ebp
        R.ebx = (R.pop()) | 0; // 90f754: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90f755: add esp, 0x204
        return R.ret(4); // 90f75b: ret 0x10
      case 0x90f75e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90f75e: mov al, byte ptr [edi + 0xba]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 90f764: test al, al
        if (!R.zf) { pc = 0x90f76d; continue; } // 90f766: jne 0x90f76d
        pc = 0x90f768; continue;
      case 0x90f768:
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 90f768: cmp cl, 5
        if (R.cL) { pc = 0x90f790; continue; } // 90f76b: jl 0x90f790
        pc = 0x90f76d; continue;
      case 0x90f76d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 90f76d: cmp al, 1
        if (!R.zf) { pc = 0x90f776; continue; } // 90f76f: jne 0x90f776
        pc = 0x90f771; continue;
      case 0x90f771:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 90f771: cmp cl, 4
        if (R.cL) { pc = 0x90f790; continue; } // 90f774: jl 0x90f790
        pc = 0x90f776; continue;
      case 0x90f776:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 90f776: cmp al, 2
        if (!R.zf) { pc = 0x90f77f; continue; } // 90f778: jne 0x90f77f
        pc = 0x90f77a; continue;
      case 0x90f77a:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 90f77a: cmp cl, 6
        if (R.cL) { pc = 0x90f790; continue; } // 90f77d: jl 0x90f790
        pc = 0x90f77f; continue;
      case 0x90f77f:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 90f77f: cmp al, 3
        if (!R.zf) { pc = 0x90fa7e; continue; } // 90f781: jne 0x90fa7e
        pc = 0x90f787; continue;
      case 0x90f787:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 90f787: cmp cl, 4
        if (!R.cL) { pc = 0x90fa7e; continue; } // 90f78a: jge 0x90fa7e
        pc = 0x90f790; continue;
      case 0x90f790:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 90f790: sub al, 2
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90f792: xor bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.neg(((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 90f794: neg al
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 90f796: sbb eax, eax
        R.eax = (R.logic((R.eax >>> 0) & 0x4, 32)) | 0; // 90f798: and eax, 4
        R.eax = (R.add((R.eax >>> 0), 0x6, 32)) | 0; // 90f79b: add eax, 6
        R.ebp = ((R.eax >>> 0)) | 0; // 90f79e: mov ebp, eax
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90f7a0: mov eax, dword ptr [esp + 0x224]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 90f7a7: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebp >>> 0)); // 90f7a9: mov dword ptr [esp + 0x10], ebp
        if (R.zf) { pc = 0x90f7b5; continue; } // 90f7ad: je 0x90f7b5
        pc = 0x90f7af; continue;
      case 0x90f7af:
        R.m.w32(((R.eax) | 0) >>> 0, 0x1); // 90f7af: mov dword ptr [eax], 1
        pc = 0x90f7b5; continue;
      case 0x90f7b5:
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 90f7b5: mov edx, dword ptr [esp + 0x21c]
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 90f7bc: mov eax, dword ptr [esp + 0x220]
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 90f7c3: mov word ptr [edx], bp
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f7c6: movsx dx, cl
        R.edx = (R.add((R.edx >>> 0), 0x407, 32)) | 0; // 90f7ca: add edx, 0x407
        R.sub(((R.ecx >>> 0) & 0xff), 0x5, 8); // 90f7d0: cmp cl, 5
        R.m.w16(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 90f7d3: mov word ptr [eax], dx
        if (!R.zf) { pc = 0x90f7dd; continue; } // 90f7d6: jne 0x90f7dd
        pc = 0x90f7d8; continue;
      case 0x90f7d8:
        R.m.w16(((R.eax) | 0) >>> 0, 0x472); // 90f7d8: mov word ptr [eax], 0x472
        pc = 0x90f7dd; continue;
      case 0x90f7dd:
        R.eax = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 90f7dd: movsx eax, bp
        R.ecx = ((R.eax >>> 0)) | 0; // 90f7e0: mov ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 90f7e2: shl ecx, 6
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 90f7e5: add ecx, eax
        R.push((R.ecx >>> 0)); // 90f7e7: push ecx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90f7e8: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 90f7ed: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90f7ef: add esp, 4
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 90f7f2: test esi, esi
        if (!R.zf) { pc = 0x90f861; continue; } // 90f7f4: jne 0x90f861
        pc = 0x90f7f6; continue;
      case 0x90f7f6:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 90f7f6: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 90f7fd: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 90f801: push edx
        R.push((R.eax >>> 0)); // 90f802: push eax
        R.push((R.esi >>> 0)); // 90f803: push esi
        R.push((R.esi >>> 0)); // 90f804: push esi
        R.push(0xad443c); // 90f805: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90f80a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90f80f: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 90f812: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 90f819: lea edx, [esp + 0x14]
        R.push(0x126); // 90f81d: push 0x126
        R.push((R.ecx >>> 0)); // 90f822: push ecx
        R.push((R.edx >>> 0)); // 90f823: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90f824: call 0x90d130
        R.push((R.eax >>> 0)); // 90f829: push eax
        R.push(0x9870e8); // 90f82a: push 0x9870e8
        R.push(0xae24d0); // 90f82f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90f834: call 0x944c9f
        R.push((R.esi >>> 0)); // 90f839: push esi
        R.push(0xae24d0); // 90f83a: push 0xae24d0
        R.push(0x9870e0); // 90f83f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90f844: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90f849: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 90f84c: mov dword ptr [0xb67a34], esi
        pc = 0x90f852; continue;
      case 0x90f852:
        R.edi = (R.pop()) | 0; // 90f852: pop edi
        R.esi = (R.pop()) | 0; // 90f853: pop esi
        R.ebp = (R.pop()) | 0; // 90f854: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90f855: xor eax, eax
        R.ebx = (R.pop()) | 0; // 90f857: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90f858: add esp, 0x204
        return R.ret(4); // 90f85e: ret 0x10
      case 0x90f861:
        R.sub(((R.ebp >>> 0) & 0xffff), 0xa, 16); // 90f861: cmp bp, 0xa
        if (!R.zf) { pc = 0x90f897; continue; } // 90f865: jne 0x90f897
        pc = 0x90f867; continue;
      case 0x90f867:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f867: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 90f86b: push 0
        R.push((R.eax >>> 0)); // 90f86d: push eax
        R.push(0x1); // 90f86e: push 1
        R.push(0x5); // 90f870: push 5
        R.push(0x0); // 90f872: push 0
        R.push(0x5); // 90f874: push 5
        R.push(0x11); // 90f876: push 0x11
        R.push(0x0); // 90f878: push 0
        R.push((R.esi >>> 0)); // 90f87a: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f87b: call 0x68a160
        R.push(0x0); // 90f880: push 0
        R.push(0xffffffff); // 90f882: push -1
        R.push(0xffffffff); // 90f884: push -1
        R.push(0xffffffff); // 90f886: push -1
        R.push(0x0); // 90f888: push 0
        R.push(0x0); // 90f88a: push 0
        R.push((R.esi >>> 0)); // 90f88c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f88d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f892: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 90f895: mov bl, 1
        pc = 0x90f897; continue;
      case 0x90f897:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f897: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 90f89b: push 0
        R.push((R.ecx >>> 0)); // 90f89d: push ecx
        R.push(0x1); // 90f89e: push 1
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f8a0: movsx bp, bl
        R.push(0x6); // 90f8a4: push 6
        R.push(0x0); // 90f8a6: push 0
        R.push(0x6); // 90f8a8: push 6
        R.push(0x8); // 90f8aa: push 8
        R.push((R.ebp >>> 0)); // 90f8ac: push ebp
        R.push((R.esi >>> 0)); // 90f8ad: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f8ae: call 0x68a160
        R.push(0x0); // 90f8b3: push 0
        R.push(0xffffffff); // 90f8b5: push -1
        R.push(0xffffffff); // 90f8b7: push -1
        R.push(0xffffffff); // 90f8b9: push -1
        R.push(0x0); // 90f8bb: push 0
        R.push((R.ebp >>> 0)); // 90f8bd: push ebp
        R.push((R.esi >>> 0)); // 90f8be: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f8bf: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f8c4: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f8c8: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f8cb: inc bl
        R.push(0x0); // 90f8cd: push 0
        R.push((R.edx >>> 0)); // 90f8cf: push edx
        R.push(0x1); // 90f8d0: push 1
        R.push(0x5); // 90f8d2: push 5
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f8d4: movsx bp, bl
        R.push(0x1); // 90f8d8: push 1
        R.push(0x0); // 90f8da: push 0
        R.push(0x1b); // 90f8dc: push 0x1b
        R.push((R.ebp >>> 0)); // 90f8de: push ebp
        R.push((R.esi >>> 0)); // 90f8df: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f8e0: call 0x68a160
        R.push(0x0); // 90f8e5: push 0
        R.push(0xffffffff); // 90f8e7: push -1
        R.push(0xffffffff); // 90f8e9: push -1
        R.push(0xffffffff); // 90f8eb: push -1
        R.push(0x0); // 90f8ed: push 0
        R.push((R.ebp >>> 0)); // 90f8ef: push ebp
        R.push((R.esi >>> 0)); // 90f8f0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f8f1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f8f6: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f8f9: inc bl
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xa, 16); // 90f8fb: cmp word ptr [esp + 0x10], 0xa
        if (!R.zf) { pc = 0x90f935; continue; } // 90f901: jne 0x90f935
        pc = 0x90f903; continue;
      case 0x90f903:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f903: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 90f907: push 0
        R.push((R.eax >>> 0)); // 90f909: push eax
        R.push(0x1); // 90f90a: push 1
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f90c: movsx bp, bl
        R.push(0x5); // 90f910: push 5
        R.push(0x1); // 90f912: push 1
        R.push(0x1); // 90f914: push 1
        R.push(0x18); // 90f916: push 0x18
        R.push((R.ebp >>> 0)); // 90f918: push ebp
        R.push((R.esi >>> 0)); // 90f919: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f91a: call 0x68a160
        R.push(0x0); // 90f91f: push 0
        R.push(0xffffffff); // 90f921: push -1
        R.push(0xffffffff); // 90f923: push -1
        R.push(0xffffffff); // 90f925: push -1
        R.push(0x0); // 90f927: push 0
        R.push((R.ebp >>> 0)); // 90f929: push ebp
        R.push((R.esi >>> 0)); // 90f92a: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f92b: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f930: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f933: inc bl
        pc = 0x90f935; continue;
      case 0x90f935:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f935: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 90f939: push 0
        R.push((R.ecx >>> 0)); // 90f93b: push ecx
        R.push(0x1); // 90f93c: push 1
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f93e: movsx bp, bl
        R.push(0x5); // 90f942: push 5
        R.push(0x1); // 90f944: push 1
        R.push(0x2); // 90f946: push 2
        R.push(0xa); // 90f948: push 0xa
        R.push((R.ebp >>> 0)); // 90f94a: push ebp
        R.push((R.esi >>> 0)); // 90f94b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f94c: call 0x68a160
        R.push(0x0); // 90f951: push 0
        R.push(0xffffffff); // 90f953: push -1
        R.push(0xffffffff); // 90f955: push -1
        R.push(0xffffffff); // 90f957: push -1
        R.push(0x0); // 90f959: push 0
        R.push((R.ebp >>> 0)); // 90f95b: push ebp
        R.push((R.esi >>> 0)); // 90f95c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f95d: call 0x68a1c0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f962: mov dx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f966: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f969: inc bl
        R.push(0x0); // 90f96b: push 0
        R.push((R.edx >>> 0)); // 90f96d: push edx
        R.push(0x1); // 90f96e: push 1
        R.push(0x5); // 90f970: push 5
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f972: movsx bp, bl
        R.push(0x1); // 90f976: push 1
        R.push(0x3); // 90f978: push 3
        R.push(0x15); // 90f97a: push 0x15
        R.push((R.ebp >>> 0)); // 90f97c: push ebp
        R.push((R.esi >>> 0)); // 90f97d: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f97e: call 0x68a160
        R.push(0x0); // 90f983: push 0
        R.push(0xffffffff); // 90f985: push -1
        R.push(0xffffffff); // 90f987: push -1
        R.push(0xffffffff); // 90f989: push -1
        R.push(0x0); // 90f98b: push 0
        R.push((R.ebp >>> 0)); // 90f98d: push ebp
        R.push((R.esi >>> 0)); // 90f98e: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f98f: call 0x68a1c0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f994: mov ax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f998: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f99b: inc bl
        R.push(0x0); // 90f99d: push 0
        R.push((R.eax >>> 0)); // 90f99f: push eax
        R.push(0x1); // 90f9a0: push 1
        R.push(0x5); // 90f9a2: push 5
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f9a4: movsx bp, bl
        R.push(0x1); // 90f9a8: push 1
        R.push(0x4); // 90f9aa: push 4
        R.push(0x5); // 90f9ac: push 5
        R.push((R.ebp >>> 0)); // 90f9ae: push ebp
        R.push((R.esi >>> 0)); // 90f9af: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f9b0: call 0x68a160
        R.push(0x0); // 90f9b5: push 0
        R.push(0xffffffff); // 90f9b7: push -1
        R.push(0xffffffff); // 90f9b9: push -1
        R.push(0xffffffff); // 90f9bb: push -1
        R.push(0x0); // 90f9bd: push 0
        R.push((R.ebp >>> 0)); // 90f9bf: push ebp
        R.push((R.esi >>> 0)); // 90f9c0: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f9c1: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90f9c6: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90f9c9: inc bl
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xa, 16); // 90f9cb: cmp word ptr [esp + 0x10], 0xa
        if (!R.zf) { pc = 0x90fa05; continue; } // 90f9d1: jne 0x90fa05
        pc = 0x90f9d3; continue;
      case 0x90f9d3:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90f9d3: mov cx, word ptr [edi + 0x40]
        R.push(0x0); // 90f9d7: push 0
        R.push((R.ecx >>> 0)); // 90f9d9: push ecx
        R.push(0x1); // 90f9da: push 1
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90f9dc: movsx bp, bl
        R.push(0x5); // 90f9e0: push 5
        R.push(0x1); // 90f9e2: push 1
        R.push(0x5); // 90f9e4: push 5
        R.push(0x1e); // 90f9e6: push 0x1e
        R.push((R.ebp >>> 0)); // 90f9e8: push ebp
        R.push((R.esi >>> 0)); // 90f9e9: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90f9ea: call 0x68a160
        R.push(0x0); // 90f9ef: push 0
        R.push(0xffffffff); // 90f9f1: push -1
        R.push(0xffffffff); // 90f9f3: push -1
        R.push(0xffffffff); // 90f9f5: push -1
        R.push(0x0); // 90f9f7: push 0
        R.push((R.ebp >>> 0)); // 90f9f9: push ebp
        R.push((R.esi >>> 0)); // 90f9fa: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90f9fb: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90fa00: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90fa03: inc bl
        pc = 0x90fa05; continue;
      case 0x90fa05:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90fa05: mov dx, word ptr [edi + 0x40]
        R.push(0x0); // 90fa09: push 0
        R.push((R.edx >>> 0)); // 90fa0b: push edx
        R.push(0x1); // 90fa0c: push 1
        R.ebp = ((R.ebp & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90fa0e: movsx bp, bl
        R.push(0x5); // 90fa12: push 5
        R.push(0x1); // 90fa14: push 1
        R.push(0x6); // 90fa16: push 6
        R.push(0xe); // 90fa18: push 0xe
        R.push((R.ebp >>> 0)); // 90fa1a: push ebp
        R.push((R.esi >>> 0)); // 90fa1b: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90fa1c: call 0x68a160
        R.push(0x0); // 90fa21: push 0
        R.push(0xffffffff); // 90fa23: push -1
        R.push(0xffffffff); // 90fa25: push -1
        R.push(0xffffffff); // 90fa27: push -1
        R.push(0x0); // 90fa29: push 0
        R.push((R.ebp >>> 0)); // 90fa2b: push ebp
        R.push((R.esi >>> 0)); // 90fa2c: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90fa2d: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90fa32: add esp, 0x40
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 90fa35: inc bl
        R.sub(R.m.u16(((R.esp + 0x10) | 0) >>> 0), 0xa, 16); // 90fa37: cmp word ptr [esp + 0x10], 0xa
        if (!R.zf) { pc = 0x90fa6f; continue; } // 90fa3d: jne 0x90fa6f
        pc = 0x90fa3f; continue;
      case 0x90fa3f:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 90fa3f: mov ax, word ptr [edi + 0x40]
        R.push(0x0); // 90fa43: push 0
        R.push((R.eax >>> 0)); // 90fa45: push eax
        R.push(0x2); // 90fa46: push 2
        R.ebx = ((R.ebx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 90fa48: movsx bx, bl
        R.push(0x2); // 90fa4c: push 2
        R.push(0x1); // 90fa4e: push 1
        R.push(0x6); // 90fa50: push 6
        R.push(0x11); // 90fa52: push 0x11
        R.push((R.ebx >>> 0)); // 90fa54: push ebx
        R.push((R.esi >>> 0)); // 90fa55: push esi
        R.call(0x68a160, { n: 0, thisEcx: false, calleeClean: false }); // 90fa56: call 0x68a160
        R.push(0x0); // 90fa5b: push 0
        R.push(0xffffffff); // 90fa5d: push -1
        R.push(0xffffffff); // 90fa5f: push -1
        R.push(0xffffffff); // 90fa61: push -1
        R.push(0x0); // 90fa63: push 0
        R.push((R.ebx >>> 0)); // 90fa65: push ebx
        R.push((R.esi >>> 0)); // 90fa66: push esi
        R.call(0x68a1c0, { n: 16, thisEcx: false, calleeClean: false }); // 90fa67: call 0x68a1c0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90fa6c: add esp, 0x40
        pc = 0x90fa6f; continue;
      case 0x90fa6f:
        R.eax = ((R.esi >>> 0)) | 0; // 90fa6f: mov eax, esi
        R.edi = (R.pop()) | 0; // 90fa71: pop edi
        R.esi = (R.pop()) | 0; // 90fa72: pop esi
        R.ebp = (R.pop()) | 0; // 90fa73: pop ebp
        R.ebx = (R.pop()) | 0; // 90fa74: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90fa75: add esp, 0x204
        return R.ret(4); // 90fa7b: ret 0x10
      case 0x90fa7e:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 90fa7e: cmp al, 2
        if (!R.zf) { pc = 0x90fa87; continue; } // 90fa80: jne 0x90fa87
        pc = 0x90fa82; continue;
      case 0x90fa82:
        R.sub(((R.ecx >>> 0) & 0xff), 0x6, 8); // 90fa82: cmp cl, 6
        if (R.zf) { pc = 0x90fa98; continue; } // 90fa85: je 0x90fa98
        pc = 0x90fa87; continue;
      case 0x90fa87:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 90fa87: cmp al, 3
        if (!R.zf) { pc = 0x90f852; continue; } // 90fa89: jne 0x90f852
        pc = 0x90fa8f; continue;
      case 0x90fa8f:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 90fa8f: cmp cl, 4
        if (!R.zf) { pc = 0x90f852; continue; } // 90fa92: jne 0x90f852
        pc = 0x90fa98; continue;
      case 0x90fa98:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 90fa98: mov eax, dword ptr [esp + 0x224]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 90fa9f: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 90faa1: cmp eax, ebx
        if (R.zf) { pc = 0x90faa7; continue; } // 90faa3: je 0x90faa7
        pc = 0x90faa5; continue;
      case 0x90faa5:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 90faa5: mov dword ptr [eax], ebx
        pc = 0x90faa7; continue;
      case 0x90faa7:
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 90faa7: mov ecx, dword ptr [esp + 0x21c]
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 90faae: mov edx, dword ptr [esp + 0x220]
        R.push(0x68); // 90fab5: push 0x68
        R.m.w16(((R.ecx) | 0) >>> 0, 0x1); // 90fab7: mov word ptr [ecx], 1
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90fabc: mov word ptr [edx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 90fabf: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 90fac4: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 90fac6: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 90fac9: cmp esi, ebx
        if (!R.zf) { pc = 0x90fb38; continue; } // 90facb: jne 0x90fb38
        pc = 0x90facd; continue;
      case 0x90facd:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 90facd: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 90fad4: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 90fad8: push eax
        R.push((R.ecx >>> 0)); // 90fad9: push ecx
        R.push((R.ebx >>> 0)); // 90fada: push ebx
        R.push((R.ebx >>> 0)); // 90fadb: push ebx
        R.push(0xad443c); // 90fadc: push 0xad443c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 90fae1: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 90fae6: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 90fae9: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 90faf0: lea eax, [esp + 0x14]
        R.push(0x171); // 90faf4: push 0x171
        R.push((R.edx >>> 0)); // 90faf9: push edx
        R.push((R.eax >>> 0)); // 90fafa: push eax
        pc = 0x90fafb; continue;
      case 0x90fafb:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 90fafb: call 0x90d130
        R.push((R.eax >>> 0)); // 90fb00: push eax
        R.push(0x9870e8); // 90fb01: push 0x9870e8
        R.push(0xae24d0); // 90fb06: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 90fb0b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 90fb10: push ebx
        R.push(0xae24d0); // 90fb11: push 0xae24d0
        R.push(0x9870e0); // 90fb16: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 90fb1b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 90fb20: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 90fb23: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 90fb29: xor eax, eax
        R.edi = (R.pop()) | 0; // 90fb2b: pop edi
        R.esi = (R.pop()) | 0; // 90fb2c: pop esi
        R.ebp = (R.pop()) | 0; // 90fb2d: pop ebp
        R.ebx = (R.pop()) | 0; // 90fb2e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90fb2f: add esp, 0x204
        return R.ret(4); // 90fb35: ret 0x10
      case 0x90fb38:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90fb38: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 90fb3c: push ecx
        R.push((R.ebx >>> 0)); // 90fb3d: push ebx
        R.push(0x1); // 90fb3e: push 1
        R.push(0x8); // 90fb40: push 8
        R.push(0x1d); // 90fb42: push 0x1d
        R.push((R.ebx >>> 0)); // 90fb44: push ebx
        R.push((R.esi >>> 0)); // 90fb45: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 90fb46: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 90fb4b: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 90fb4f: push ebx
        R.push((R.edx >>> 0)); // 90fb50: push edx
        R.push(0x1); // 90fb51: push 1
        R.push(0x5); // 90fb53: push 5
        R.push(0x1); // 90fb55: push 1
        R.push(0x9); // 90fb57: push 9
        R.push(0x14); // 90fb59: push 0x14
        R.push((R.ebx >>> 0)); // 90fb5b: push ebx
        R.push((R.esi >>> 0)); // 90fb5c: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 90fb5d: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x96); // 90fb62: mov word ptr [esi + 7], 0x96
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90fb68: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90fb6c: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90fb70: mov word ptr [esi + 0xd], bx
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0xa); // 90fb74: mov byte ptr [esi + 0x17], 0xa
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0xba) | 0) >>> 0)) & 0xff) << 0)) | 0; // 90fb78: mov al, byte ptr [edi + 0xba]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 90fb7e: add esp, 0x40
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 90fb81: cmp al, 2
        if (!R.zf) { pc = 0x90fb96; continue; } // 90fb83: jne 0x90fb96
        pc = 0x90fb85; continue;
      case 0x90fb85:
        R.eax = (0x6) | 0; // 90fb85: mov eax, 6
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x3); // 90fb8a: mov word ptr [esi + 0x1a], 3
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90fb90: mov word ptr [esi + 0x18], ax
        pc = 0x90fba5; continue; // 90fb94: jmp 0x90fba5
      case 0x90fb96:
        R.eax = (0x4) | 0; // 90fb96: mov eax, 4
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x2); // 90fb9b: mov word ptr [esi + 0x1a], 2
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90fba1: mov word ptr [esi + 0x18], ax
        pc = 0x90fba5; continue;
      case 0x90fba5:
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 90fba5: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, 0x3); // 90fba9: mov word ptr [esi + 0xf], 3
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 90fbaf: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, 0x0); // 90fbb3: mov byte ptr [esi + 0x20], 0
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x2); // 90fbb7: mov byte ptr [esi + 0x21], 2
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, 0xe); // 90fbbb: mov byte ptr [esi + 0x22], 0xe
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 90fbbf: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 90fbc2: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 90fbc5: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 90fbc8: mov eax, esi
        R.edi = (R.pop()) | 0; // 90fbca: pop edi
        R.esi = (R.pop()) | 0; // 90fbcb: pop esi
        R.ebp = (R.pop()) | 0; // 90fbcc: pop ebp
        R.ebx = (R.pop()) | 0; // 90fbcd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x204, 32)) | 0; // 90fbce: add esp, 0x204
        return R.ret(4); // 90fbd4: ret 0x10
      default: throw new Error(`f_90f600: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
