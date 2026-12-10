// 0x5ee590 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 403760=2tc, 5e3ce0=4, 5e3dd0=5, 5e3fd0=3, 5e40d0=2, 5e42b0=1, 5e4890=3t, 5e5df0=7, 5e6d80=9, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ee590(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ee590;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ee590:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 5ee590: sub esp, 0xc
        R.push((R.ebx >>> 0)); // 5ee593: push ebx
        R.push((R.ebp >>> 0)); // 5ee594: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 5ee595: mov ebp, ecx
        R.push((R.esi >>> 0)); // 5ee597: push esi
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ee598: xor esi, esi
        R.push((R.edi >>> 0)); // 5ee59a: push edi
        R.eax = (R.m.u32(((R.ebp + 0x184) | 0) >>> 0)) | 0; // 5ee59b: mov eax, dword ptr [ebp + 0x184]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0xffffffff); // 5ee5a1: mov dword ptr [esp + 0x10], 0xffffffff
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5ee5a9: cmp eax, esi
        if (R.zf) { pc = 0x5ee5c7; continue; } // 5ee5ab: je 0x5ee5c7
        pc = 0x5ee5ad; continue;
      case 0x5ee5ad:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee5ad: mov ax, word ptr [ebp + 0x72]
        R.push((R.esi >>> 0)); // 5ee5b1: push esi
        R.push(0x6e); // 5ee5b2: push 0x6e
        R.push((R.eax >>> 0)); // 5ee5b4: push eax
        R.m.w32(((R.ebp + 0x184) | 0) >>> 0, (R.esi >>> 0)); // 5ee5b5: mov dword ptr [ebp + 0x184], esi
        R.call(0x5e4890, { n: 3, thisEcx: true, calleeClean: false }); // 5ee5bb: call 0x5e4890
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ee5c0: add esp, 0xc
        R.m.w16(((R.ebp + 0x72) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee5c3: mov word ptr [ebp + 0x72], ax
        pc = 0x5ee5c7; continue;
      case 0x5ee5c7:
        R.eax = (R.m.u32(((R.ebp + 0x4c) | 0) >>> 0)) | 0; // 5ee5c7: mov eax, dword ptr [ebp + 0x4c]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5ee5ca: cmp eax, esi
        if (R.zf) { pc = 0x5ee5e0; continue; } // 5ee5cc: je 0x5ee5e0
        pc = 0x5ee5ce; continue;
      case 0x5ee5ce:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), (R.esi >>> 0), 32); // 5ee5ce: cmp dword ptr [esp + 0x20], esi
        if (R.zf) { pc = 0x5ee5e0; continue; } // 5ee5d2: je 0x5ee5e0
        pc = 0x5ee5d4; continue;
      case 0x5ee5d4:
        R.push((R.eax >>> 0)); // 5ee5d4: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 5ee5d5: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ee5da: add esp, 4
        R.m.w32(((R.ebp + 0x4c) | 0) >>> 0, (R.esi >>> 0)); // 5ee5dd: mov dword ptr [ebp + 0x4c], esi
        pc = 0x5ee5e0; continue;
      case 0x5ee5e0:
        R.logic(R.m.u8(((R.ebp + 0x38) | 0) >>> 0) & 0x10, 8); // 5ee5e0: test byte ptr [ebp + 0x38], 0x10
        if (!R.zf) { pc = 0x5ee607; continue; } // 5ee5e4: jne 0x5ee607
        pc = 0x5ee5e6; continue;
      case 0x5ee5e6:
        R.sub(R.m.u32(((R.ebp + 0x4c) | 0) >>> 0), (R.esi >>> 0), 32); // 5ee5e6: cmp dword ptr [ebp + 0x4c], esi
        if (!R.zf) { pc = 0x5ee607; continue; } // 5ee5e9: jne 0x5ee607
        pc = 0x5ee5eb; continue;
      case 0x5ee5eb:
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5ee5eb: mov ecx, dword ptr [ebp + 0x1c]
        R.edx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee5ee: mov edx, dword ptr [ebp + 0x18]
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee5f1: mov eax, dword ptr [ebp + 0x14]
        R.push((R.esi >>> 0)); // 5ee5f4: push esi
        R.push((R.ecx >>> 0)); // 5ee5f5: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee5f6: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.edx >>> 0)); // 5ee5f9: push edx
        R.push((R.eax >>> 0)); // 5ee5fa: push eax
        R.push((R.ecx >>> 0)); // 5ee5fb: push ecx
        R.call(0x5e3dd0, { n: 5, thisEcx: false, calleeClean: false }); // 5ee5fc: call 0x5e3dd0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ee601: add esp, 0x14
        R.m.w32(((R.ebp + 0x4c) | 0) >>> 0, (R.eax >>> 0)); // 5ee604: mov dword ptr [ebp + 0x4c], eax
        pc = 0x5ee607; continue;
      case 0x5ee607:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5ee607: mov eax, dword ptr [ebp + 0xc]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 5ee60a: test ah, 4
        if (R.zf) { pc = 0x5ee6ce; continue; } // 5ee60d: je 0x5ee6ce
        pc = 0x5ee613; continue;
      case 0x5ee613:
        R.sub(R.m.u32(((R.ebp + 0x5c) | 0) >>> 0), (R.esi >>> 0), 32); // 5ee613: cmp dword ptr [ebp + 0x5c], esi
        if (!R.zf) { pc = 0x5ee6ce; continue; } // 5ee616: jne 0x5ee6ce
        pc = 0x5ee61c; continue;
      case 0x5ee61c:
        R.edi = (((R.ebp + 0x80) | 0)) | 0; // 5ee61c: lea edi, [ebp + 0x80]
        R.eax = (0xae2920) | 0; // 5ee622: mov eax, 0xae2920
        R.esi = ((R.edi >>> 0)) | 0; // 5ee627: mov esi, edi
        pc = 0x5ee629; continue;
      case 0x5ee629:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee629: mov dl, byte ptr [eax]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee62b: mov bl, byte ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ee62d: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5ee62f: cmp dl, bl
        if (!R.zf) { pc = 0x5ee651; continue; } // 5ee631: jne 0x5ee651
        pc = 0x5ee633; continue;
      case 0x5ee633:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ee633: test cl, cl
        if (R.zf) { pc = 0x5ee64d; continue; } // 5ee635: je 0x5ee64d
        pc = 0x5ee637; continue;
      case 0x5ee637:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee637: mov dl, byte ptr [eax + 1]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee63a: mov bl, byte ptr [esi + 1]
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.edx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 5ee63d: mov cl, dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 5ee63f: cmp dl, bl
        if (!R.zf) { pc = 0x5ee651; continue; } // 5ee641: jne 0x5ee651
        pc = 0x5ee643; continue;
      case 0x5ee643:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5ee643: add eax, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 5ee646: add esi, 2
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5ee649: test cl, cl
        if (!R.zf) { pc = 0x5ee629; continue; } // 5ee64b: jne 0x5ee629
        pc = 0x5ee64d; continue;
      case 0x5ee64d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee64d: xor eax, eax
        pc = 0x5ee656; continue; // 5ee64f: jmp 0x5ee656
      case 0x5ee651:
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 5ee651: sbb eax, eax
        R.eax = (R.sub((R.eax >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 5ee653: sbb eax, -1
        pc = 0x5ee656; continue;
      case 0x5ee656:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee656: test eax, eax
        if (!R.zf) { pc = 0x5ee66f; continue; } // 5ee658: jne 0x5ee66f
        pc = 0x5ee65a; continue;
      case 0x5ee65a:
        R.eax = (R.m.u32(((0xae2a24) | 0) >>> 0)) | 0; // 5ee65a: mov eax, dword ptr [0xae2a24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee65f: test eax, eax
        if (R.zf) { pc = 0x5ee66f; continue; } // 5ee661: je 0x5ee66f
        pc = 0x5ee663; continue;
      case 0x5ee663:
        R.m.w32(((R.ebp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 5ee663: mov dword ptr [ebp + 0x5c], eax
        R.m.w16(((0xae291c) | 0) >>> 0, R.incdec(R.m.u16(((0xae291c) | 0) >>> 0), 1, 16)); // 5ee666: inc word ptr [0xae291c]
        pc = 0x5ee6ce; continue; // 5ee66d: jmp 0x5ee6ce
      case 0x5ee66f:
        R.push(0x0); // 5ee66f: push 0
        R.push((R.edi >>> 0)); // 5ee671: push edi
        R.call(0x5e40d0, { n: 2, thisEcx: false, calleeClean: false }); // 5ee672: call 0x5e40d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ee677: add esp, 8
        R.m.w32(((R.ebp + 0x5c) | 0) >>> 0, (R.eax >>> 0)); // 5ee67a: mov dword ptr [ebp + 0x5c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee67d: test eax, eax
        if (R.zf) { pc = 0x5ee6ce; continue; } // 5ee67f: je 0x5ee6ce
        pc = 0x5ee681; continue;
      case 0x5ee681:
        R.sub(R.m.u16(((0xae291c) | 0) >>> 0), 0x0, 16); // 5ee681: cmp word ptr [0xae291c], 0
        if (!R.zf) { pc = 0x5ee6ce; continue; } // 5ee689: jne 0x5ee6ce
        pc = 0x5ee68b; continue;
      case 0x5ee68b:
        R.eax = (R.m.u32(((0xae2a24) | 0) >>> 0)) | 0; // 5ee68b: mov eax, dword ptr [0xae2a24]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee690: test eax, eax
        if (R.zf) { pc = 0x5ee69d; continue; } // 5ee692: je 0x5ee69d
        pc = 0x5ee694; continue;
      case 0x5ee694:
        R.push((R.eax >>> 0)); // 5ee694: push eax
        R.call(0x5e42b0, { n: 1, thisEcx: false, calleeClean: false }); // 5ee695: call 0x5e42b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5ee69a: add esp, 4
        pc = 0x5ee69d; continue;
      case 0x5ee69d:
        R.eax = (R.m.u32(((R.ebp + 0x5c) | 0) >>> 0)) | 0; // 5ee69d: mov eax, dword ptr [ebp + 0x5c]
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee6a0: or ecx, 0xffffffff
        R.m.w32(((0xae2a24) | 0) >>> 0, (R.eax >>> 0)); // 5ee6a3: mov dword ptr [0xae2a24], eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee6a8: xor eax, eax
        R.str('repne scasb'); // 5ee6aa: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee6ac: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee6ae: sub edi, ecx
        R.edx = ((R.ecx >>> 0)) | 0; // 5ee6b0: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5ee6b2: mov esi, edi
        R.edi = (0xae2920) | 0; // 5ee6b4: mov edi, 0xae2920
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5ee6b9: shr ecx, 2
        R.str('rep movsd'); // 5ee6bc: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5ee6be: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5ee6c0: and ecx, 3
        R.str('rep movsb'); // 5ee6c3: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.m.w16(((0xae291c) | 0) >>> 0, 0x1); // 5ee6c5: mov word ptr [0xae291c], 1
        pc = 0x5ee6ce; continue;
      case 0x5ee6ce:
        R.eax = (R.m.u32(((R.ebp + 0x5c) | 0) >>> 0)) | 0; // 5ee6ce: mov eax, dword ptr [ebp + 0x5c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ee6d1: test eax, eax
        if (R.zf) { pc = 0x5ee6e6; continue; } // 5ee6d3: je 0x5ee6e6
        pc = 0x5ee6d5; continue;
      case 0x5ee6d5:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee6d5: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.eax >>> 0)); // 5ee6d8: push eax
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee6d9: mov eax, dword ptr [ebp + 0x14]
        R.push((R.eax >>> 0)); // 5ee6dc: push eax
        R.push((R.ecx >>> 0)); // 5ee6dd: push ecx
        R.call(0x5e3fd0, { n: 3, thisEcx: false, calleeClean: false }); // 5ee6de: call 0x5e3fd0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5ee6e3: add esp, 0xc
        pc = 0x5ee6e6; continue;
      case 0x5ee6e6:
        R.edx = (R.m.u32(((R.ebp + 0x188) | 0) >>> 0)) | 0; // 5ee6e6: mov edx, dword ptr [ebp + 0x188]
        R.eax = (R.m.u32(((R.ebp + 0x38) | 0) >>> 0)) | 0; // 5ee6ec: mov eax, dword ptr [ebp + 0x38]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x72) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee6ef: mov cx, word ptr [ebp + 0x72]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 5ee6f3: xor esi, esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 5ee6f5: xor ebx, ebx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 5ee6f7: test edx, edx
        if (R.zf) { pc = 0x5ee70b; continue; } // 5ee6f9: je 0x5ee70b
        pc = 0x5ee6fb; continue;
      case 0x5ee6fb:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x74) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee6fb: mov cx, word ptr [ebp + 0x74]
        R.logic(((R.eax >>> 0) & 0xff) & 0x20, 8); // 5ee6ff: test al, 0x20
        if (R.zf) { pc = 0x5ee70b; continue; } // 5ee701: je 0x5ee70b
        pc = 0x5ee703; continue;
      case 0x5ee703:
        R.logic(R.m.u8(((R.ebp + 0xc) | 0) >>> 0) & 0x4, 8); // 5ee703: test byte ptr [ebp + 0xc], 4
        if (!R.zf) { pc = 0x5ee70b; continue; } // 5ee707: jne 0x5ee70b
        pc = 0x5ee709; continue;
      case 0x5ee709:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x40, 8)) & 0xff) << 0)) | 0; // 5ee709: or al, 0x40
        pc = 0x5ee70b; continue;
      case 0x5ee70b:
        R.logic(((R.eax >>> 0) & 0xff) & 0x40, 8); // 5ee70b: test al, 0x40
        if (R.zf) { pc = 0x5ee716; continue; } // 5ee70d: je 0x5ee716
        pc = 0x5ee70f; continue;
      case 0x5ee70f:
        R.esi = (0x2) | 0; // 5ee70f: mov esi, 2
        R.ebx = ((R.esi >>> 0)) | 0; // 5ee714: mov ebx, esi
        pc = 0x5ee716; continue;
      case 0x5ee716:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee716: mov dx, word ptr [ebp + 0x78]
        R.push((R.edx >>> 0)); // 5ee71a: push edx
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee71b: mov edx, dword ptr [ebp + 0x14]
        R.push((R.ecx >>> 0)); // 5ee71e: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee71f: mov ecx, dword ptr [ebp + 0x18]
        R.push((R.eax >>> 0)); // 5ee722: push eax
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5ee723: mov eax, dword ptr [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 5ee726: push eax
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee727: mov eax, dword ptr [ebp + 0x10]
        R.push((R.ecx >>> 0)); // 5ee72a: push ecx
        R.push((R.edx >>> 0)); // 5ee72b: push edx
        R.push((R.eax >>> 0)); // 5ee72c: push eax
        R.call(0x5e5df0, { n: 7, thisEcx: false, calleeClean: false }); // 5ee72d: call 0x5e5df0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x7c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee732: mov ax, word ptr [ebp + 0x7c]
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 5ee736: add esp, 0x1c
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 5ee739: cmp ax, 0xffff
        if (R.zf) { pc = 0x5ee951; continue; } // 5ee73d: je 0x5ee951
        pc = 0x5ee743; continue;
      case 0x5ee743:
        R.logic(R.m.u8(((R.ebp + 0xc) | 0) >>> 0) & 0x80, 8); // 5ee743: test byte ptr [ebp + 0xc], 0x80
        if (!R.zf) { pc = 0x5ee951; continue; } // 5ee747: jne 0x5ee951
        pc = 0x5ee74d; continue;
      case 0x5ee74d:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5ee74d: movsx eax, ax
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 5ee750: lea ecx, [esp + 0x14]
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 5ee754: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 5ee758: push ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5ee759: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 5ee75c: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee75f: sub ecx, eax
        R.push((R.edx >>> 0)); // 5ee761: push edx
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee762: mov edx, dword ptr [ebp]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5ee765: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee768: add ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee76a: add ecx, edx
        R.call(0x403760, { n: 2, thisEcx: true, calleeClean: true }); // 5ee76c: call 0x403760
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee771: mov ax, word ptr [0xaebdea]
        R.sub(R.m.u16(((R.ebp + 0x72) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 5ee777: cmp word ptr [ebp + 0x72], ax
        if (!R.zf) { pc = 0x5ee783; continue; } // 5ee77b: jne 0x5ee783
        pc = 0x5ee77d; continue;
      case 0x5ee77d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee77d: mov ax, word ptr [0xae3184]
        pc = 0x5ee783; continue;
      case 0x5ee783:
        R.m.w16(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5ee783: mov word ptr [esp + 0x20], ax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5ee788: mov edx, dword ptr [ebp]
        R.eax = (((R.m.u16(((R.ebp + 0x7c) | 0) >>> 0)) << 16 >> 16)) | 0; // 5ee78b: movsx eax, word ptr [ebp + 0x7c]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5ee78f: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x6, 32)) | 0; // 5ee792: shl ecx, 6
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee795: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5ee797: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee79a: add ecx, eax
        R.edi = (R.m.u32(((R.ecx + R.edx + 0xc) | 0) >>> 0)) | 0; // 5ee79c: mov edi, dword ptr [ecx + edx + 0xc]
        R.eax = (((R.ecx + R.edx) | 0)) | 0; // 5ee7a0: lea eax, [ecx + edx]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee7a3: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5ee7a6: mov edx, dword ptr [eax + 4]
        R.edi = (R.sub((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee7a9: sub edi, edx
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5ee7ab: mov edx, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee7af: add edi, edx
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 5ee7b1: cmp edi, ecx
        if (!R.cL) { pc = 0x5ee810; continue; } // 5ee7b3: jge 0x5ee810
        pc = 0x5ee7b5; continue;
      case 0x5ee7b5:
        R.edi = (((R.ebp + 0x80) | 0)) | 0; // 5ee7b5: lea edi, [ebp + 0x80]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ee7bb: test edi, edi
        if (R.zf) { pc = 0x5ee7db; continue; } // 5ee7bd: je 0x5ee7db
        pc = 0x5ee7bf; continue;
      case 0x5ee7bf:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee7bf: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee7c2: xor eax, eax
        R.str('repne scasb'); // 5ee7c4: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee7c6: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ee7c8: dec ecx
        if (R.zf) { pc = 0x5ee7db; continue; } // 5ee7c9: je 0x5ee7db
        pc = 0x5ee7cb; continue;
      case 0x5ee7cb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd6bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee7cb: mov al, byte ptr [0x9cd6bc]
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee7d0: mov ecx, dword ptr [ebp + 0x18]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee7d3: sub ecx, eax
        R.ecx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5ee7d5: lea ecx, [ecx + ebx - 4]
        pc = 0x5ee7f9; continue; // 5ee7d9: jmp 0x5ee7f9
      case 0x5ee7db:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee7db: mov eax, dword ptr [ebp + 0x18]
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee7de: mov edi, dword ptr [ebp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee7e1: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cd6bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee7e3: mov dl, byte ptr [0x9cd6bc]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee7e9: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee7eb: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee7ed: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5ee7ee: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee7ef: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5ee7f1: mov ecx, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5ee7f3: sar ecx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee7f5: add ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5ee7f7: add ecx, ebx
        pc = 0x5ee7f9; continue;
      case 0x5ee7f9:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee7f9: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee7fd: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cd6bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee7ff: mov dl, byte ptr [0x9cd6bd]
        R.push(0x9cd6bc); // 5ee805: push 0x9cd6bc
        R.push((R.eax >>> 0)); // 5ee80a: push eax
        pc = 0x5ee933; continue; // 5ee80b: jmp 0x5ee933
      case 0x5ee810:
        R.sub((R.edx >>> 0), R.m.u32(((R.ebp + 0x1c) | 0) >>> 0), 32); // 5ee810: cmp edx, dword ptr [ebp + 0x1c]
        if (R.cLE) { pc = 0x5ee870; continue; } // 5ee813: jle 0x5ee870
        pc = 0x5ee815; continue;
      case 0x5ee815:
        R.edi = (((R.ebp + 0x80) | 0)) | 0; // 5ee815: lea edi, [ebp + 0x80]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ee81b: test edi, edi
        if (R.zf) { pc = 0x5ee83b; continue; } // 5ee81d: je 0x5ee83b
        pc = 0x5ee81f; continue;
      case 0x5ee81f:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee81f: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee822: xor eax, eax
        R.str('repne scasb'); // 5ee824: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee826: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ee828: dec ecx
        if (R.zf) { pc = 0x5ee83b; continue; } // 5ee829: je 0x5ee83b
        pc = 0x5ee82b; continue;
      case 0x5ee82b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd6dc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee82b: mov al, byte ptr [0x9cd6dc]
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee830: mov ecx, dword ptr [ebp + 0x18]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee833: sub ecx, eax
        R.ecx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5ee835: lea ecx, [ecx + ebx - 4]
        pc = 0x5ee859; continue; // 5ee839: jmp 0x5ee859
      case 0x5ee83b:
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee83b: mov eax, dword ptr [ebp + 0x18]
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee83e: mov edi, dword ptr [ebp + 0x10]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee841: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cd6dc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee843: mov dl, byte ptr [0x9cd6dc]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee849: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee84b: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee84d: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5ee84e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee84f: sub eax, edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5ee851: mov ecx, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5ee853: sar ecx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee855: add ecx, edi
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5ee857: add ecx, ebx
        pc = 0x5ee859; continue;
      case 0x5ee859:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee859: mov eax, dword ptr [esp + 0x20]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee85d: xor edx, edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cd6dd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee85f: mov dl, byte ptr [0x9cd6dd]
        R.push(0x9cd6dc); // 5ee865: push 0x9cd6dc
        R.push((R.eax >>> 0)); // 5ee86a: push eax
        pc = 0x5ee933; continue; // 5ee86b: jmp 0x5ee933
      case 0x5ee870:
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5ee870: mov edx, dword ptr [eax + 8]
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ee873: mov edi, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5ee875: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee879: mov ecx, dword ptr [ebp + 0x10]
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee87c: sub edx, edi
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee87e: add edx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 5ee880: cmp edx, ecx
        if (!R.cL) { pc = 0x5ee8d7; continue; } // 5ee882: jge 0x5ee8d7
        pc = 0x5ee884; continue;
      case 0x5ee884:
        R.edi = (((R.ebp + 0x80) | 0)) | 0; // 5ee884: lea edi, [ebp + 0x80]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ee88a: test edi, edi
        if (R.zf) { pc = 0x5ee8a3; continue; } // 5ee88c: je 0x5ee8a3
        pc = 0x5ee88e; continue;
      case 0x5ee88e:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee88e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee891: xor eax, eax
        R.str('repne scasb'); // 5ee893: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee895: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ee897: dec ecx
        if (R.zf) { pc = 0x5ee8a3; continue; } // 5ee898: je 0x5ee8a3
        pc = 0x5ee89a; continue;
      case 0x5ee89a:
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee89a: mov ecx, dword ptr [ebp + 0x10]
        R.ecx = (((R.ecx + R.ebx + 0x4) | 0)) | 0; // 5ee89d: lea ecx, [ecx + ebx + 4]
        pc = 0x5ee8c4; continue; // 5ee8a1: jmp 0x5ee8c4
      case 0x5ee8a3:
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee8a3: mov edi, dword ptr [ebp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee8a6: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd67c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee8a8: mov al, byte ptr [0x9cd67c]
        R.ecx = ((R.eax >>> 0)) | 0; // 5ee8ad: mov ecx, eax
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee8af: mov eax, dword ptr [ebp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee8b2: sub eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee8b4: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee8b6: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5ee8b7: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee8b8: sub eax, edx
        R.edx = ((R.edi >>> 0)) | 0; // 5ee8ba: mov edx, edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5ee8bc: mov ecx, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5ee8be: sar ecx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee8c0: add ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5ee8c2: add ecx, ebx
        pc = 0x5ee8c4; continue;
      case 0x5ee8c4:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee8c4: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee8c8: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd67d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee8ca: mov al, byte ptr [0x9cd67d]
        R.push(0x9cd67c); // 5ee8cf: push 0x9cd67c
        R.push((R.edx >>> 0)); // 5ee8d4: push edx
        pc = 0x5ee931; continue; // 5ee8d5: jmp 0x5ee931
      case 0x5ee8d7:
        R.edx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee8d7: mov edx, dword ptr [ebp + 0x18]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5ee8da: cmp eax, edx
        if (R.cLE) { pc = 0x5ee951; continue; } // 5ee8dc: jle 0x5ee951
        pc = 0x5ee8de; continue;
      case 0x5ee8de:
        R.edi = (((R.ebp + 0x80) | 0)) | 0; // 5ee8de: lea edi, [ebp + 0x80]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5ee8e4: test edi, edi
        if (R.zf) { pc = 0x5ee901; continue; } // 5ee8e6: je 0x5ee901
        pc = 0x5ee8e8; continue;
      case 0x5ee8e8:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5ee8e8: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee8eb: xor eax, eax
        R.str('repne scasb'); // 5ee8ed: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5ee8ef: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5ee8f1: dec ecx
        if (R.zf) { pc = 0x5ee901; continue; } // 5ee8f2: je 0x5ee901
        pc = 0x5ee8f4; continue;
      case 0x5ee8f4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd69c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee8f4: mov al, byte ptr [0x9cd69c]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5ee8f9: sub edx, eax
        R.ecx = (((R.edx + R.ebx + -0x4) | 0)) | 0; // 5ee8fb: lea ecx, [edx + ebx - 4]
        pc = 0x5ee920; continue; // 5ee8ff: jmp 0x5ee920
      case 0x5ee901:
        R.edi = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee901: mov edi, dword ptr [ebp + 0x10]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ee904: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0x9cd69c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee906: mov cl, byte ptr [0x9cd69c]
        R.eax = ((R.edx >>> 0)) | 0; // 5ee90c: mov eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee90e: sub eax, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee910: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee912: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5ee913: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee914: sub eax, edx
        R.edx = ((R.edi >>> 0)) | 0; // 5ee916: mov edx, edi
        R.ecx = ((R.eax >>> 0)) | 0; // 5ee918: mov ecx, eax
        R.ecx = (R.sar((R.ecx >>> 0), 0x1, 32)) | 0; // 5ee91a: sar ecx, 1
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee91c: add ecx, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5ee91e: add ecx, ebx
        pc = 0x5ee920; continue;
      case 0x5ee920:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5ee920: mov edx, dword ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ee924: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd69d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee926: mov al, byte ptr [0x9cd69d]
        R.push(0x9cd69c); // 5ee92b: push 0x9cd69c
        R.push((R.edx >>> 0)); // 5ee930: push edx
        pc = 0x5ee931; continue;
      case 0x5ee931:
        R.edx = ((R.eax >>> 0)) | 0; // 5ee931: mov edx, eax
        pc = 0x5ee933; continue;
      case 0x5ee933:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5ee933: mov eax, dword ptr [ebp + 0x1c]
        R.edi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee936: mov edi, dword ptr [ebp + 0x14]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee939: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee93b: sub eax, edi
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee93d: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5ee93e: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee93f: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5ee941: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 5ee943: add eax, edi
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5ee945: add eax, esi
        R.push((R.eax >>> 0)); // 5ee947: push eax
        R.push((R.ecx >>> 0)); // 5ee948: push ecx
        R.call(0x5e3ce0, { n: 4, thisEcx: false, calleeClean: false }); // 5ee949: call 0x5e3ce0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ee94e: add esp, 0x10
        pc = 0x5ee951; continue;
      case 0x5ee951:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5ee951: mov eax, dword ptr [ebp + 0xc]
        R.logic(((R.eax >>> 8) & 0xff) & 0x20, 8); // 5ee954: test ah, 0x20
        if (R.zf) { pc = 0x5ee9a0; continue; } // 5ee957: je 0x5ee9a0
        pc = 0x5ee959; continue;
      case 0x5ee959:
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee959: mov eax, dword ptr [ebp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee95c: mov ecx, dword ptr [ebp + 0x14]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5ee95f: xor edx, edx
        R.push(0x9cd6fc); // 5ee961: push 0x9cd6fc
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((0x9cd6fd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ee966: mov dl, byte ptr [0x9cd6fd]
        R.edi = (((R.eax + R.ebx + 0x4) | 0)) | 0; // 5ee96c: lea edi, [eax + ebx + 4]
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5ee970: mov eax, dword ptr [ebp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee973: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee975: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5ee977: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5ee978: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5ee979: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5ee97b: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee97d: add eax, ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xaebdea) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee97f: mov cx, word ptr [0xaebdea]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5ee986: add eax, esi
        R.sub(R.m.u16(((R.ebp + 0x72) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16); // 5ee988: cmp word ptr [ebp + 0x72], cx
        if (!R.zf) { pc = 0x5ee995; continue; } // 5ee98c: jne 0x5ee995
        pc = 0x5ee98e; continue;
      case 0x5ee98e:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae3184) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee98e: mov cx, word ptr [0xae3184]
        pc = 0x5ee995; continue;
      case 0x5ee995:
        R.push((R.ecx >>> 0)); // 5ee995: push ecx
        R.push((R.eax >>> 0)); // 5ee996: push eax
        R.push((R.edi >>> 0)); // 5ee997: push edi
        R.call(0x5e3ce0, { n: 4, thisEcx: false, calleeClean: false }); // 5ee998: call 0x5e3ce0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5ee99d: add esp, 0x10
        pc = 0x5ee9a0; continue;
      case 0x5ee9a0:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5ee9a0: mov eax, dword ptr [ebp + 0xc]
        R.logic(((R.eax >>> 8) & 0xff) & 0x40, 8); // 5ee9a3: test ah, 0x40
        if (R.zf) { pc = 0x5eea44; continue; } // 5ee9a6: je 0x5eea44
        pc = 0x5ee9ac; continue;
      case 0x5ee9ac:
        R.eax = (R.m.u32(((0x9cc2c4) | 0) >>> 0)) | 0; // 5ee9ac: mov eax, dword ptr [0x9cc2c4]
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 5ee9b1: or edi, 0xffffffff
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5ee9b4: cmp eax, edi
        if (R.zf) { pc = 0x5ee9fe; continue; } // 5ee9b6: je 0x5ee9fe
        pc = 0x5ee9b8; continue;
      case 0x5ee9b8:
        R.push(0x2b); // 5ee9b8: push 0x2b
        R.edx = (((R.esp + 0x24) | 0)) | 0; // 5ee9ba: lea edx, [esp + 0x24]
        R.push(0x99ec1c); // 5ee9be: push 0x99ec1c
        R.push((R.edx >>> 0)); // 5ee9c3: push edx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ee9c4: call 0x944c9f
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee9c9: mov cx, word ptr [ebp + 0x78]
        R.edx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5ee9cd: mov edx, dword ptr [ebp + 0x1c]
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 5ee9d0: lea eax, [esp + 0x2c]
        R.push((R.edi >>> 0)); // 5ee9d4: push edi
        R.push((R.eax >>> 0)); // 5ee9d5: push eax
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5ee9d6: mov eax, dword ptr [ebp + 0x18]
        R.push((R.ecx >>> 0)); // 5ee9d9: push ecx
        R.push(0x0); // 5ee9da: push 0
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5ee9dc: add edx, esi
        R.push(0x48); // 5ee9de: push 0x48
        R.ecx = (((R.eax + R.ebx + -0x4) | 0)) | 0; // 5ee9e0: lea ecx, [eax + ebx - 4]
        R.eax = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5ee9e4: mov eax, dword ptr [ebp + 0x10]
        R.push((R.edx >>> 0)); // 5ee9e7: push edx
        R.push((R.ecx >>> 0)); // 5ee9e8: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5ee9e9: mov ecx, dword ptr [ebp + 0x14]
        R.edx = ((R.esi >>> 0)) | 0; // 5ee9ec: mov edx, esi
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5ee9ee: add edx, ecx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5ee9f0: add eax, ebx
        R.push((R.edx >>> 0)); // 5ee9f2: push edx
        R.push((R.eax >>> 0)); // 5ee9f3: push eax
        R.call(0x5e6d80, { n: 12, thisEcx: false, calleeClean: false }); // 5ee9f4: call 0x5e6d80
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5ee9f9: add esp, 0x30
        pc = 0x5eea47; continue; // 5ee9fc: jmp 0x5eea47
      case 0x5ee9fe:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdd4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ee9fe: mov dx, word ptr [0xaebdd4]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eea05: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eea08: xor eax, eax
        R.push(0x9cd730); // 5eea0a: push 0x9cd730
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd731) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eea0f: mov al, byte ptr [0x9cd731]
        R.push((R.edx >>> 0)); // 5eea14: push edx
        R.edx = ((R.eax >>> 0)) | 0; // 5eea15: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eea17: mov eax, dword ptr [ebp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eea1a: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eea1c: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5eea1e: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5eea1f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eea20: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5eea22: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eea24: add eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eea26: mov ecx, dword ptr [ebp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5eea29: add eax, esi
        R.push((R.eax >>> 0)); // 5eea2b: push eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eea2c: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd730) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eea2e: mov al, byte ptr [0x9cd730]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5eea33: sub ecx, eax
        R.edx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5eea35: lea edx, [ecx + ebx - 4]
        R.push((R.edx >>> 0)); // 5eea39: push edx
        R.call(0x5e3ce0, { n: 4, thisEcx: false, calleeClean: false }); // 5eea3a: call 0x5e3ce0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5eea3f: add esp, 0x10
        pc = 0x5eea47; continue; // 5eea42: jmp 0x5eea47
      case 0x5eea44:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 5eea44: or edi, 0xffffffff
        pc = 0x5eea47; continue;
      case 0x5eea47:
        R.logic(R.m.u32(((R.ebp + 0xc) | 0) >>> 0) & 0x20000, 32); // 5eea47: test dword ptr [ebp + 0xc], 0x20000
        if (R.zf) { pc = 0x5eeae6; continue; } // 5eea4e: je 0x5eeae6
        pc = 0x5eea54; continue;
      case 0x5eea54:
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), (R.edi >>> 0), 32); // 5eea54: cmp dword ptr [0x9cc2c4], edi
        if (R.zf) { pc = 0x5eeaa2; continue; } // 5eea5a: je 0x5eeaa2
        pc = 0x5eea5c; continue;
      case 0x5eea5c:
        R.push(0x2c); // 5eea5c: push 0x2c
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5eea5e: lea eax, [esp + 0x24]
        R.push(0x99ec1c); // 5eea62: push 0x99ec1c
        R.push((R.eax >>> 0)); // 5eea67: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5eea68: call 0x944c9f
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eea6d: mov dx, word ptr [ebp + 0x78]
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eea71: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5eea74: lea ecx, [esp + 0x2c]
        R.push((R.edi >>> 0)); // 5eea78: push edi
        R.push((R.ecx >>> 0)); // 5eea79: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eea7a: mov ecx, dword ptr [ebp + 0x18]
        R.push((R.edx >>> 0)); // 5eea7d: push edx
        R.push(0x0); // 5eea7e: push 0
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5eea80: add eax, esi
        R.push(0x48); // 5eea82: push 0x48
        R.edx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5eea84: lea edx, [ecx + ebx - 4]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5eea88: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.eax >>> 0)); // 5eea8b: push eax
        R.push((R.edx >>> 0)); // 5eea8c: push edx
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eea8d: mov edx, dword ptr [ebp + 0x14]
        R.eax = ((R.esi >>> 0)) | 0; // 5eea90: mov eax, esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eea92: add eax, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5eea94: add ecx, ebx
        R.push((R.eax >>> 0)); // 5eea96: push eax
        R.push((R.ecx >>> 0)); // 5eea97: push ecx
        R.call(0x5e6d80, { n: 12, thisEcx: false, calleeClean: false }); // 5eea98: call 0x5e6d80
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5eea9d: add esp, 0x30
        pc = 0x5eeae6; continue; // 5eeaa0: jmp 0x5eeae6
      case 0x5eeaa2:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xaebdd4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eeaa2: mov dx, word ptr [0xaebdd4]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eeaa9: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eeaac: xor eax, eax
        R.push(0x9cd774); // 5eeaae: push 0x9cd774
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd775) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eeab3: mov al, byte ptr [0x9cd775]
        R.push((R.edx >>> 0)); // 5eeab8: push edx
        R.edx = ((R.eax >>> 0)) | 0; // 5eeab9: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eeabb: mov eax, dword ptr [ebp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eeabe: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eeac0: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5eeac2: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5eeac3: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eeac4: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5eeac6: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eeac8: add eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eeaca: mov ecx, dword ptr [ebp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5eeacd: add eax, esi
        R.push((R.eax >>> 0)); // 5eeacf: push eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eead0: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd774) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eead2: mov al, byte ptr [0x9cd774]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5eead7: sub ecx, eax
        R.edx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5eead9: lea edx, [ecx + ebx - 4]
        R.push((R.edx >>> 0)); // 5eeadd: push edx
        R.call(0x5e3ce0, { n: 4, thisEcx: false, calleeClean: false }); // 5eeade: call 0x5e3ce0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5eeae3: add esp, 0x10
        pc = 0x5eeae6; continue;
      case 0x5eeae6:
        R.logic(R.m.u32(((R.ebp + 0xc) | 0) >>> 0) & 0x40000, 32); // 5eeae6: test dword ptr [ebp + 0xc], 0x40000
        if (R.zf) { pc = 0x5eeb85; continue; } // 5eeaed: je 0x5eeb85
        pc = 0x5eeaf3; continue;
      case 0x5eeaf3:
        R.sub(R.m.u32(((0x9cc2c4) | 0) >>> 0), (R.edi >>> 0), 32); // 5eeaf3: cmp dword ptr [0x9cc2c4], edi
        if (R.zf) { pc = 0x5eeb41; continue; } // 5eeaf9: je 0x5eeb41
        pc = 0x5eeafb; continue;
      case 0x5eeafb:
        R.push(0x2d); // 5eeafb: push 0x2d
        R.eax = (((R.esp + 0x24) | 0)) | 0; // 5eeafd: lea eax, [esp + 0x24]
        R.push(0x99ec1c); // 5eeb01: push 0x99ec1c
        R.push((R.eax >>> 0)); // 5eeb06: push eax
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5eeb07: call 0x944c9f
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eeb0c: mov dx, word ptr [ebp + 0x78]
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eeb10: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5eeb13: lea ecx, [esp + 0x2c]
        R.push((R.edi >>> 0)); // 5eeb17: push edi
        R.push((R.ecx >>> 0)); // 5eeb18: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eeb19: mov ecx, dword ptr [ebp + 0x18]
        R.push((R.edx >>> 0)); // 5eeb1c: push edx
        R.push(0x0); // 5eeb1d: push 0
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5eeb1f: add eax, esi
        R.push(0x48); // 5eeb21: push 0x48
        R.edx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5eeb23: lea edx, [ecx + ebx - 4]
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5eeb27: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.eax >>> 0)); // 5eeb2a: push eax
        R.push((R.edx >>> 0)); // 5eeb2b: push edx
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eeb2c: mov edx, dword ptr [ebp + 0x14]
        R.eax = ((R.esi >>> 0)) | 0; // 5eeb2f: mov eax, esi
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eeb31: add eax, edx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5eeb33: add ecx, ebx
        R.push((R.eax >>> 0)); // 5eeb35: push eax
        R.push((R.ecx >>> 0)); // 5eeb36: push ecx
        R.call(0x5e6d80, { n: 12, thisEcx: false, calleeClean: false }); // 5eeb37: call 0x5e6d80
        R.esp = (R.add((R.esp >>> 0), 0x30, 32)) | 0; // 5eeb3c: add esp, 0x30
        pc = 0x5eeb85; continue; // 5eeb3f: jmp 0x5eeb85
      case 0x5eeb41:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae31a8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eeb41: mov dx, word ptr [0xae31a8]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eeb48: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eeb4b: xor eax, eax
        R.push(0x9cd7bc); // 5eeb4d: push 0x9cd7bc
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd7bd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eeb52: mov al, byte ptr [0x9cd7bd]
        R.push((R.edx >>> 0)); // 5eeb57: push edx
        R.edx = ((R.eax >>> 0)) | 0; // 5eeb58: mov edx, eax
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eeb5a: mov eax, dword ptr [ebp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eeb5d: sub eax, edx
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eeb5f: sub eax, ecx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5eeb61: inc eax
        R.edx = R.eax < 0 ? -1 : 0; // 5eeb62: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5eeb63: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5eeb65: sar eax, 1
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5eeb67: add eax, ecx
        R.ecx = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eeb69: mov ecx, dword ptr [ebp + 0x18]
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5eeb6c: add eax, esi
        R.push((R.eax >>> 0)); // 5eeb6e: push eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eeb6f: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0x9cd7bc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eeb71: mov al, byte ptr [0x9cd7bc]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5eeb76: sub ecx, eax
        R.edx = (((R.ecx + R.ebx + -0x4) | 0)) | 0; // 5eeb78: lea edx, [ecx + ebx - 4]
        R.push((R.edx >>> 0)); // 5eeb7c: push edx
        R.call(0x5e3ce0, { n: 4, thisEcx: false, calleeClean: false }); // 5eeb7d: call 0x5e3ce0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5eeb82: add esp, 0x10
        pc = 0x5eeb85; continue;
      case 0x5eeb85:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 5eeb85: mov eax, dword ptr [ebp + 0xc]
        R.logic(((R.eax >>> 8) & 0xff) & 0x4, 8); // 5eeb88: test ah, 4
        if (!R.zf) { pc = 0x5eec13; continue; } // 5eeb8b: jne 0x5eec13
        pc = 0x5eeb91; continue;
      case 0x5eeb91:
        R.logic(((R.eax >>> 8) & 0xff) & 0x8, 8); // 5eeb91: test ah, 8
        if (R.zf) { pc = 0x5eebca; continue; } // 5eeb94: je 0x5eebca
        pc = 0x5eeb96; continue;
      case 0x5eeb96:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x80) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eeb96: mov cl, byte ptr [ebp + 0x80]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5eeb9c: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5eeb9e: cmp cl, 1
        if (R.zf) { pc = 0x5eebb4; continue; } // 5eeba1: je 0x5eebb4
        pc = 0x5eeba3; continue;
      case 0x5eeba3:
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5eeba3: test cl, cl
        if (R.zf) { pc = 0x5eebb4; continue; } // 5eeba5: je 0x5eebb4
        pc = 0x5eeba7; continue;
      case 0x5eeba7:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp + 0x81) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5eeba7: mov cl, byte ptr [eax + ebp + 0x81]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5eebae: inc eax
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5eebaf: cmp cl, 1
        if (!R.zf) { pc = 0x5eeba3; continue; } // 5eebb2: jne 0x5eeba3
        pc = 0x5eebb4; continue;
      case 0x5eebb4:
        R.sub(R.m.u8(((R.eax + R.ebp + 0x80) | 0) >>> 0), 0x1, 8); // 5eebb4: cmp byte ptr [eax + ebp + 0x80], 1
        if (!R.zf) { pc = 0x5eebca; continue; } // 5eebbc: jne 0x5eebca
        pc = 0x5eebbe; continue;
      case 0x5eebbe:
        R.m.w8(((R.eax + R.ebp + 0x80) | 0) >>> 0, 0x0); // 5eebbe: mov byte ptr [eax + ebp + 0x80], 0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 5eebc6: mov dword ptr [esp + 0x10], eax
        pc = 0x5eebca; continue;
      case 0x5eebca:
        R.eax = (R.m.u32(((R.ebp + 0x44) | 0) >>> 0)) | 0; // 5eebca: mov eax, dword ptr [ebp + 0x44]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x78) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eebcd: mov dx, word ptr [ebp + 0x78]
        R.ecx = (((R.ebp + 0x80) | 0)) | 0; // 5eebd1: lea ecx, [ebp + 0x80]
        R.push((R.eax >>> 0)); // 5eebd7: push eax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x76) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5eebd8: mov ax, word ptr [ebp + 0x76]
        R.push((R.ecx >>> 0)); // 5eebdc: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x3c) | 0) >>> 0)) | 0; // 5eebdd: mov ecx, dword ptr [ebp + 0x3c]
        R.push((R.edx >>> 0)); // 5eebe0: push edx
        R.edx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 5eebe1: mov edx, dword ptr [ebp + 0x1c]
        R.push((R.eax >>> 0)); // 5eebe4: push eax
        R.eax = (R.m.u32(((R.ebp + 0x18) | 0) >>> 0)) | 0; // 5eebe5: mov eax, dword ptr [ebp + 0x18]
        R.edx = (R.add((R.edx >>> 0), (R.esi >>> 0), 32)) | 0; // 5eebe8: add edx, esi
        R.push((R.ecx >>> 0)); // 5eebea: push ecx
        R.ecx = (R.m.u32(((R.ebp + 0x10) | 0) >>> 0)) | 0; // 5eebeb: mov ecx, dword ptr [ebp + 0x10]
        R.push((R.edx >>> 0)); // 5eebee: push edx
        R.edx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 5eebef: mov edx, dword ptr [ebp + 0x14]
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 5eebf2: add eax, ebx
        R.esi = (R.add((R.esi >>> 0), (R.edx >>> 0), 32)) | 0; // 5eebf4: add esi, edx
        R.push((R.eax >>> 0)); // 5eebf6: push eax
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 5eebf7: add ecx, ebx
        R.push((R.esi >>> 0)); // 5eebf9: push esi
        R.push((R.ecx >>> 0)); // 5eebfa: push ecx
        R.call(0x5e6d80, { n: 9, thisEcx: false, calleeClean: false }); // 5eebfb: call 0x5e6d80
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 5eec00: mov eax, dword ptr [esp + 0x34]
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5eec04: add esp, 0x24
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5eec07: cmp eax, edi
        if (R.zf) { pc = 0x5eec13; continue; } // 5eec09: je 0x5eec13
        pc = 0x5eec0b; continue;
      case 0x5eec0b:
        R.m.w8(((R.eax + R.ebp + 0x80) | 0) >>> 0, 0x1); // 5eec0b: mov byte ptr [eax + ebp + 0x80], 1
        pc = 0x5eec13; continue;
      case 0x5eec13:
        R.edi = (R.pop()) | 0; // 5eec13: pop edi
        R.esi = (R.pop()) | 0; // 5eec14: pop esi
        R.ebp = (R.pop()) | 0; // 5eec15: pop ebp
        R.ebx = (R.pop()) | 0; // 5eec16: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5eec17: add esp, 0xc
        return R.ret(1); // 5eec1a: ret 4
      default: throw new Error(`f_5ee590: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
