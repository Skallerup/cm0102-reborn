// 0x57c710 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 53b3d0=1, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 9452ca=1t, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57c710(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57c710;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57c710:
        R.esp = (R.sub((R.esp >>> 0), 0x228, 32)) | 0; // 57c710: sub esp, 0x228
        R.push((R.ebx >>> 0)); // 57c716: push ebx
        R.push((R.ebp >>> 0)); // 57c717: push ebp
        R.push((R.esi >>> 0)); // 57c718: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 57c719: mov esi, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 57c71b: mov dword ptr [esp + 0x20], esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 57c71f: xor bl, bl
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57c721: movsx eax, word ptr [esi + 0x36]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 57c725: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 57c728: shl eax, 1
        R.push((R.eax >>> 0)); // 57c72a: push eax
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 57c72b: call 0x944e46
        R.ebp = ((R.eax >>> 0)) | 0; // 57c730: mov ebp, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57c732: add esp, 4
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 57c735: test ebp, ebp
        if (!R.zf) { pc = 0x57c79f; continue; } // 57c737: jne 0x57c79f
        pc = 0x57c739; continue;
      case 0x57c739:
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 57c739: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x134) | 0)) | 0; // 57c73d: lea edx, [esp + 0x134]
        R.push((R.ecx >>> 0)); // 57c744: push ecx
        R.push((R.edx >>> 0)); // 57c745: push edx
        R.push((R.eax >>> 0)); // 57c746: push eax
        R.push((R.eax >>> 0)); // 57c747: push eax
        R.push(0x9c4638); // 57c748: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57c74d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57c752: add esp, 0x14
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 57c755: lea eax, [esp + 0x34]
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 57c759: lea ecx, [esp + 0x134]
        R.push(0x462); // 57c760: push 0x462
        R.push((R.eax >>> 0)); // 57c765: push eax
        R.push((R.ecx >>> 0)); // 57c766: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57c767: call 0x90d130
        R.push((R.eax >>> 0)); // 57c76c: push eax
        R.push(0x9870e8); // 57c76d: push 0x9870e8
        R.push(0xae24d0); // 57c772: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57c777: call 0x944c9f
        R.push((R.ebp >>> 0)); // 57c77c: push ebp
        R.push(0xae24d0); // 57c77d: push 0xae24d0
        R.push(0x9870e0); // 57c782: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57c787: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57c78c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 57c78f: mov dword ptr [0xb67a34], ebp
        R.esi = (R.pop()) | 0; // 57c795: pop esi
        R.ebp = (R.pop()) | 0; // 57c796: pop ebp
        R.ebx = (R.pop()) | 0; // 57c797: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 57c798: add esp, 0x228
        return R.ret(0); // 57c79e: ret 
      case 0x57c79f:
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57c79f: movsx eax, word ptr [esi + 0x36]
        R.esi = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 57c7a3: mov esi, dword ptr [esi + 0x14]
        R.push((R.edi >>> 0)); // 57c7a6: push edi
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 57c7a7: lea ecx, [eax + eax*2]
        R.edi = ((R.ebp >>> 0)) | 0; // 57c7aa: mov edi, ebp
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 57c7ac: shl ecx, 1
        R.edx = ((R.ecx >>> 0)) | 0; // 57c7ae: mov edx, ecx
        R.push(0x4b07b0); // 57c7b0: push 0x4b07b0
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 57c7b5: shr ecx, 2
        R.str('rep movsd'); // 57c7b8: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 57c7ba: mov ecx, edx
        R.push(0x6); // 57c7bc: push 6
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 57c7be: and ecx, 3
        R.str('rep movsb'); // 57c7c1: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.esi = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 57c7c3: mov esi, dword ptr [esp + 0x2c]
        R.eax = (((R.m.u16(((R.esi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57c7c7: movsx eax, word ptr [esi + 0x36]
        R.push((R.eax >>> 0)); // 57c7cb: push eax
        R.push((R.ebp >>> 0)); // 57c7cc: push ebp
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 57c7cd: call 0x945333
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c7d2: mov ax, word ptr [esi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 57c7d6: add esp, 0x10
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 57c7d9: lea ecx, [esp + 0x30]
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 57c7dd: lea edx, [esp + 0x34]
        R.push(0x1); // 57c7e1: push 1
        R.push((R.ecx >>> 0)); // 57c7e3: push ecx
        R.ecx = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 57c7e4: mov ecx, dword ptr [0x9cf7a4]
        R.push((R.edx >>> 0)); // 57c7ea: push edx
        R.push((R.eax >>> 0)); // 57c7eb: push eax
        R.push((R.ecx >>> 0)); // 57c7ec: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 57c7ed: mov ecx, dword ptr [0xb5e134]
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 57c7f3: call 0x5fa730
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 57c7f8: mov eax, dword ptr [esp + 0x34]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 57c7fc: cmp eax, -1
        if (R.zf) { pc = 0x57c820; continue; } // 57c7ff: je 0x57c820
        pc = 0x57c801; continue;
      case 0x57c801:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c801: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57c804: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c807: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c809: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57c80e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57c811: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 57c812: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57c817: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 57c81a: mov dword ptr [esp + 0x18], eax
        pc = 0x57c828; continue; // 57c81e: jmp 0x57c828
      case 0x57c820:
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x0); // 57c820: mov dword ptr [esp + 0x18], 0
        pc = 0x57c828; continue;
      case 0x57c828:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 57c828: mov eax, dword ptr [esp + 0x30]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 57c82c: cmp eax, -1
        if (R.zf) { pc = 0x57c850; continue; } // 57c82f: je 0x57c850
        pc = 0x57c831; continue;
      case 0x57c831:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 57c831: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 57c834: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c837: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 57c839: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 57c83e: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 57c841: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 57c842: call 0x53b3d0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57c847: add esp, 4
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 57c84a: mov dword ptr [esp + 0x20], eax
        pc = 0x57c858; continue; // 57c84e: jmp 0x57c858
      case 0x57c850:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 57c850: mov dword ptr [esp + 0x20], 0
        pc = 0x57c858; continue;
      case 0x57c858:
        R.eax = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 57c858: mov eax, dword ptr [0x9cf7a4]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 57c85d: mov edi, dword ptr [0xae23d0]
        R.push(0x0); // 57c863: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 57c865: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 57c868: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 57c86b: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c86e: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 57c870: add edx, edi
        R.push((R.edx >>> 0)); // 57c872: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 57c873: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57c878: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57c87b: xor ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 57c87d: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 57c881: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x10); // 57c885: mov dword ptr [esp + 0x28], 0x10
        pc = 0x57c88d; continue;
      case 0x57c88d:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 57c88d: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx + R.ebp) | 0) >>> 0)) | 0; // 57c891: mov edx, dword ptr [ecx + ebp]
        R.ecx = (R.add((R.ecx >>> 0), (R.ebp >>> 0), 32)) | 0; // 57c894: add ecx, ebp
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 57c896: cmp edx, eax
        if (!R.zf) { pc = 0x57c8cb; continue; } // 57c898: jne 0x57c8cb
        pc = 0x57c89a; continue;
      case 0x57c89a:
        R.edx = ((R.ecx >>> 0)) | 0; // 57c89a: mov edx, ecx
        R.esi = ((R.ecx >>> 0)) | 0; // 57c89c: mov esi, ecx
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 57c89e: cmp bl, 2
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57c8a1: mov eax, dword ptr [edx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c8a3: mov dx, word ptr [edx + 4]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 57c8a7: mov word ptr [esp + 0x14], dx
        R.edx = ((R.ebp >>> 0)) | 0; // 57c8ac: mov edx, ebp
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57c8ae: mov edi, dword ptr [edx]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 57c8b0: mov dword ptr [esi], edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c8b2: mov dx, word ptr [edx + 4]
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 57c8b6: mov word ptr [esi + 4], dx
        R.edx = ((R.ebp >>> 0)) | 0; // 57c8ba: mov edx, ebp
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 57c8bc: mov dword ptr [edx], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c8be: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57c8c3: mov word ptr [edx + 4], ax
        if (!R.cL) { pc = 0x57c8cb; continue; } // 57c8c7: jge 0x57c8cb
        pc = 0x57c8c9; continue;
      case 0x57c8c9:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 57c8c9: mov bl, 2
        pc = 0x57c8cb; continue;
      case 0x57c8cb:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 57c8cb: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57c8cf: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 57c8d1: cmp eax, edx
        if (!R.zf) { pc = 0x57c90f; continue; } // 57c8d3: jne 0x57c90f
        pc = 0x57c8d5; continue;
      case 0x57c8d5:
        R.eax = ((R.ecx >>> 0)) | 0; // 57c8d5: mov eax, ecx
        R.esi = ((R.ecx >>> 0)) | 0; // 57c8d7: mov esi, ecx
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 57c8d9: cmp bl, 3
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57c8dc: mov edx, dword ptr [eax]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 57c8de: mov dword ptr [esp + 0x10], edx
        R.edx = (((R.ebp + 0x6) | 0)) | 0; // 57c8e2: lea edx, [ebp + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c8e5: mov ax, word ptr [eax + 4]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57c8e9: mov word ptr [esp + 0x14], ax
        R.eax = ((R.edx >>> 0)) | 0; // 57c8ee: mov eax, edx
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 57c8f0: mov edi, dword ptr [eax]
        R.m.w32(((R.esi) | 0) >>> 0, (R.edi >>> 0)); // 57c8f2: mov dword ptr [esi], edi
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c8f4: mov ax, word ptr [eax + 4]
        R.m.w16(((R.esi + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57c8f8: mov word ptr [esi + 4], ax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 57c8fc: mov eax, dword ptr [esp + 0x10]
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 57c900: mov dword ptr [edx], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c902: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57c907: mov word ptr [edx + 4], ax
        if (!R.cL) { pc = 0x57c90f; continue; } // 57c90b: jge 0x57c90f
        pc = 0x57c90d; continue;
      case 0x57c90d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 57c90d: mov bl, 3
        pc = 0x57c90f; continue;
      case 0x57c90f:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 57c90f: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 57c913: mov eax, dword ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 57c915: cmp eax, edx
        if (!R.zf) { pc = 0x57c949; continue; } // 57c917: jne 0x57c949
        pc = 0x57c919; continue;
      case 0x57c919:
        R.edx = ((R.ecx >>> 0)) | 0; // 57c919: mov edx, ecx
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 57c91b: cmp bl, 1
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57c91e: mov eax, dword ptr [edx]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c920: mov dx, word ptr [edx + 4]
        R.m.w16(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 57c924: mov word ptr [esp + 0x14], dx
        R.edx = (((R.ebp + 0xc) | 0)) | 0; // 57c929: lea edx, [ebp + 0xc]
        R.esi = ((R.edx >>> 0)) | 0; // 57c92c: mov esi, edx
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57c92e: mov edi, dword ptr [esi]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edi >>> 0)); // 57c930: mov dword ptr [ecx], edi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esi + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c932: mov si, word ptr [esi + 4]
        R.m.w16(((R.ecx + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 57c936: mov word ptr [ecx + 4], si
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 57c93a: mov dword ptr [edx], eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 57c93c: mov ax, word ptr [esp + 0x14]
        R.m.w16(((R.edx + 0x4) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 57c941: mov word ptr [edx + 4], ax
        if (!R.cL) { pc = 0x57c949; continue; } // 57c945: jge 0x57c949
        pc = 0x57c947; continue;
      case 0x57c947:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 57c947: mov bl, 1
        pc = 0x57c949; continue;
      case 0x57c949:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 57c949: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 57c94d: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), 0x6, 32)) | 0; // 57c951: add ecx, 6
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 57c954: dec eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 57c955: mov dword ptr [esp + 0x2c], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 57c959: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x57c88d; continue; } // 57c95d: jne 0x57c88d
        pc = 0x57c963; continue;
      case 0x57c963:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 57c963: mov eax, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 57c967: mov ecx, dword ptr [esp + 0x18]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 57c96b: cmp eax, ecx
        if (R.zf) { pc = 0x57c975; continue; } // 57c96d: je 0x57c975
        pc = 0x57c96f; continue;
      case 0x57c96f:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 57c96f: cmp eax, dword ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x57c977; continue; } // 57c973: jne 0x57c977
        pc = 0x57c975; continue;
      case 0x57c975:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 57c975: mov bl, 2
        pc = 0x57c977; continue;
      case 0x57c977:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x1c) | 0) >>> 0), 32); // 57c977: cmp ecx, dword ptr [esp + 0x1c]
        if (!R.zf) { pc = 0x57c97f; continue; } // 57c97b: jne 0x57c97f
        pc = 0x57c97d; continue;
      case 0x57c97d:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 57c97d: mov bl, 1
        pc = 0x57c97f; continue;
      case 0x57c97f:
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 57c97f: mov edi, dword ptr [esp + 0x24]
        R.push(0x4b07b0); // 57c983: push 0x4b07b0
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 57c988: movsx eax, bl
        R.ecx = (((R.m.u16(((R.edi + 0x36) | 0) >>> 0)) << 16 >> 16)) | 0; // 57c98b: movsx ecx, word ptr [edi + 0x36]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 57c98f: lea edx, [eax + eax*2]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 57c992: sub ecx, eax
        R.push(0x6); // 57c994: push 6
        R.push((R.ecx >>> 0)); // 57c996: push ecx
        R.eax = (((R.ebp + R.edx * 2) | 0)) | 0; // 57c997: lea eax, [ebp + edx*2]
        R.push((R.eax >>> 0)); // 57c99b: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 57c99c: call 0x945333
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 57c9a1: xor ecx, ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 57c9a3: add esp, 0x10
        R.sub(R.m.u16(((R.edi + 0x36) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 57c9a6: cmp word ptr [edi + 0x36], cx
        if (R.cLE) { pc = 0x57c9da; continue; } // 57c9aa: jle 0x57c9da
        pc = 0x57c9ac; continue;
      case 0x57c9ac:
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 57c9ac: movsx eax, cx
        R.edx = (((R.edi + R.eax * 4) | 0)) | 0; // 57c9af: lea edx, [edi + eax*4]
        R.esi = (((R.eax + R.edx) | 0)) | 0; // 57c9b2: lea esi, [eax + edx]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 57c9b5: lea edx, [eax + eax*2]
        R.edx = (R.m.u32(((R.ebp + R.edx * 2) | 0) >>> 0)) | 0; // 57c9b8: mov edx, dword ptr [ebp + edx*2]
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 57c9bc: mov edx, dword ptr [edx]
        R.m.w32(((R.esi + 0xee) | 0) >>> 0, (R.edx >>> 0)); // 57c9be: mov dword ptr [esi + 0xee], edx
        R.edx = R.eax < 0 ? -1 : 0; // 57c9c4: cdq 
        R.edx = (R.logic((R.edx >>> 0) & 0x3, 32)) | 0; // 57c9c5: and edx, 3
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 57c9c8: add eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x2, 32)) | 0; // 57c9ca: sar eax, 2
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 57c9cd: inc ecx
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 57c9ce: mov byte ptr [esi + 0xf2], al
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.edi + 0x36) | 0) >>> 0), 16); // 57c9d4: cmp cx, word ptr [edi + 0x36]
        if (R.cL) { pc = 0x57c9ac; continue; } // 57c9d8: jl 0x57c9ac
        pc = 0x57c9da; continue;
      case 0x57c9da:
        R.push((R.ebp >>> 0)); // 57c9da: push ebp
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 57c9db: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 57c9e0: add esp, 4
        R.edi = (R.pop()) | 0; // 57c9e3: pop edi
        R.esi = (R.pop()) | 0; // 57c9e4: pop esi
        R.ebp = (R.pop()) | 0; // 57c9e5: pop ebp
        R.ebx = (R.pop()) | 0; // 57c9e6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x228, 32)) | 0; // 57c9e7: add esp, 0x228
        return R.ret(0); // 57c9ed: ret 
      default: throw new Error(`f_57c710: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
