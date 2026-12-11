// 0x923630 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5986b0=0t, 5a0590=1tc, 669360=1, 923010=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_923630(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x923630;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x923630:
        R.push((R.ebx >>> 0)); // 923630: push ebx
        R.push((R.esi >>> 0)); // 923631: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 923632: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 923636: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 923637: mov ebx, ecx
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 923639: mov eax, dword ptr [esi + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92363c: test eax, eax
        if (R.zf) { pc = 0x9236c7; continue; } // 92363e: je 0x9236c7
        pc = 0x923644; continue;
      case 0x923644:
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 923644: mov ecx, dword ptr [eax + 0x38]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 923647: test ecx, ecx
        if (R.zf) { pc = 0x9236c7; continue; } // 923649: je 0x9236c7
        pc = 0x92364b; continue;
      case 0x92364b:
        R.ecx = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 92364b: mov ecx, dword ptr [eax + 0x3c]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92364e: test ecx, ecx
        if (R.zf) { pc = 0x9236c7; continue; } // 923650: je 0x9236c7
        pc = 0x923652; continue;
      case 0x923652:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 923652: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923655: test eax, eax
        if (R.zf) { pc = 0x9236c7; continue; } // 923657: je 0x9236c7
        pc = 0x923659; continue;
      case 0x923659:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 923659: mov eax, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 92365c: mov ecx, dword ptr [eax + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 92365f: test ecx, ecx
        if (R.zf) { pc = 0x9236c7; continue; } // 923661: je 0x9236c7
        pc = 0x923663; continue;
      case 0x923663:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923663: test eax, eax
        if (R.zf) { pc = 0x923672; continue; } // 923665: je 0x923672
        pc = 0x923667; continue;
      case 0x923667:
        R.push((R.eax >>> 0)); // 923667: push eax
        R.call(0x669360, { n: 1, thisEcx: false, calleeClean: false }); // 923668: call 0x669360
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92366d: add esp, 4
        pc = 0x923674; continue; // 923670: jmp 0x923674
      case 0x923672:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 923672: or al, 0xff
        pc = 0x923674; continue;
      case 0x923674:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 923674: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 923677: mov ecx, dword ptr [esi + 0x14]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edx + 0x57) | 0) >>> 0), 32); // 92367a: cmp ecx, dword ptr [edx + 0x57]
        if (!R.zf) { pc = 0x9236c7; continue; } // 92367d: jne 0x9236c7
        pc = 0x92367f; continue;
      case 0x92367f:
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 92367f: mov ecx, dword ptr [esi + 0x18]
        R.sub(R.m.u8(((R.ecx + 0x4c) | 0) >>> 0), 0x0, 8); // 923682: cmp byte ptr [ecx + 0x4c], 0
        if (!R.zf) { pc = 0x9236c7; continue; } // 923686: jne 0x9236c7
        pc = 0x923688; continue;
      case 0x923688:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 923688: test al, al
        if (R.cL) { pc = 0x9236ea; continue; } // 92368a: jl 0x9236ea
        pc = 0x92368c; continue;
      case 0x92368c:
        R.sub(((R.eax >>> 0) & 0xff), 0x23, 8); // 92368c: cmp al, 0x23
        if (!R.cL) { pc = 0x9236ea; continue; } // 92368e: jge 0x9236ea
        pc = 0x923690; continue;
      case 0x923690:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 923690: movsx eax, al
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 923693: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x3, 32)) | 0; // 923696: shl eax, 3
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb63d99) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 923699: mov cx, word ptr [eax + 0xb63d99]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x3c, 16); // 9236a0: cmp cx, 0x3c
        if (R.cLE) { pc = 0x9236cf; continue; } // 9236a4: jle 0x9236cf
        pc = 0x9236a6; continue;
      case 0x9236a6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9236a6: mov ax, word ptr [eax + 0xb63d9b]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16); // 9236ad: cmp ax, word ptr [0xae2c92]
        if (!R.zf) { pc = 0x9236ea; continue; } // 9236b4: jne 0x9236ea
        pc = 0x9236b6; continue;
      case 0x9236b6:
        R.eax = (((R.m.u16(((0xae2c90) | 0) >>> 0)) << 16 >> 16)) | 0; // 9236b6: movsx eax, word ptr [0xae2c90]
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 9236bd: movsx ecx, cx
        R.ecx = (R.sub((R.ecx >>> 0), 0x3c, 32)) | 0; // 9236c0: sub ecx, 0x3c
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 9236c3: cmp ecx, eax
        if (!R.cL) { pc = 0x9236ea; continue; } // 9236c5: jge 0x9236ea
        pc = 0x9236c7; continue;
      case 0x9236c7:
        R.edi = (R.pop()) | 0; // 9236c7: pop edi
        R.esi = (R.pop()) | 0; // 9236c8: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9236c9: xor al, al
        R.ebx = (R.pop()) | 0; // 9236cb: pop ebx
        return R.ret(1); // 9236cc: ret 4
      case 0x9236cf:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0xb63d9b) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 9236cf: mov cx, word ptr [eax + 0xb63d9b]
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((0xae2c92) | 0) >>> 0), 16); // 9236d6: cmp cx, word ptr [0xae2c92]
        if (!R.zf) { pc = 0x9236ea; continue; } // 9236dd: jne 0x9236ea
        pc = 0x9236df; continue;
      case 0x9236df:
        R.sub(R.m.u16(((0xae2c90) | 0) >>> 0), 0x154, 16); // 9236df: cmp word ptr [0xae2c90], 0x154
        if (!R.cLE) { pc = 0x9236c7; continue; } // 9236e8: jg 0x9236c7
        pc = 0x9236ea; continue;
      case 0x9236ea:
        R.sub(R.m.u8(((R.esi + 0x3f) | 0) >>> 0), 0x2, 8); // 9236ea: cmp byte ptr [esi + 0x3f], 2
        if (!R.zf) { pc = 0x923741; continue; } // 9236ee: jne 0x923741
        pc = 0x9236f0; continue;
      case 0x9236f0:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 9236f0: mov ecx, dword ptr [0xae2a38]
        R.push((R.edx >>> 0)); // 9236f6: push edx
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 9236f7: call 0x5a0590
        R.edi = ((R.eax >>> 0)) | 0; // 9236fc: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 9236fe: test edi, edi
        if (R.zf) { pc = 0x923741; continue; } // 923700: je 0x923741
        pc = 0x923702; continue;
      case 0x923702:
        R.ecx = ((R.edi >>> 0)) | 0; // 923702: mov ecx, edi
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 923704: call 0x5986b0
        R.sub(((R.eax >>> 0) & 0xff), 0xfe, 8); // 923709: cmp al, 0xfe
        if (R.zf) { pc = 0x92373a; continue; } // 92370b: je 0x92373a
        pc = 0x92370d; continue;
      case 0x92370d:
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 92370d: cmp al, 0xff
        if (R.zf) { pc = 0x92372a; continue; } // 92370f: je 0x92372a
        pc = 0x923711; continue;
      case 0x923711:
        R.push(0x1388); // 923711: push 0x1388
        pc = 0x923716; continue;
      case 0x923716:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923716: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92371b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92371e: test eax, eax
        if (!R.zf) { pc = 0x923741; continue; } // 923720: jne 0x923741
        pc = 0x923722; continue;
      case 0x923722:
        R.edi = (R.pop()) | 0; // 923722: pop edi
        R.esi = (R.pop()) | 0; // 923723: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x12) & 0xff) << 0)) | 0; // 923724: mov al, 0x12
        R.ebx = (R.pop()) | 0; // 923726: pop ebx
        return R.ret(1); // 923727: ret 4
      case 0x92372a:
        R.sub(R.m.u8(((R.edi + 0x166) | 0) >>> 0), 0xf, 8); // 92372a: cmp byte ptr [edi + 0x166], 0xf
        if (R.cLE) { pc = 0x923711; continue; } // 923731: jle 0x923711
        pc = 0x923733; continue;
      case 0x923733:
        R.push(0x9c4); // 923733: push 0x9c4
        pc = 0x923716; continue; // 923738: jmp 0x923716
      case 0x92373a:
        R.push(0x3e8); // 92373a: push 0x3e8
        pc = 0x923716; continue; // 92373f: jmp 0x923716
      case 0x923741:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 923741: lea edx, [esp + 0x10]
        R.push((R.esi >>> 0)); // 923745: push esi
        R.push((R.edx >>> 0)); // 923746: push edx
        R.ecx = ((R.ebx >>> 0)) | 0; // 923747: mov ecx, ebx
        R.call(0x923010, { n: 2, thisEcx: true, calleeClean: true }); // 923749: call 0x923010
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 92374e: mov eax, dword ptr [esp + 0x10]
        R.sub(((R.eax >>> 8) & 0xff), 0x5, 8); // 923752: cmp ah, 5
        if (!R.zf) { pc = 0x9237db; continue; } // 923755: jne 0x9237db
        pc = 0x92375b; continue;
      case 0x92375b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92375b: mov al, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 92375f: cmp al, 0xe
        if (!R.cL) { pc = 0x9236c7; continue; } // 923761: jge 0x9236c7
        pc = 0x923767; continue;
      case 0x923767:
        R.ecx = ((R.ecx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 923767: mov cl, 1
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 923769: cmp al, cl
        if (R.cL) { pc = 0x9236c7; continue; } // 92376b: jl 0x9236c7
        pc = 0x923771; continue;
      case 0x923771:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 923771: mov eax, dword ptr [esi + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923774: mov dl, byte ptr [eax + 0x4d]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 923777: test dl, dl
        if (!R.zf) { pc = 0x9236c7; continue; } // 923779: jne 0x9236c7
        pc = 0x92377f; continue;
      case 0x92377f:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 92377f: mov eax, dword ptr [eax + 0x3c]
        R.sub((R.eax >>> 0), 0x4e20, 32); // 923782: cmp eax, 0x4e20
        if (!R.cLE) { pc = 0x9236c7; continue; } // 923787: jg 0x9236c7
        pc = 0x92378d; continue;
      case 0x92378d:
        R.sub((R.eax >>> 0), 0x30d4, 32); // 92378d: cmp eax, 0x30d4
        if (R.cLE) { pc = 0x92379b; continue; } // 923792: jle 0x92379b
        pc = 0x923794; continue;
      case 0x923794:
        R.push(0xfa); // 923794: push 0xfa
        pc = 0x9237c3; continue; // 923799: jmp 0x9237c3
      case 0x92379b:
        R.sub((R.eax >>> 0), 0x1388, 32); // 92379b: cmp eax, 0x1388
        if (R.cLE) { pc = 0x9237b5; continue; } // 9237a0: jle 0x9237b5
        pc = 0x9237a2; continue;
      case 0x9237a2:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 9237a2: mov eax, dword ptr [esi + 0x1c]
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 9237a5: cmp byte ptr [eax + 0x64], cl
        if (!R.zf) { pc = 0x9237b1; continue; } // 9237a8: jne 0x9237b1
        pc = 0x9237aa; continue;
      case 0x9237aa:
        R.push(0x96); // 9237aa: push 0x96
        pc = 0x9237c3; continue; // 9237af: jmp 0x9237c3
      case 0x9237b1:
        R.push(0x1e); // 9237b1: push 0x1e
        pc = 0x9237c3; continue; // 9237b3: jmp 0x9237c3
      case 0x9237b5:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 9237b5: mov edx, dword ptr [esi + 0x1c]
        R.sub(R.m.u8(((R.edx + 0x64) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 9237b8: cmp byte ptr [edx + 0x64], cl
        if (!R.zf) { pc = 0x9237c1; continue; } // 9237bb: jne 0x9237c1
        pc = 0x9237bd; continue;
      case 0x9237bd:
        R.push(0x32); // 9237bd: push 0x32
        pc = 0x9237c3; continue; // 9237bf: jmp 0x9237c3
      case 0x9237c1:
        R.push(0xa); // 9237c1: push 0xa
        pc = 0x9237c3; continue;
      case 0x9237c3:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 9237c3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9237c8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9237cb: test eax, eax
        if (!R.zf) { pc = 0x9236c7; continue; } // 9237cd: jne 0x9236c7
        pc = 0x9237d3; continue;
      case 0x9237d3:
        R.edi = (R.pop()) | 0; // 9237d3: pop edi
        R.esi = (R.pop()) | 0; // 9237d4: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 9237d5: mov al, 9
        R.ebx = (R.pop()) | 0; // 9237d7: pop ebx
        return R.ret(1); // 9237d8: ret 4
      case 0x9237db:
        R.sub(((R.eax >>> 8) & 0xff), 0x8, 8); // 9237db: cmp ah, 8
        if (!R.zf) { pc = 0x923878; continue; } // 9237de: jne 0x923878
        pc = 0x9237e4; continue;
      case 0x9237e4:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 9237e4: mov eax, dword ptr [esi + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9237e7: mov cl, byte ptr [eax + 0x4d]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 9237ea: test cl, cl
        if (!R.zf) { pc = 0x9236c7; continue; } // 9237ec: jne 0x9236c7
        pc = 0x9237f2; continue;
      case 0x9237f2:
        R.eax = (R.m.u32(((R.eax + 0x3c) | 0) >>> 0)) | 0; // 9237f2: mov eax, dword ptr [eax + 0x3c]
        R.sub((R.eax >>> 0), 0x3a98, 32); // 9237f5: cmp eax, 0x3a98
        if (!R.cLE) { pc = 0x9236c7; continue; } // 9237fa: jg 0x9236c7
        pc = 0x923800; continue;
      case 0x923800:
        R.sub((R.eax >>> 0), 0x1d4c, 32); // 923800: cmp eax, 0x1d4c
        if (R.cLE) { pc = 0x92382a; continue; } // 923805: jle 0x92382a
        pc = 0x923807; continue;
      case 0x923807:
        R.eax = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 923807: mov eax, dword ptr [esi + 0x1c]
        R.sub(R.m.u8(((R.eax + 0x64) | 0) >>> 0), 0x1, 8); // 92380a: cmp byte ptr [eax + 0x64], 1
        if (!R.zf) { pc = 0x923833; continue; } // 92380e: jne 0x923833
        pc = 0x923810; continue;
      case 0x923810:
        R.push(0x4); // 923810: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923812: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 923817: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92381a: test eax, eax
        if (R.zf) { pc = 0x92391b; continue; } // 92381c: je 0x92391b
        pc = 0x923822; continue;
      case 0x923822:
        R.edi = (R.pop()) | 0; // 923822: pop edi
        R.esi = (R.pop()) | 0; // 923823: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 923824: mov al, 5
        R.ebx = (R.pop()) | 0; // 923826: pop ebx
        return R.ret(1); // 923827: ret 4
      case 0x92382a:
        R.ecx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 92382a: mov ecx, dword ptr [esi + 0x1c]
        R.sub(R.m.u8(((R.ecx + 0x64) | 0) >>> 0), 0x1, 8); // 92382d: cmp byte ptr [ecx + 0x64], 1
        if (!R.zf) { pc = 0x92384c; continue; } // 923831: jne 0x92384c
        pc = 0x923833; continue;
      case 0x923833:
        R.push(0x1e); // 923833: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923835: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92383a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92383d: test eax, eax
        if (R.zf) { pc = 0x92392d; continue; } // 92383f: je 0x92392d
        pc = 0x923845; continue;
      case 0x923845:
        R.push(0xf); // 923845: push 0xf
        pc = 0x92394d; continue; // 923847: jmp 0x92394d
      case 0x92384c:
        R.push(0x19); // 92384c: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92384e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 923853: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923856: test eax, eax
        if (!R.zf) { pc = 0x92395d; continue; } // 923858: jne 0x92395d
        pc = 0x92385e; continue;
      case 0x92385e:
        R.push(0x3); // 92385e: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923860: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 923865: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923868: test eax, eax
        if (R.zf) { pc = 0x9236c7; continue; } // 92386a: je 0x9236c7
        pc = 0x923870; continue;
      case 0x923870:
        R.edi = (R.pop()) | 0; // 923870: pop edi
        R.esi = (R.pop()) | 0; // 923871: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 923872: mov al, 6
        R.ebx = (R.pop()) | 0; // 923874: pop ebx
        return R.ret(1); // 923875: ret 4
      case 0x923878:
        R.sub(((R.eax >>> 8) & 0xff), 0x9, 8); // 923878: cmp ah, 9
        if (!R.zf) { pc = 0x9236c7; continue; } // 92387b: jne 0x9236c7
        pc = 0x923881; continue;
      case 0x923881:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 923881: cmp al, 4
        if (!R.zf) { pc = 0x9238dd; continue; } // 923883: jne 0x9238dd
        pc = 0x923885; continue;
      case 0x923885:
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 923885: mov edx, dword ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 923888: mov al, byte ptr [edx + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 92388b: test al, al
        if (R.zf) { pc = 0x9238a1; continue; } // 92388d: je 0x9238a1
        pc = 0x92388f; continue;
      case 0x92388f:
        R.push(0xa); // 92388f: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923891: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 923896: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923899: test eax, eax
        if (!R.zf) { pc = 0x9236c7; continue; } // 92389b: jne 0x9236c7
        pc = 0x9238a1; continue;
      case 0x9238a1:
        R.eax = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 9238a1: mov eax, dword ptr [esi + 0x18]
        R.sub(R.m.u32(((R.eax + 0x3c) | 0) >>> 0), 0x2710, 32); // 9238a4: cmp dword ptr [eax + 0x3c], 0x2710
        if (R.cLE) { pc = 0x9238c3; continue; } // 9238ab: jle 0x9238c3
        pc = 0x9238ad; continue;
      case 0x9238ad:
        R.push(0x14); // 9238ad: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 9238af: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9238b4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9238b7: test eax, eax
        if (!R.zf) { pc = 0x92395d; continue; } // 9238b9: jne 0x92395d
        pc = 0x9238bf; continue;
      case 0x9238bf:
        R.push(0xa); // 9238bf: push 0xa
        pc = 0x92391d; continue; // 9238c1: jmp 0x92391d
      case 0x9238c3:
        R.push(0x32); // 9238c3: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 9238c5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9238ca: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9238cd: test eax, eax
        if (!R.zf) { pc = 0x9238d9; continue; } // 9238cf: jne 0x9238d9
        pc = 0x9238d1; continue;
      case 0x9238d1:
        R.edi = (R.pop()) | 0; // 9238d1: pop edi
        R.esi = (R.pop()) | 0; // 9238d2: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 9238d3: mov al, 6
        R.ebx = (R.pop()) | 0; // 9238d5: pop ebx
        return R.ret(1); // 9238d6: ret 4
      case 0x9238d9:
        R.push(0x8); // 9238d9: push 8
        pc = 0x92394d; continue; // 9238db: jmp 0x92394d
      case 0x9238dd:
        R.ecx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 9238dd: mov ecx, dword ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9238e0: mov al, byte ptr [ecx + 0x4d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9238e3: test al, al
        if (R.zf) { pc = 0x9238f9; continue; } // 9238e5: je 0x9238f9
        pc = 0x9238e7; continue;
      case 0x9238e7:
        R.push(0x14); // 9238e7: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 9238e9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 9238ee: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9238f1: test eax, eax
        if (!R.zf) { pc = 0x9236c7; continue; } // 9238f3: jne 0x9236c7
        pc = 0x9238f9; continue;
      case 0x9238f9:
        R.edx = (R.m.u32(((R.esi + 0x18) | 0) >>> 0)) | 0; // 9238f9: mov edx, dword ptr [esi + 0x18]
        R.sub(R.m.u32(((R.edx + 0x3c) | 0) >>> 0), 0x2710, 32); // 9238fc: cmp dword ptr [edx + 0x3c], 0x2710
        if (R.cLE) { pc = 0x923935; continue; } // 923903: jle 0x923935
        pc = 0x923905; continue;
      case 0x923905:
        R.push(0xa); // 923905: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923907: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92390c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92390f: test eax, eax
        if (R.zf) { pc = 0x92391b; continue; } // 923911: je 0x92391b
        pc = 0x923913; continue;
      case 0x923913:
        R.edi = (R.pop()) | 0; // 923913: pop edi
        R.esi = (R.pop()) | 0; // 923914: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 923915: mov al, 5
        R.ebx = (R.pop()) | 0; // 923917: pop ebx
        return R.ret(1); // 923918: ret 4
      case 0x92391b:
        R.push(0x4); // 92391b: push 4
        pc = 0x92391d; continue;
      case 0x92391d:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92391d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 923922: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923925: test eax, eax
        if (!R.zf) { pc = 0x9236c7; continue; } // 923927: jne 0x9236c7
        pc = 0x92392d; continue;
      case 0x92392d:
        R.edi = (R.pop()) | 0; // 92392d: pop edi
        R.esi = (R.pop()) | 0; // 92392e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 92392f: mov al, 6
        R.ebx = (R.pop()) | 0; // 923931: pop ebx
        return R.ret(1); // 923932: ret 4
      case 0x923935:
        R.push(0x32); // 923935: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 923937: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 92393c: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92393f: test eax, eax
        if (!R.zf) { pc = 0x92394b; continue; } // 923941: jne 0x92394b
        pc = 0x923943; continue;
      case 0x923943:
        R.edi = (R.pop()) | 0; // 923943: pop edi
        R.esi = (R.pop()) | 0; // 923944: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 923945: mov al, 6
        R.ebx = (R.pop()) | 0; // 923947: pop ebx
        return R.ret(1); // 923948: ret 4
      case 0x92394b:
        R.push(0x4); // 92394b: push 4
        pc = 0x92394d; continue;
      case 0x92394d:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 92394d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 923952: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 923955: test eax, eax
        if (R.zf) { pc = 0x9236c7; continue; } // 923957: je 0x9236c7
        pc = 0x92395d; continue;
      case 0x92395d:
        R.edi = (R.pop()) | 0; // 92395d: pop edi
        R.esi = (R.pop()) | 0; // 92395e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 92395f: mov al, 5
        R.ebx = (R.pop()) | 0; // 923961: pop ebx
        return R.ret(1); // 923962: ret 4
      default: throw new Error(`f_923630: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
