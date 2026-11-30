// 0x735870 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc, 544410=2, 5444a0=2, 544520=2, 547810=2, 547840=2, 547af0=3, 736720=6cf, 849ce0=4tc, 866f60=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_735870(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x735870;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x735870:
        R.push((R.ecx >>> 0)); // 735870: push ecx
        R.push((R.ebx >>> 0)); // 735871: push ebx
        R.push((R.ebp >>> 0)); // 735872: push ebp
        R.push((R.esi >>> 0)); // 735873: push esi
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 735874: mov esi, dword ptr [esp + 0x14]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 735878: test esi, esi
        R.push((R.edi >>> 0)); // 73587a: push edi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 73587b: mov dword ptr [esp + 0x10], ecx
        if (R.zf) { pc = 0x736713; continue; } // 73587f: je 0x736713
        pc = 0x735885; continue;
      case 0x735885:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735885: mov eax, dword ptr [esi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735888: test eax, eax
        if (R.zf) { pc = 0x736713; continue; } // 73588a: je 0x736713
        pc = 0x735890; continue;
      case 0x735890:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 735890: mov ebx, dword ptr [esp + 0x1c]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 735894: test ebx, ebx
        if (R.zf) { pc = 0x7358a3; continue; } // 735896: je 0x7358a3
        pc = 0x735898; continue;
      case 0x735898:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 735898: mov eax, dword ptr [ebx + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73589b: test eax, eax
        if (R.zf) { pc = 0x736713; continue; } // 73589d: je 0x736713
        pc = 0x7358a3; continue;
      case 0x7358a3:
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7358a3: cmp esi, ebx
        if (R.zf) { pc = 0x736713; continue; } // 7358a5: je 0x736713
        pc = 0x7358ab; continue;
      case 0x7358ab:
        R.ebp = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 7358ab: mov ebp, dword ptr [esi + 0x39]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7358ae: test ebp, ebp
        if (!R.zf) { pc = 0x7358bd; continue; } // 7358b0: jne 0x7358bd
        pc = 0x7358b2; continue;
      case 0x7358b2:
        R.ebp = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 7358b2: mov ebp, dword ptr [esi + 0x24]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7358b5: test ebp, ebp
        if (R.zf) { pc = 0x736713; continue; } // 7358b7: je 0x736713
        pc = 0x7358bd; continue;
      case 0x7358bd:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 7358bd: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 7358c3: push ebp
        R.push((R.ebx >>> 0)); // 7358c4: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 7358c5: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7358ca: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7358cc: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x736713; continue; } // 7358d0: je 0x736713
        pc = 0x7358d6; continue;
      case 0x7358d6:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7358d6: mov edi, dword ptr [esp + 0x20]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 7358da: test ebx, ebx
        if (R.zf) { pc = 0x7358fe; continue; } // 7358dc: je 0x7358fe
        pc = 0x7358de; continue;
      case 0x7358de:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7358de: mov ecx, dword ptr [esp + 0x10]
        R.push(0x0); // 7358e2: push 0
        R.push(0x3); // 7358e4: push 3
        R.push((R.edi >>> 0)); // 7358e6: push edi
        R.push((R.eax >>> 0)); // 7358e7: push eax
        R.push((R.ebp >>> 0)); // 7358e8: push ebp
        R.push((R.ebx >>> 0)); // 7358e9: push ebx
        R.call(0x736720, { n: 6, thisEcx: false, calleeClean: true, float: true }); // 7358ea: call 0x736720
        R.st[0] = R.st[0] * 5.0; // 7358ef: fmul dword ptr [0x968990]
        R.ftol(); // 7358f5: call 0x945640
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 7358fa: mov dword ptr [esp + 0x18], eax
        pc = 0x7358fe; continue;
      case 0x7358fe:
        R.sub(((R.edi >>> 0) & 0xffff), 0x83, 16); // 7358fe: cmp di, 0x83
        if (!R.zf) { pc = 0x7359a4; continue; } // 735903: jne 0x7359a4
        pc = 0x735909; continue;
      case 0x735909:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 735909: mov ecx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73590d: mov al, byte ptr [ecx + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 735910: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 735912: cmp al, 0x10
        if (R.zf) { pc = 0x735a4c; continue; } // 735914: je 0x735a4c
        pc = 0x73591a; continue;
      case 0x73591a:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 73591a: cmp al, 0x20
        if (R.zf) { pc = 0x735a4c; continue; } // 73591c: je 0x735a4c
        pc = 0x735922; continue;
      case 0x735922:
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 735922: cmp al, 0x30
        if (!R.zf) { pc = 0x735930; continue; } // 735924: jne 0x735930
        pc = 0x735926; continue;
      case 0x735926:
        R.sub(R.m.u8(((R.ecx + 0x3f) | 0) >>> 0), 0x1, 8); // 735926: cmp byte ptr [ecx + 0x3f], 1
        if (!R.cLE) { pc = 0x735a4c; continue; } // 73592a: jg 0x735a4c
        pc = 0x735930; continue;
      case 0x735930:
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 735930: mov edx, dword ptr [ebx + 0x61]
        R.sub(R.m.u16(((R.edx + 0xb) | 0) >>> 0), 0x1482, 16); // 735933: cmp word ptr [edx + 0xb], 0x1482
        if (!R.cL) { pc = 0x735957; continue; } // 735939: jge 0x735957
        pc = 0x73593b; continue;
      case 0x73593b:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73593b: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73593e: mov cl, byte ptr [eax + 0x14]
        R.push((R.ecx >>> 0)); // 735941: push ecx
        R.push((R.eax >>> 0)); // 735942: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735943: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735948: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 73594b: cmp al, 0xf
        if (!R.cLE) { pc = 0x736252; continue; } // 73594d: jg 0x736252
        pc = 0x735953; continue;
      case 0x735953:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 735953: mov ecx, dword ptr [esp + 0x1c]
        pc = 0x735957; continue;
      case 0x735957:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735957: mov dl, byte ptr [ecx + 0x4f]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 73595a: and dl, 0xf0
        R.sub(((R.edx >>> 0) & 0xff), 0x70, 8); // 73595d: cmp dl, 0x70
        if (!R.zf) { pc = 0x73597a; continue; } // 735960: jne 0x73597a
        pc = 0x735962; continue;
      case 0x735962:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735962: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735965: mov cl, byte ptr [eax + 0x14]
        R.push((R.ecx >>> 0)); // 735968: push ecx
        R.push((R.eax >>> 0)); // 735969: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 73596a: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73596f: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 735972: cmp al, 0xa
        if (!R.cLE) { pc = 0x736252; continue; } // 735974: jg 0x736252
        pc = 0x73597a; continue;
      case 0x73597a:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73597a: mov esi, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73597d: mov dl, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 735980: push edx
        R.push((R.esi >>> 0)); // 735981: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735982: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735987: movsx eax, al
        R.push((R.eax >>> 0)); // 73598a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73598b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 735990: add esp, 0xc
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 735993: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 735995: sbb eax, eax
        R.edi = (R.pop()) | 0; // 735997: pop edi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 735998: and al, 0xfe
        R.esi = (R.pop()) | 0; // 73599a: pop esi
        R.ebp = (R.pop()) | 0; // 73599b: pop ebp
        R.eax = (R.add((R.eax >>> 0), 0x3, 32)) | 0; // 73599c: add eax, 3
        R.ebx = (R.pop()) | 0; // 73599f: pop ebx
        R.ecx = (R.pop()) | 0; // 7359a0: pop ecx
        return R.ret(3); // 7359a1: ret 0xc
      case 0x7359a4:
        R.sub(((R.edi >>> 0) & 0xffff), 0x82, 16); // 7359a4: cmp di, 0x82
        if (!R.zf) { pc = 0x735b10; continue; } // 7359a9: jne 0x735b10
        pc = 0x7359af; continue;
      case 0x7359af:
        R.push((R.esi >>> 0)); // 7359af: push esi
        R.push((R.ebx >>> 0)); // 7359b0: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 7359b1: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7359b6: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7359b9: test eax, eax
        if (R.zf) { pc = 0x735a59; continue; } // 7359bb: je 0x735a59
        pc = 0x7359c1; continue;
      case 0x7359c1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7359c1: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 7359c4: cmp al, 0xf
        if (!R.cL) { pc = 0x735a02; continue; } // 7359c6: jge 0x735a02
        pc = 0x7359c8; continue;
      case 0x7359c8:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7359c8: movsx ecx, al
        R.push((R.ecx >>> 0)); // 7359cb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7359cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7359d1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7359d4: test eax, eax
        if (!R.zf) { pc = 0x735a02; continue; } // 7359d6: jne 0x735a02
        pc = 0x7359d8; continue;
      case 0x7359d8:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7359d8: mov eax, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7359db: mov dl, byte ptr [eax + 0x19]
        R.push((R.edx >>> 0)); // 7359de: push edx
        R.push((R.eax >>> 0)); // 7359df: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7359e0: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7359e5: movsx eax, al
        R.push((R.eax >>> 0)); // 7359e8: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7359e9: call 0x90cfc0
        R.push(0x14); // 7359ee: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 7359f0: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7359f2: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7359f7: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7359fa: cmp edi, eax
        if (R.cL) { pc = 0x736252; continue; } // 7359fc: jl 0x736252
        pc = 0x735a02; continue;
      case 0x735a02:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735a02: mov al, byte ptr [esi + 0x5b]
        R.sub(((R.eax >>> 0) & 0xff), 0xe, 8); // 735a05: cmp al, 0xe
        if (R.cLE) { pc = 0x736713; continue; } // 735a07: jle 0x736713
        pc = 0x735a0d; continue;
      case 0x735a0d:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735a0d: movsx ecx, al
        R.push((R.ecx >>> 0)); // 735a10: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735a11: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735a16: add esp, 4
        R.sub((R.eax >>> 0), 0xa, 32); // 735a19: cmp eax, 0xa
        if (R.cLE) { pc = 0x736713; continue; } // 735a1c: jle 0x736713
        pc = 0x735a22; continue;
      case 0x735a22:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735a22: mov esi, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735a25: mov dl, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 735a28: push edx
        R.push((R.esi >>> 0)); // 735a29: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735a2a: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735a2f: movsx eax, al
        R.push((R.eax >>> 0)); // 735a32: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735a33: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 735a38: mov esi, eax
        R.push(0x14); // 735a3a: push 0x14
        pc = 0x735a3c; continue;
      case 0x735a3c:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735a3c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735a41: add esp, 0x10
        pc = 0x735a44; continue;
      case 0x735a44:
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 735a44: cmp esi, eax
        if (R.cLE) { pc = 0x736713; continue; } // 735a46: jle 0x736713
        pc = 0x735a4c; continue;
      case 0x735a4c:
        R.edi = (R.pop()) | 0; // 735a4c: pop edi
        R.esi = (R.pop()) | 0; // 735a4d: pop esi
        R.ebp = (R.pop()) | 0; // 735a4e: pop ebp
        R.eax = (0x1) | 0; // 735a4f: mov eax, 1
        R.ebx = (R.pop()) | 0; // 735a54: pop ebx
        R.ecx = (R.pop()) | 0; // 735a55: pop ecx
        return R.ret(3); // 735a56: ret 0xc
      case 0x735a59:
        R.push((R.esi >>> 0)); // 735a59: push esi
        R.push((R.ebx >>> 0)); // 735a5a: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 735a5b: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735a60: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735a63: test eax, eax
        if (R.zf) { pc = 0x735aa1; continue; } // 735a65: je 0x735aa1
        pc = 0x735a67; continue;
      case 0x735a67:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 735a67: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 735a6b: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735a6c: call 0x90cfc0
        R.push(0xa); // 735a71: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 735a73: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735a75: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735a7a: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735a7d: cmp edi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 735a7f: jge 0x736713
        pc = 0x735a85; continue;
      case 0x735a85:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735a85: mov esi, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735a88: mov dl, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 735a8b: push edx
        R.push((R.esi >>> 0)); // 735a8c: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735a8d: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735a92: movsx eax, al
        R.push((R.eax >>> 0)); // 735a95: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735a96: call 0x90cfc0
        R.esi = ((R.eax >>> 0)) | 0; // 735a9b: mov esi, eax
        R.push(0xf); // 735a9d: push 0xf
        pc = 0x735a3c; continue; // 735a9f: jmp 0x735a3c
      case 0x735aa1:
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0x6, 8); // 735aa1: cmp byte ptr [esi + 0x5d], 6
        if (!R.cL) { pc = 0x735ab9; continue; } // 735aa5: jge 0x735ab9
        pc = 0x735aa7; continue;
      case 0x735aa7:
        R.push(0x14); // 735aa7: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735aa9: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 735aae: movsx ecx, byte ptr [esi + 0x5d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735ab2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 735ab5: cmp ecx, eax
        if (R.cL) { pc = 0x735a4c; continue; } // 735ab7: jl 0x735a4c
        pc = 0x735ab9; continue;
      case 0x735ab9:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735ab9: mov eax, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735abc: mov dl, byte ptr [eax + 0x19]
        R.push((R.edx >>> 0)); // 735abf: push edx
        R.push((R.eax >>> 0)); // 735ac0: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735ac1: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735ac6: movsx eax, al
        R.push((R.eax >>> 0)); // 735ac9: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735aca: call 0x90cfc0
        R.push(0x14); // 735acf: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 735ad1: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735ad3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735ad8: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735adb: cmp edi, eax
        if (!R.cLE) { pc = 0x735a4c; continue; } // 735add: jg 0x735a4c
        pc = 0x735ae3; continue;
      case 0x735ae3:
        R.sub(R.m.u8(((R.esi + 0x5c) | 0) >>> 0), 0xf, 8); // 735ae3: cmp byte ptr [esi + 0x5c], 0xf
        if (R.cLE) { pc = 0x736713; continue; } // 735ae7: jle 0x736713
        pc = 0x735aed; continue;
      case 0x735aed:
        R.push(0xa); // 735aed: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735aef: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x5c) | 0) >>> 0)) << 24 >> 24)) | 0; // 735af4: movsx ecx, byte ptr [esi + 0x5c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735af8: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 735afb: cmp ecx, eax
        if (R.cLE) { pc = 0x736713; continue; } // 735afd: jle 0x736713
        pc = 0x735b03; continue;
      case 0x735b03:
        R.edi = (R.pop()) | 0; // 735b03: pop edi
        R.esi = (R.pop()) | 0; // 735b04: pop esi
        R.ebp = (R.pop()) | 0; // 735b05: pop ebp
        R.eax = (0x2) | 0; // 735b06: mov eax, 2
        R.ebx = (R.pop()) | 0; // 735b0b: pop ebx
        R.ecx = (R.pop()) | 0; // 735b0c: pop ecx
        return R.ret(3); // 735b0d: ret 0xc
      case 0x735b10:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1f, 16); // 735b10: cmp di, 0x1f
        if (R.zf) { pc = 0x7366c4; continue; } // 735b14: je 0x7366c4
        pc = 0x735b1a; continue;
      case 0x735b1a:
        R.push((R.esi >>> 0)); // 735b1a: push esi
        R.push((R.ebx >>> 0)); // 735b1b: push ebx
        R.call(0x547840, { n: 2, thisEcx: false, calleeClean: false }); // 735b1c: call 0x547840
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735b21: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735b24: test eax, eax
        if (R.zf) { pc = 0x735b7b; continue; } // 735b26: je 0x735b7b
        pc = 0x735b28; continue;
      case 0x735b28:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0x5, 32); // 735b28: cmp dword ptr [esp + 0x18], 5
        if (!R.cL) { pc = 0x735b7b; continue; } // 735b2d: jge 0x735b7b
        pc = 0x735b2f; continue;
      case 0x735b2f:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 735b2f: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 735b33: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735b34: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735b39: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735b3c: test eax, eax
        if (!R.zf) { pc = 0x736713; continue; } // 735b3e: jne 0x736713
        pc = 0x735b44; continue;
      case 0x735b44:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735b44: mov esi, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735b47: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 735b4a: push eax
        R.push((R.esi >>> 0)); // 735b4b: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735b4c: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735b51: movsx ecx, al
        R.push((R.ecx >>> 0)); // 735b54: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735b55: call 0x90cfc0
        R.push(0x14); // 735b5a: push 0x14
        R.esi = ((R.eax >>> 0)) | 0; // 735b5c: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735b5e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735b63: add esp, 0x10
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 735b66: cmp esi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 735b68: jge 0x736713
        pc = 0x735b6e; continue;
      case 0x735b6e:
        R.edi = (R.pop()) | 0; // 735b6e: pop edi
        R.esi = (R.pop()) | 0; // 735b6f: pop esi
        R.ebp = (R.pop()) | 0; // 735b70: pop ebp
        R.eax = (0x2) | 0; // 735b71: mov eax, 2
        R.ebx = (R.pop()) | 0; // 735b76: pop ebx
        R.ecx = (R.pop()) | 0; // 735b77: pop ecx
        return R.ret(3); // 735b78: ret 0xc
      case 0x735b7b:
        R.push((R.esi >>> 0)); // 735b7b: push esi
        R.push((R.ebx >>> 0)); // 735b7c: push ebx
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 735b7d: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735b82: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735b85: test eax, eax
        if (R.zf) { pc = 0x735be5; continue; } // 735b87: je 0x735be5
        pc = 0x735b89; continue;
      case 0x735b89:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0xfffffffb, 32); // 735b89: cmp dword ptr [esp + 0x18], -5
        if (R.cLE) { pc = 0x735be5; continue; } // 735b8e: jle 0x735be5
        pc = 0x735b90; continue;
      case 0x735b90:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 735b90: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 735b94: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735b95: call 0x90cfc0
        R.push(0xa); // 735b9a: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 735b9c: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735b9e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735ba3: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735ba6: cmp edi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 735ba8: jge 0x736713
        pc = 0x735bae; continue;
      case 0x735bae:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735bae: mov esi, dword ptr [esi + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735bb1: mov al, byte ptr [esi + 0x19]
        R.push((R.eax >>> 0)); // 735bb4: push eax
        R.push((R.esi >>> 0)); // 735bb5: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735bb6: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735bbb: movsx ecx, al
        R.push((R.ecx >>> 0)); // 735bbe: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735bbf: call 0x90cfc0
        R.push(0x14); // 735bc4: push 0x14
        R.esi = ((R.eax >>> 0)) | 0; // 735bc6: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735bc8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735bcd: add esp, 0x10
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 735bd0: cmp esi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 735bd2: jge 0x736713
        pc = 0x735bd8; continue;
      case 0x735bd8:
        R.edi = (R.pop()) | 0; // 735bd8: pop edi
        R.esi = (R.pop()) | 0; // 735bd9: pop esi
        R.ebp = (R.pop()) | 0; // 735bda: pop ebp
        R.eax = (0x1) | 0; // 735bdb: mov eax, 1
        R.ebx = (R.pop()) | 0; // 735be0: pop ebx
        R.ecx = (R.pop()) | 0; // 735be1: pop ecx
        return R.ret(3); // 735be2: ret 0xc
      case 0x735be5:
        R.sub(((R.edi >>> 0) & 0xffff), 0x3c, 16); // 735be5: cmp di, 0x3c
        if (R.zf) { pc = 0x73662c; continue; } // 735be9: je 0x73662c
        pc = 0x735bef; continue;
      case 0x735bef:
        R.sub(((R.edi >>> 0) & 0xffff), 0x3d, 16); // 735bef: cmp di, 0x3d
        if (R.zf) { pc = 0x73662c; continue; } // 735bf3: je 0x73662c
        pc = 0x735bf9; continue;
      case 0x735bf9:
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 735bf9: movsx eax, di
        R.sub((R.eax >>> 0), 0x28, 32); // 735bfc: cmp eax, 0x28
        if (R.cL) { pc = 0x735d69; continue; } // 735bff: jl 0x735d69
        pc = 0x735c05; continue;
      case 0x735c05:
        R.sub((R.eax >>> 0), 0x3b, 32); // 735c05: cmp eax, 0x3b
        if (!R.cLE) { pc = 0x735d69; continue; } // 735c08: jg 0x735d69
        pc = 0x735c0e; continue;
      case 0x735c0e:
        R.edx = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 735c0e: movsx edx, byte ptr [ebx + 0x5b]
        R.push((R.edx >>> 0)); // 735c12: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735c13: call 0x90cfc0
        R.push(0x14); // 735c18: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 735c1a: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735c1c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735c21: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735c24: cmp edi, eax
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735c26: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735c29: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 735c2c: push ecx
        R.push((R.eax >>> 0)); // 735c2d: push eax
        if (R.cLE) { pc = 0x735c93; continue; } // 735c2e: jle 0x735c93
        pc = 0x735c30; continue;
      case 0x735c30:
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735c30: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735c35: movsx edx, al
        R.push((R.edx >>> 0)); // 735c38: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735c39: call 0x90cfc0
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 735c3e: mov edi, dword ptr [esp + 0x24]
        R.ebx = ((R.eax >>> 0)) | 0; // 735c42: mov ebx, eax
        R.eax = (0x14) | 0; // 735c44: mov eax, 0x14
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 735c49: sub eax, edi
        R.push((R.eax >>> 0)); // 735c4b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735c4c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735c51: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 735c54: cmp ebx, eax
        if (!R.cLE) { pc = 0x735a4c; continue; } // 735c56: jg 0x735a4c
        pc = 0x735c5c; continue;
      case 0x735c5c:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735c5c: mov esi, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735c5f: mov cl, byte ptr [esi + 0x19]
        R.push((R.ecx >>> 0)); // 735c62: push ecx
        R.push((R.esi >>> 0)); // 735c63: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735c64: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735c69: movsx edx, al
        R.push((R.edx >>> 0)); // 735c6c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735c6d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 735c72: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735c75: test eax, eax
        if (!R.zf) { pc = 0x736713; continue; } // 735c77: jne 0x736713
        pc = 0x735c7d; continue;
      case 0x735c7d:
        R.sub((R.edi >>> 0), 0xa, 32); // 735c7d: cmp edi, 0xa
        if (!R.cL) { pc = 0x736713; continue; } // 735c80: jge 0x736713
        pc = 0x735c86; continue;
      case 0x735c86:
        R.edi = (R.pop()) | 0; // 735c86: pop edi
        R.esi = (R.pop()) | 0; // 735c87: pop esi
        R.ebp = (R.pop()) | 0; // 735c88: pop ebp
        R.eax = (0x2) | 0; // 735c89: mov eax, 2
        R.ebx = (R.pop()) | 0; // 735c8e: pop ebx
        R.ecx = (R.pop()) | 0; // 735c8f: pop ecx
        return R.ret(3); // 735c90: ret 0xc
      case 0x735c93:
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735c93: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735c98: movsx edx, al
        R.push((R.edx >>> 0)); // 735c9b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735c9c: call 0x90cfc0
        R.push(0xa); // 735ca1: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 735ca3: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735ca5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735caa: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735cad: cmp edi, eax
        if (R.cLE) { pc = 0x735d2c; continue; } // 735caf: jle 0x735d2c
        pc = 0x735cb1; continue;
      case 0x735cb1:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 735cb1: mov eax, dword ptr [ebx + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735cb4: mov cl, byte ptr [eax + 0x44]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 735cb7: test cl, cl
        if (R.zf) { pc = 0x735d12; continue; } // 735cb9: je 0x735d12
        pc = 0x735cbb; continue;
      case 0x735cbb:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 735cbb: mov eax, dword ptr [ebx]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 735cbd: xor edx, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 735cbf: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 735cc2: shl ecx, 4
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 735cc5: sub ecx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 735cc7: mov eax, dword ptr [0xae2d0c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + R.eax + 0xb) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735ccc: mov dl, byte ptr [ecx + eax + 0xb]
        R.eax = (0x2) | 0; // 735cd0: mov eax, 2
        R.edx = (R.shr((R.edx >>> 0), 0x7, 32)) | 0; // 735cd5: shr edx, 7
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 735cd8: sub eax, edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 735cda: lea ecx, [eax + eax*4]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 735cdd: shl ecx, 2
        R.push((R.ecx >>> 0)); // 735ce0: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735ce1: call 0x90cfc0
        R.edi = ((R.eax >>> 0)) | 0; // 735ce6: mov edi, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 735ce8: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 735cea: mov ecx, dword ptr [0xae2d0c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 735cf0: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 735cf3: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 735cf6: sub edx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 735cf8: xor eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735cfa: mov al, byte ptr [edx + ecx + 0xa]
        R.push((R.eax >>> 0)); // 735cfe: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735cff: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735d04: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 735d07: cmp eax, edi
        if (R.cLE) { pc = 0x735d12; continue; } // 735d09: jle 0x735d12
        pc = 0x735d0b; continue;
      case 0x735d0b:
        R.eax = (0x1) | 0; // 735d0b: mov eax, 1
        pc = 0x735d14; continue; // 735d10: jmp 0x735d14
      case 0x735d12:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 735d12: xor eax, eax
        pc = 0x735d14; continue;
      case 0x735d14:
        R.push((R.eax >>> 0)); // 735d14: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735d15: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735d1a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735d1d: test eax, eax
        if (!R.zf) { pc = 0x735d2c; continue; } // 735d1f: jne 0x735d2c
        pc = 0x735d21; continue;
      case 0x735d21:
        R.sub(R.m.u32(((R.esp + 0x18) | 0) >>> 0), 0xa, 32); // 735d21: cmp dword ptr [esp + 0x18], 0xa
        if (R.cL) { pc = 0x736252; continue; } // 735d26: jl 0x736252
        pc = 0x735d2c; continue;
      case 0x735d2c:
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 735d2c: mov edx, dword ptr [ebx + 0x61]
        R.eax = (((R.m.u8(((R.edx + 0x45) | 0) >>> 0)) << 24 >> 24)) | 0; // 735d2f: movsx eax, byte ptr [edx + 0x45]
        R.push((R.eax >>> 0)); // 735d33: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735d34: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735d39: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735d3c: test eax, eax
        if (R.zf) { pc = 0x735a4c; continue; } // 735d3e: je 0x735a4c
        pc = 0x735d44; continue;
      case 0x735d44:
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 735d44: movsx ecx, byte ptr [esi + 0x59]
        R.push((R.ecx >>> 0)); // 735d48: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735d49: call 0x90cfc0
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 735d4e: mov ebx, dword ptr [esp + 0x1c]
        R.edx = (0x14) | 0; // 735d52: mov edx, 0x14
        R.edx = (R.sub((R.edx >>> 0), (R.ebx >>> 0), 32)) | 0; // 735d57: sub edx, ebx
        R.esi = ((R.eax >>> 0)) | 0; // 735d59: mov esi, eax
        R.push((R.edx >>> 0)); // 735d5b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735d5c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735d61: add esp, 8
        pc = 0x735a44; continue; // 735d64: jmp 0x735a44
      case 0x735d69:
        R.logic(((R.edi >>> 0) & 0xffff) & ((R.edi >>> 0) & 0xffff), 16); // 735d69: test di, di
        if (R.zf) { pc = 0x7364d9; continue; } // 735d6c: je 0x7364d9
        pc = 0x735d72; continue;
      case 0x735d72:
        R.sub(((R.edi >>> 0) & 0xffff), 0xd, 16); // 735d72: cmp di, 0xd
        if (R.zf) { pc = 0x7364d9; continue; } // 735d76: je 0x7364d9
        pc = 0x735d7c; continue;
      case 0x735d7c:
        R.sub(((R.edi >>> 0) & 0xffff), 0x11, 16); // 735d7c: cmp di, 0x11
        if (R.zf) { pc = 0x7364d9; continue; } // 735d80: je 0x7364d9
        pc = 0x735d86; continue;
      case 0x735d86:
        R.sub(((R.edi >>> 0) & 0xffff), 0x52, 16); // 735d86: cmp di, 0x52
        if (R.zf) { pc = 0x7364d9; continue; } // 735d8a: je 0x7364d9
        pc = 0x735d90; continue;
      case 0x735d90:
        R.sub(((R.edi >>> 0) & 0xffff), 0x23, 16); // 735d90: cmp di, 0x23
        if (R.zf) { pc = 0x7364d9; continue; } // 735d94: je 0x7364d9
        pc = 0x735d9a; continue;
      case 0x735d9a:
        R.sub(((R.edi >>> 0) & 0xffff), 0xe, 16); // 735d9a: cmp di, 0xe
        if (R.zf) { pc = 0x7364d9; continue; } // 735d9e: je 0x7364d9
        pc = 0x735da4; continue;
      case 0x735da4:
        R.sub(((R.edi >>> 0) & 0xffff), 0x2, 16); // 735da4: cmp di, 2
        if (R.zf) { pc = 0x7364d9; continue; } // 735da8: je 0x7364d9
        pc = 0x735dae; continue;
      case 0x735dae:
        R.sub(((R.edi >>> 0) & 0xffff), 0x21, 16); // 735dae: cmp di, 0x21
        if (R.zf) { pc = 0x7364d9; continue; } // 735db2: je 0x7364d9
        pc = 0x735db8; continue;
      case 0x735db8:
        R.sub(((R.edi >>> 0) & 0xffff), 0x22, 16); // 735db8: cmp di, 0x22
        if (R.zf) { pc = 0x7364d9; continue; } // 735dbc: je 0x7364d9
        pc = 0x735dc2; continue;
      case 0x735dc2:
        R.sub(((R.edi >>> 0) & 0xffff), 0x9, 16); // 735dc2: cmp di, 9
        if (R.zf) { pc = 0x7364d9; continue; } // 735dc6: je 0x7364d9
        pc = 0x735dcc; continue;
      case 0x735dcc:
        R.sub(((R.edi >>> 0) & 0xffff), 0xc, 16); // 735dcc: cmp di, 0xc
        if (R.zf) { pc = 0x7364d9; continue; } // 735dd0: je 0x7364d9
        pc = 0x735dd6; continue;
      case 0x735dd6:
        R.sub(((R.edi >>> 0) & 0xffff), 0x8, 16); // 735dd6: cmp di, 8
        if (R.zf) { pc = 0x73640c; continue; } // 735dda: je 0x73640c
        pc = 0x735de0; continue;
      case 0x735de0:
        R.sub(((R.edi >>> 0) & 0xffff), 0x25, 16); // 735de0: cmp di, 0x25
        if (R.zf) { pc = 0x73640c; continue; } // 735de4: je 0x73640c
        pc = 0x735dea; continue;
      case 0x735dea:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1, 16); // 735dea: cmp di, 1
        if (!R.zf) { pc = 0x735ea8; continue; } // 735dee: jne 0x735ea8
        pc = 0x735df4; continue;
      case 0x735df4:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735df4: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735df7: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 735dfa: push ecx
        R.push((R.eax >>> 0)); // 735dfb: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735dfc: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735e01: movsx edx, al
        R.push((R.edx >>> 0)); // 735e04: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e05: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 735e0a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735e0d: test eax, eax
        if (!R.zf) { pc = 0x735e72; continue; } // 735e0f: jne 0x735e72
        pc = 0x735e11; continue;
      case 0x735e11:
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 735e11: movsx eax, byte ptr [esi + 0x5d]
        R.push((R.eax >>> 0)); // 735e15: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e16: call 0x90cfc0
        R.push(0xa); // 735e1b: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 735e1d: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e1f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735e24: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735e27: cmp edi, eax
        if (!R.cL) { pc = 0x735e72; continue; } // 735e29: jge 0x735e72
        pc = 0x735e2b; continue;
      case 0x735e2b:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735e2b: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 735e2e: movsx edx, byte ptr [ecx + 0x1d]
        R.push((R.edx >>> 0)); // 735e32: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e33: call 0x90cfc0
        R.push(0x5); // 735e38: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 735e3a: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e3c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735e41: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735e44: cmp edi, eax
        if (!R.cL) { pc = 0x735e72; continue; } // 735e46: jge 0x735e72
        pc = 0x735e48; continue;
      case 0x735e48:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735e48: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735e4b: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 735e4e: push ecx
        R.push((R.eax >>> 0)); // 735e4f: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735e50: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735e55: movsx edx, al
        R.push((R.edx >>> 0)); // 735e58: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e59: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 735e5e: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735e61: test eax, eax
        if (!R.zf) { pc = 0x735e72; continue; } // 735e63: jne 0x735e72
        pc = 0x735e65; continue;
      case 0x735e65:
        R.edi = (R.pop()) | 0; // 735e65: pop edi
        R.esi = (R.pop()) | 0; // 735e66: pop esi
        R.ebp = (R.pop()) | 0; // 735e67: pop ebp
        R.eax = (0x2) | 0; // 735e68: mov eax, 2
        R.ebx = (R.pop()) | 0; // 735e6d: pop ebx
        R.ecx = (R.pop()) | 0; // 735e6e: pop ecx
        return R.ret(3); // 735e6f: ret 0xc
      case 0x735e72:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735e72: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735e75: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 735e78: push ecx
        R.push((R.eax >>> 0)); // 735e79: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735e7a: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735e7f: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735e82: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 735e85: movsx ecx, byte ptr [eax + 0x1d]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 735e89: movsx eax, byte ptr [esi + 0x59]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 735e8d: add edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 735e8f: add edx, eax
        R.push((R.edx >>> 0)); // 735e91: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e92: call 0x90cfc0
        R.push(0x1e); // 735e97: push 0x1e
        R.esi = ((R.eax >>> 0)) | 0; // 735e99: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735e9b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 735ea0: add esp, 0x10
        pc = 0x7362ef; continue; // 735ea3: jmp 0x7362ef
      case 0x735ea8:
        R.sub(((R.edi >>> 0) & 0xffff), 0x1e, 16); // 735ea8: cmp di, 0x1e
        if (R.zf) { pc = 0x736307; continue; } // 735eac: je 0x736307
        pc = 0x735eb2; continue;
      case 0x735eb2:
        R.sub(((R.edi >>> 0) & 0xffff), 0x20, 16); // 735eb2: cmp di, 0x20
        if (R.zf) { pc = 0x736307; continue; } // 735eb6: je 0x736307
        pc = 0x735ebc; continue;
      case 0x735ebc:
        R.sub(((R.edi >>> 0) & 0xffff), 0x63, 16); // 735ebc: cmp di, 0x63
        if (R.zf) { pc = 0x73625f; continue; } // 735ec0: je 0x73625f
        pc = 0x735ec6; continue;
      case 0x735ec6:
        R.sub(((R.edi >>> 0) & 0xffff), 0x62, 16); // 735ec6: cmp di, 0x62
        if (R.zf) { pc = 0x73625f; continue; } // 735eca: je 0x73625f
        pc = 0x735ed0; continue;
      case 0x735ed0:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5d, 16); // 735ed0: cmp di, 0x5d
        if (R.zf) { pc = 0x73625f; continue; } // 735ed4: je 0x73625f
        pc = 0x735eda; continue;
      case 0x735eda:
        R.sub(((R.edi >>> 0) & 0xffff), 0x3f, 16); // 735eda: cmp di, 0x3f
        if (R.zf) { pc = 0x73625f; continue; } // 735ede: je 0x73625f
        pc = 0x735ee4; continue;
      case 0x735ee4:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5f, 16); // 735ee4: cmp di, 0x5f
        if (R.zf) { pc = 0x73625f; continue; } // 735ee8: je 0x73625f
        pc = 0x735eee; continue;
      case 0x735eee:
        R.sub(((R.edi >>> 0) & 0xffff), 0x60, 16); // 735eee: cmp di, 0x60
        if (R.zf) { pc = 0x73625f; continue; } // 735ef2: je 0x73625f
        pc = 0x735ef8; continue;
      case 0x735ef8:
        R.sub(((R.edi >>> 0) & 0xffff), 0x43, 16); // 735ef8: cmp di, 0x43
        if (R.zf) { pc = 0x73625f; continue; } // 735efc: je 0x73625f
        pc = 0x735f02; continue;
      case 0x735f02:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5c, 16); // 735f02: cmp di, 0x5c
        if (R.zf) { pc = 0x73625f; continue; } // 735f06: je 0x73625f
        pc = 0x735f0c; continue;
      case 0x735f0c:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5a, 16); // 735f0c: cmp di, 0x5a
        if (R.zf) { pc = 0x73625f; continue; } // 735f10: je 0x73625f
        pc = 0x735f16; continue;
      case 0x735f16:
        R.sub(((R.edi >>> 0) & 0xffff), 0x44, 16); // 735f16: cmp di, 0x44
        if (R.zf) { pc = 0x73625f; continue; } // 735f1a: je 0x73625f
        pc = 0x735f20; continue;
      case 0x735f20:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5b, 16); // 735f20: cmp di, 0x5b
        if (R.zf) { pc = 0x73625f; continue; } // 735f24: je 0x73625f
        pc = 0x735f2a; continue;
      case 0x735f2a:
        R.sub(((R.edi >>> 0) & 0xffff), 0x42, 16); // 735f2a: cmp di, 0x42
        if (R.zf) { pc = 0x73625f; continue; } // 735f2e: je 0x73625f
        pc = 0x735f34; continue;
      case 0x735f34:
        R.sub(((R.edi >>> 0) & 0xffff), 0x61, 16); // 735f34: cmp di, 0x61
        if (R.zf) { pc = 0x73625f; continue; } // 735f38: je 0x73625f
        pc = 0x735f3e; continue;
      case 0x735f3e:
        R.sub(((R.edi >>> 0) & 0xffff), 0x40, 16); // 735f3e: cmp di, 0x40
        if (R.zf) { pc = 0x73625f; continue; } // 735f42: je 0x73625f
        pc = 0x735f48; continue;
      case 0x735f48:
        R.sub(((R.edi >>> 0) & 0xffff), 0x41, 16); // 735f48: cmp di, 0x41
        if (R.zf) { pc = 0x73625f; continue; } // 735f4c: je 0x73625f
        pc = 0x735f52; continue;
      case 0x735f52:
        R.sub(((R.edi >>> 0) & 0xffff), 0x3, 16); // 735f52: cmp di, 3
        if (R.zf) { pc = 0x736107; continue; } // 735f56: je 0x736107
        pc = 0x735f5c; continue;
      case 0x735f5c:
        R.sub(((R.edi >>> 0) & 0xffff), 0x4, 16); // 735f5c: cmp di, 4
        if (R.zf) { pc = 0x736107; continue; } // 735f60: je 0x736107
        pc = 0x735f66; continue;
      case 0x735f66:
        R.sub(((R.edi >>> 0) & 0xffff), 0x5, 16); // 735f66: cmp di, 5
        if (!R.zf) { pc = 0x736016; continue; } // 735f6a: jne 0x736016
        pc = 0x735f70; continue;
      case 0x735f70:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 735f70: movsx edx, byte ptr [esi + 0x59]
        R.push((R.edx >>> 0)); // 735f74: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735f75: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735f7a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735f7d: test eax, eax
        if (R.zf) { pc = 0x735fcd; continue; } // 735f7f: je 0x735fcd
        pc = 0x735f81; continue;
      case 0x735f81:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735f81: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735f84: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 735f87: push ecx
        R.push((R.eax >>> 0)); // 735f88: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735f89: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735f8e: movsx edx, al
        R.push((R.edx >>> 0)); // 735f91: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735f92: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 735f97: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735f9a: test eax, eax
        if (R.zf) { pc = 0x735fcd; continue; } // 735f9c: je 0x735fcd
        pc = 0x735f9e; continue;
      case 0x735f9e:
        R.eax = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 735f9e: movsx eax, byte ptr [ebx + 0x5b]
        R.push((R.eax >>> 0)); // 735fa2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735fa3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 735fa8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735fab: test eax, eax
        if (R.zf) { pc = 0x735fcd; continue; } // 735fad: je 0x735fcd
        pc = 0x735faf; continue;
      case 0x735faf:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 735faf: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 735fb3: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735fb4: call 0x90cfc0
        R.push(0xfffffffb); // 735fb9: push -5
        R.edi = ((R.eax >>> 0)) | 0; // 735fbb: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735fbd: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 735fc2: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 735fc5: cmp edi, eax
        if (!R.cLE) { pc = 0x735a4c; continue; } // 735fc7: jg 0x735a4c
        pc = 0x735fcd; continue;
      case 0x735fcd:
        R.esi = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 735fcd: mov esi, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 735fd0: mov dl, byte ptr [esi + 0x19]
        R.push((R.edx >>> 0)); // 735fd3: push edx
        R.push((R.esi >>> 0)); // 735fd4: push esi
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 735fd5: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 735fda: movsx eax, al
        R.push((R.eax >>> 0)); // 735fdd: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735fde: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 735fe3: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 735fe6: test eax, eax
        if (!R.zf) { pc = 0x736713; continue; } // 735fe8: jne 0x736713
        pc = 0x735fee; continue;
      case 0x735fee:
        R.ecx = (((R.m.u8(((R.ebx + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 735fee: movsx ecx, byte ptr [ebx + 0x5a]
        R.push((R.ecx >>> 0)); // 735ff2: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735ff3: call 0x90cfc0
        R.push(0xa); // 735ff8: push 0xa
        R.esi = ((R.eax >>> 0)) | 0; // 735ffa: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 735ffc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736001: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 736004: cmp esi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 736006: jge 0x736713
        pc = 0x73600c; continue;
      case 0x73600c:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73600c: mov edx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 736010: push edx
        pc = 0x736239; continue; // 736011: jmp 0x736239
      case 0x736016:
        R.sub(((R.edi >>> 0) & 0xffff), 0x6, 16); // 736016: cmp di, 6
        if (!R.zf) { pc = 0x736713; continue; } // 73601a: jne 0x736713
        pc = 0x736020; continue;
      case 0x736020:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 736020: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 736024: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736025: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73602a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73602d: test eax, eax
        if (R.zf) { pc = 0x7360a3; continue; } // 73602f: je 0x7360a3
        pc = 0x736031; continue;
      case 0x736031:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 736031: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 736034: movsx edx, byte ptr [ecx + 0x1f]
        R.push((R.edx >>> 0)); // 736038: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736039: call 0x90cfc0
        R.push(0xa); // 73603e: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 736040: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736042: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736047: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73604a: cmp edi, eax
        if (R.cLE) { pc = 0x7360a3; continue; } // 73604c: jle 0x7360a3
        pc = 0x73604e; continue;
      case 0x73604e:
        R.eax = (((R.m.u8(((R.ebx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 73604e: movsx eax, byte ptr [ebx + 0x5b]
        R.push((R.eax >>> 0)); // 736052: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736053: call 0x90cfc0
        R.push(0x5); // 736058: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 73605a: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73605c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736061: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736064: cmp edi, eax
        if (R.cLE) { pc = 0x7360a3; continue; } // 736066: jle 0x7360a3
        pc = 0x736068; continue;
      case 0x736068:
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 736068: mov ecx, dword ptr [ebx + 0x61]
        R.edx = (((R.m.u8(((R.ecx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 73606b: movsx edx, byte ptr [ecx + 0x25]
        R.push((R.edx >>> 0)); // 73606f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736070: call 0x90cfc0
        R.push(0x1e); // 736075: push 0x1e
        R.edi = ((R.eax >>> 0)) | 0; // 736077: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736079: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73607e: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736081: cmp edi, eax
        if (!R.cL) { pc = 0x7360a3; continue; } // 736083: jge 0x7360a3
        pc = 0x736085; continue;
      case 0x736085:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 736085: mov eax, dword ptr [esp + 0x18]
        R.push((R.eax >>> 0)); // 736089: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73608a: call 0x90cfc0
        R.push(0xfffffffb); // 73608f: push -5
        R.edi = ((R.eax >>> 0)) | 0; // 736091: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736093: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736098: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73609b: cmp edi, eax
        if (!R.cLE) { pc = 0x735a4c; continue; } // 73609d: jg 0x735a4c
        pc = 0x7360a3; continue;
      case 0x7360a3:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7360a3: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7360a6: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 7360a9: push ecx
        R.push((R.eax >>> 0)); // 7360aa: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7360ab: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7360b0: movsx edx, al
        R.push((R.edx >>> 0)); // 7360b3: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7360b4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7360b9: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7360bc: test eax, eax
        if (!R.zf) { pc = 0x736713; continue; } // 7360be: jne 0x736713
        pc = 0x7360c4; continue;
      case 0x7360c4:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7360c4: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1f) | 0) >>> 0)) << 24 >> 24)) | 0; // 7360c7: movsx ecx, byte ptr [eax + 0x1f]
        R.push((R.ecx >>> 0)); // 7360cb: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7360cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7360d1: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7360d4: test eax, eax
        if (!R.zf) { pc = 0x736713; continue; } // 7360d6: jne 0x736713
        pc = 0x7360dc; continue;
      case 0x7360dc:
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 7360dc: mov edx, dword ptr [ebx + 0x61]
        R.eax = (((R.m.u8(((R.edx + 0x25) | 0) >>> 0)) << 24 >> 24)) | 0; // 7360df: movsx eax, byte ptr [edx + 0x25]
        R.push((R.eax >>> 0)); // 7360e3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7360e4: call 0x90cfc0
        R.push(0x32); // 7360e9: push 0x32
        R.esi = ((R.eax >>> 0)) | 0; // 7360eb: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7360ed: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7360f2: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7360f5: cmp esi, eax
        if (R.cLE) { pc = 0x736713; continue; } // 7360f7: jle 0x736713
        pc = 0x7360fd; continue;
      case 0x7360fd:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7360fd: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ecx >>> 0)); // 736101: push ecx
        pc = 0x736239; continue; // 736102: jmp 0x736239
      case 0x736107:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 736107: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 73610a: movsx eax, byte ptr [edx + 0x14]
        R.push((R.eax >>> 0)); // 73610e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73610f: call 0x90cfc0
        R.push(0x32); // 736114: push 0x32
        R.edi = ((R.eax >>> 0)) | 0; // 736116: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736118: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73611d: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736120: cmp edi, eax
        if (R.cLE) { pc = 0x73616b; continue; } // 736122: jle 0x73616b
        pc = 0x736124; continue;
      case 0x736124:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 736124: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736127: movsx edx, byte ptr [ecx + 0x1d]
        R.push((R.edx >>> 0)); // 73612b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73612c: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 736131: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736134: test eax, eax
        if (!R.zf) { pc = 0x73616b; continue; } // 736136: jne 0x73616b
        pc = 0x736138; continue;
      case 0x736138:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 736138: mov ebp, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 73613c: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73613d: call 0x90cfc0
        R.push(0xfffffffb); // 736142: push -5
        R.edi = ((R.eax >>> 0)) | 0; // 736144: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736146: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73614b: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73614e: cmp edi, eax
        if (!R.cL) { pc = 0x73616f; continue; } // 736150: jge 0x73616f
        pc = 0x736152; continue;
      case 0x736152:
        R.push(0x1); // 736152: push 1
        R.push((R.ebx >>> 0)); // 736154: push ebx
        R.push((R.esi >>> 0)); // 736155: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 736156: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73615b: add esp, 0xc
        R.eax = (0x2) | 0; // 73615e: mov eax, 2
        R.edi = (R.pop()) | 0; // 736163: pop edi
        R.esi = (R.pop()) | 0; // 736164: pop esi
        R.ebp = (R.pop()) | 0; // 736165: pop ebp
        R.ebx = (R.pop()) | 0; // 736166: pop ebx
        R.ecx = (R.pop()) | 0; // 736167: pop ecx
        return R.ret(3); // 736168: ret 0xc
      case 0x73616b:
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 73616b: mov ebp, dword ptr [esp + 0x18]
        pc = 0x73616f; continue;
      case 0x73616f:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 73616f: mov edi, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 736173: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 736176: and al, 0xf0
        if (R.zf) { pc = 0x7361eb; continue; } // 736178: je 0x7361eb
        pc = 0x73617a; continue;
      case 0x73617a:
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 73617a: cmp al, 0x70
        if (R.zf) { pc = 0x7361eb; continue; } // 73617c: je 0x7361eb
        pc = 0x73617e; continue;
      case 0x73617e:
        R.sub(((R.eax >>> 0) & 0xff), 0x80, 8); // 73617e: cmp al, 0x80
        if (R.zf) { pc = 0x7361eb; continue; } // 736180: je 0x7361eb
        pc = 0x736182; continue;
      case 0x736182:
        R.push(0x0); // 736182: push 0
        R.push((R.ebx >>> 0)); // 736184: push ebx
        R.call(0x5444a0, { n: 2, thisEcx: false, calleeClean: false }); // 736185: call 0x5444a0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73618a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73618d: test eax, eax
        if (!R.zf) { pc = 0x7361eb; continue; } // 73618f: jne 0x7361eb
        pc = 0x736191; continue;
      case 0x736191:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 736191: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 736195: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736196: call 0x90cfc0
        R.push(0x6); // 73619b: push 6
        R.ebx = ((R.eax >>> 0)) | 0; // 73619d: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73619f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7361a4: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7361a7: cmp ebx, eax
        if (R.cLE) { pc = 0x7361eb; continue; } // 7361a9: jle 0x7361eb
        pc = 0x7361ab; continue;
      case 0x7361ab:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7361ab: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7361ae: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 7361b1: push ecx
        R.push((R.eax >>> 0)); // 7361b2: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7361b3: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7361b8: movsx edx, al
        R.push((R.edx >>> 0)); // 7361bb: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7361bc: call 0x90cfc0
        R.push(0x6); // 7361c1: push 6
        R.ebx = ((R.eax >>> 0)) | 0; // 7361c3: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7361c5: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7361ca: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7361cd: cmp ebx, eax
        if (R.cLE) { pc = 0x7361eb; continue; } // 7361cf: jle 0x7361eb
        pc = 0x7361d1; continue;
      case 0x7361d1:
        R.push((R.ebp >>> 0)); // 7361d1: push ebp
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7361d2: call 0x90cfc0
        R.push(0xfffffffb); // 7361d7: push -5
        R.ebx = ((R.eax >>> 0)) | 0; // 7361d9: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7361db: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7361e0: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7361e3: cmp ebx, eax
        if (!R.cLE) { pc = 0x735a4c; continue; } // 7361e5: jg 0x735a4c
        pc = 0x7361eb; continue;
      case 0x7361eb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7361eb: mov al, byte ptr [edi + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 7361ee: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x70, 8); // 7361f0: cmp al, 0x70
        if (R.zf) { pc = 0x7361fc; continue; } // 7361f2: je 0x7361fc
        pc = 0x7361f4; continue;
      case 0x7361f4:
        R.sub(((R.eax >>> 0) & 0xff), 0x40, 8); // 7361f4: cmp al, 0x40
        if (!R.zf) { pc = 0x736713; continue; } // 7361f6: jne 0x736713
        pc = 0x7361fc; continue;
      case 0x7361fc:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7361fc: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 736200: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736201: call 0x90cfc0
        R.push(0x5); // 736206: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 736208: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73620a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73620f: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736212: cmp edi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 736214: jge 0x736713
        pc = 0x73621a; continue;
      case 0x73621a:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 73621a: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 73621e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73621f: call 0x90cfc0
        R.push(0x5); // 736224: push 5
        R.esi = ((R.eax >>> 0)) | 0; // 736226: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736228: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73622d: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 736230: cmp esi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 736232: jge 0x736713
        pc = 0x736238; continue;
      case 0x736238:
        R.push((R.ebp >>> 0)); // 736238: push ebp
        pc = 0x736239; continue;
      case 0x736239:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736239: call 0x90cfc0
        R.push(0xfffffffb); // 73623e: push -5
        R.esi = ((R.eax >>> 0)) | 0; // 736240: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736242: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736247: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 73624a: cmp esi, eax
        if (!R.cL) { pc = 0x736713; continue; } // 73624c: jge 0x736713
        pc = 0x736252; continue;
      case 0x736252:
        R.edi = (R.pop()) | 0; // 736252: pop edi
        R.esi = (R.pop()) | 0; // 736253: pop esi
        R.ebp = (R.pop()) | 0; // 736254: pop ebp
        R.eax = (0x2) | 0; // 736255: mov eax, 2
        R.ebx = (R.pop()) | 0; // 73625a: pop ebx
        R.ecx = (R.pop()) | 0; // 73625b: pop ecx
        return R.ret(3); // 73625c: ret 0xc
      case 0x73625f:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 73625f: xor edi, edi
        R.eax = (R.sub((R.eax >>> 0), 0x5d, 32)) | 0; // 736261: sub eax, 0x5d
        if (R.zf) { pc = 0x73627c; continue; } // 736264: je 0x73627c
        pc = 0x736266; continue;
      case 0x736266:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 736266: sub eax, 4
        if (R.zf) { pc = 0x736275; continue; } // 736269: je 0x736275
        pc = 0x73626b; continue;
      case 0x73626b:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 73626b: dec eax
        if (!R.zf) { pc = 0x736281; continue; } // 73626c: jne 0x736281
        pc = 0x73626e; continue;
      case 0x73626e:
        R.edi = (0xfffffff9) | 0; // 73626e: mov edi, 0xfffffff9
        pc = 0x736281; continue; // 736273: jmp 0x736281
      case 0x736275:
        R.edi = (0xa) | 0; // 736275: mov edi, 0xa
        pc = 0x736281; continue; // 73627a: jmp 0x736281
      case 0x73627c:
        R.edi = (0x5) | 0; // 73627c: mov edi, 5
        pc = 0x736281; continue;
      case 0x736281:
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 736281: movsx edx, byte ptr [esi + 0x5a]
        R.push((R.edx >>> 0)); // 736285: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736286: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73628b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73628e: test eax, eax
        if (!R.zf) { pc = 0x7362a7; continue; } // 736290: jne 0x7362a7
        pc = 0x736292; continue;
      case 0x736292:
        R.push(0xa); // 736292: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736294: call 0x90cfc0
        R.push(0xa); // 736299: push 0xa
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 73629b: add edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73629d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7362a2: add esp, 8
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 7362a5: sub edi, eax
        pc = 0x7362a7; continue;
      case 0x7362a7:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7362a7: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 7362aa: movsx ecx, byte ptr [eax + 0x14]
        R.push((R.ecx >>> 0)); // 7362ae: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7362af: call 0x90cfc0
        R.edx = (0xf) | 0; // 7362b4: mov edx, 0xf
        R.ebx = ((R.eax >>> 0)) | 0; // 7362b9: mov ebx, eax
        R.edx = (R.sub((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 7362bb: sub edx, edi
        R.push((R.edx >>> 0)); // 7362bd: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7362be: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7362c3: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7362c6: cmp ebx, eax
        if (R.cLE) { pc = 0x7362d7; continue; } // 7362c8: jle 0x7362d7
        pc = 0x7362ca; continue;
      case 0x7362ca:
        R.edi = (R.pop()) | 0; // 7362ca: pop edi
        R.esi = (R.pop()) | 0; // 7362cb: pop esi
        R.ebp = (R.pop()) | 0; // 7362cc: pop ebp
        R.eax = (0x2) | 0; // 7362cd: mov eax, 2
        R.ebx = (R.pop()) | 0; // 7362d2: pop ebx
        R.ecx = (R.pop()) | 0; // 7362d3: pop ecx
        return R.ret(3); // 7362d4: ret 0xc
      case 0x7362d7:
        R.eax = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 7362d7: movsx eax, byte ptr [esi + 0x57]
        R.push((R.eax >>> 0)); // 7362db: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7362dc: call 0x90cfc0
        R.edi = (R.add((R.edi >>> 0), 0xf, 32)) | 0; // 7362e1: add edi, 0xf
        R.esi = ((R.eax >>> 0)) | 0; // 7362e4: mov esi, eax
        R.push((R.edi >>> 0)); // 7362e6: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7362e7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7362ec: add esp, 8
        pc = 0x7362ef; continue;
      case 0x7362ef:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7362ef: xor ecx, ecx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7362f1: cmp esi, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7362f3: setle cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7362f6: dec ecx
        R.edi = (R.pop()) | 0; // 7362f7: pop edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffffe, 32)) | 0; // 7362f8: and ecx, 0xfffffffe
        R.esi = (R.pop()) | 0; // 7362fb: pop esi
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 7362fc: add ecx, 3
        R.ebp = (R.pop()) | 0; // 7362ff: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 736300: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 736302: pop ebx
        R.ecx = (R.pop()) | 0; // 736303: pop ecx
        return R.ret(3); // 736304: ret 0xc
      case 0x736307:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736307: movsx edx, byte ptr [esi + 0x5d]
        R.push((R.edx >>> 0)); // 73630b: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73630c: call 0x90cfc0
        R.push(0x14); // 736311: push 0x14
        R.edi = ((R.eax >>> 0)) | 0; // 736313: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736315: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73631a: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73631d: cmp edi, eax
        if (!R.cL) { pc = 0x73634b; continue; } // 73631f: jge 0x73634b
        pc = 0x736321; continue;
      case 0x736321:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 736321: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736324: movsx ecx, byte ptr [eax + 0x1d]
        R.push((R.ecx >>> 0)); // 736328: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736329: call 0x90cfc0
        R.push(0xf); // 73632e: push 0xf
        R.edi = ((R.eax >>> 0)) | 0; // 736330: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736332: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736337: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73633a: cmp edi, eax
        if (!R.cL) { pc = 0x73634b; continue; } // 73633c: jge 0x73634b
        pc = 0x73633e; continue;
      case 0x73633e:
        R.edi = (R.pop()) | 0; // 73633e: pop edi
        R.esi = (R.pop()) | 0; // 73633f: pop esi
        R.ebp = (R.pop()) | 0; // 736340: pop ebp
        R.eax = (0x2) | 0; // 736341: mov eax, 2
        R.ebx = (R.pop()) | 0; // 736346: pop ebx
        R.ecx = (R.pop()) | 0; // 736347: pop ecx
        return R.ret(3); // 736348: ret 0xc
      case 0x73634b:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73634b: mov edx, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 73634e: movsx ecx, byte ptr [esi + 0x59]
        R.eax = (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736352: movsx eax, byte ptr [edx + 0x1d]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 736356: add eax, ecx
        R.push((R.eax >>> 0)); // 736358: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736359: call 0x90cfc0
        R.push(0x96); // 73635e: push 0x96
        R.edi = ((R.eax >>> 0)) | 0; // 736363: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736365: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73636a: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73636d: cmp edi, eax
        if (R.cLE) { pc = 0x7363be; continue; } // 73636f: jle 0x7363be
        pc = 0x736371; continue;
      case 0x736371:
        R.eax = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 736371: mov eax, dword ptr [ebx + 0x61]
        R.edx = (((R.m.u16(((R.ebp + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 736374: movsx edx, word ptr [ebp + 0x80]
        R.ecx = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 73637b: movsx ecx, word ptr [eax + 0xb]
        R.edx = (R.add((R.edx >>> 0), 0x1f4, 32)) | 0; // 73637f: add edx, 0x1f4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 736385: cmp ecx, edx
        if (R.cLE) { pc = 0x735b03; continue; } // 736387: jle 0x735b03
        pc = 0x73638d; continue;
      case 0x73638d:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73638d: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 736390: movsx eax, byte ptr [edx + 0x14]
        R.push((R.eax >>> 0)); // 736394: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736395: call 0x90cfc0
        R.push(0x5); // 73639a: push 5
        R.esi = ((R.eax >>> 0)) | 0; // 73639c: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73639e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7363a3: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7363a6: xor ecx, ecx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7363a8: cmp esi, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 7363aa: setge cl
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 7363ad: dec ecx
        R.edi = (R.pop()) | 0; // 7363ae: pop edi
        R.ecx = (R.logic((R.ecx >>> 0) & 0xfffffffe, 32)) | 0; // 7363af: and ecx, 0xfffffffe
        R.esi = (R.pop()) | 0; // 7363b2: pop esi
        R.ecx = (R.add((R.ecx >>> 0), 0x3, 32)) | 0; // 7363b3: add ecx, 3
        R.ebp = (R.pop()) | 0; // 7363b6: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 7363b7: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 7363b9: pop ebx
        R.ecx = (R.pop()) | 0; // 7363ba: pop ecx
        return R.ret(3); // 7363bb: ret 0xc
      case 0x7363be:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7363be: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 7363c1: movsx eax, byte ptr [edx + 0x14]
        R.push((R.eax >>> 0)); // 7363c5: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7363c6: call 0x90cfc0
        R.push(0x5); // 7363cb: push 5
        R.edi = ((R.eax >>> 0)) | 0; // 7363cd: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7363cf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7363d4: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 7363d7: cmp edi, eax
        if (R.cL) { pc = 0x735a4c; continue; } // 7363d9: jl 0x735a4c
        pc = 0x7363df; continue;
      case 0x7363df:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7363df: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 7363e2: movsx edx, byte ptr [ecx + 0x14]
        R.push((R.edx >>> 0)); // 7363e6: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7363e7: call 0x90cfc0
        R.push(0x14); // 7363ec: push 0x14
        R.esi = ((R.eax >>> 0)) | 0; // 7363ee: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7363f0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7363f5: add esp, 8
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7363f8: xor ecx, ecx
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7363fa: cmp esi, eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 7363fc: setle cl
        R.edi = (R.pop()) | 0; // 7363ff: pop edi
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 736400: add ecx, 2
        R.esi = (R.pop()) | 0; // 736403: pop esi
        R.ebp = (R.pop()) | 0; // 736404: pop ebp
        R.eax = ((R.ecx >>> 0)) | 0; // 736405: mov eax, ecx
        R.ebx = (R.pop()) | 0; // 736407: pop ebx
        R.ecx = (R.pop()) | 0; // 736408: pop ecx
        return R.ret(3); // 736409: ret 0xc
      case 0x73640c:
        R.edx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73640c: mov edx, dword ptr [esi + 0x69]
        R.eax = (((R.m.u8(((R.edx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 73640f: movsx eax, byte ptr [edx + 0x1d]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 736413: shl eax, 1
        R.push((R.eax >>> 0)); // 736415: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736416: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73641b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73641e: test eax, eax
        if (!R.zf) { pc = 0x73642e; continue; } // 736420: jne 0x73642e
        pc = 0x736422; continue;
      case 0x736422:
        R.push(0x1); // 736422: push 1
        R.push((R.ebx >>> 0)); // 736424: push ebx
        R.push((R.esi >>> 0)); // 736425: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 736426: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73642b: add esp, 0xc
        pc = 0x73642e; continue;
      case 0x73642e:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73642e: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 736431: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 736434: push ecx
        R.push((R.eax >>> 0)); // 736435: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 736436: call 0x544410
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73643b: add esp, 8
        R.sub(((R.eax >>> 0) & 0xff), 0xa, 8); // 73643e: cmp al, 0xa
        if (!R.cL) { pc = 0x7364a3; continue; } // 736440: jge 0x7364a3
        pc = 0x736442; continue;
      case 0x736442:
        R.edx = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736442: movsx edx, byte ptr [esi + 0x5d]
        R.push((R.edx >>> 0)); // 736446: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736447: call 0x90cfc0
        R.push(0xa); // 73644c: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 73644e: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736450: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736455: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736458: cmp edi, eax
        if (!R.cL) { pc = 0x7364a3; continue; } // 73645a: jge 0x7364a3
        pc = 0x73645c; continue;
      case 0x73645c:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73645c: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 73645f: movsx ecx, byte ptr [eax + 0x1d]
        R.push((R.ecx >>> 0)); // 736463: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736464: call 0x90cfc0
        R.push(0xa); // 736469: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 73646b: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73646d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736472: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 736475: cmp edi, eax
        if (!R.cL) { pc = 0x7364a3; continue; } // 736477: jge 0x7364a3
        pc = 0x736479; continue;
      case 0x736479:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 736479: mov eax, dword ptr [esi + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73647c: mov dl, byte ptr [eax + 0x19]
        R.push((R.edx >>> 0)); // 73647f: push edx
        R.push((R.eax >>> 0)); // 736480: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 736481: call 0x544410
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 736486: movsx eax, al
        R.push((R.eax >>> 0)); // 736489: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73648a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 73648f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736492: test eax, eax
        if (!R.zf) { pc = 0x7364a3; continue; } // 736494: jne 0x7364a3
        pc = 0x736496; continue;
      case 0x736496:
        R.edi = (R.pop()) | 0; // 736496: pop edi
        R.esi = (R.pop()) | 0; // 736497: pop esi
        R.ebp = (R.pop()) | 0; // 736498: pop ebp
        R.eax = (0x2) | 0; // 736499: mov eax, 2
        R.ebx = (R.pop()) | 0; // 73649e: pop ebx
        R.ecx = (R.pop()) | 0; // 73649f: pop ecx
        return R.ret(3); // 7364a0: ret 0xc
      case 0x7364a3:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7364a3: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7364a6: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 7364a9: push ecx
        R.push((R.eax >>> 0)); // 7364aa: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7364ab: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7364b0: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7364b3: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7364b6: movsx ecx, byte ptr [eax + 0x1d]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7364ba: movsx eax, byte ptr [esi + 0x59]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7364be: add edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7364c0: add edx, eax
        R.push((R.edx >>> 0)); // 7364c2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7364c3: call 0x90cfc0
        R.push(0x24); // 7364c8: push 0x24
        R.esi = ((R.eax >>> 0)) | 0; // 7364ca: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7364cc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7364d1: add esp, 0x10
        pc = 0x7362ef; continue; // 7364d4: jmp 0x7362ef
      case 0x7364d9:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7364d9: mov edx, dword ptr [esp + 0x1c]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7364dd: mov al, byte ptr [edx + 0x4f]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf0, 8)) & 0xff) << 0)) | 0; // 7364e0: and al, 0xf0
        R.sub(((R.eax >>> 0) & 0xff), 0x30, 8); // 7364e2: cmp al, 0x30
        if (R.zf) { pc = 0x7364ee; continue; } // 7364e4: je 0x7364ee
        pc = 0x7364e6; continue;
      case 0x7364e6:
        R.sub(((R.eax >>> 0) & 0xff), 0x10, 8); // 7364e6: cmp al, 0x10
        if (R.zf) { pc = 0x7364ee; continue; } // 7364e8: je 0x7364ee
        pc = 0x7364ea; continue;
      case 0x7364ea:
        R.sub(((R.eax >>> 0) & 0xff), 0x20, 8); // 7364ea: cmp al, 0x20
        if (!R.zf) { pc = 0x736529; continue; } // 7364ec: jne 0x736529
        pc = 0x7364ee; continue;
      case 0x7364ee:
        R.eax = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7364ee: mov eax, dword ptr [0xde1f54]
        R.push(0x0); // 7364f3: push 0
        R.push(0x0); // 7364f5: push 0
        R.push((R.ebx >>> 0)); // 7364f7: push ebx
        R.ecx = (R.m.u32(((R.eax + 0x856) | 0) >>> 0)) | 0; // 7364f8: mov ecx, dword ptr [eax + 0x856]
        R.push((R.ebp >>> 0)); // 7364fe: push ebp
        R.call(0x849ce0, { n: 4, thisEcx: true, calleeClean: true }); // 7364ff: call 0x849ce0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736504: test eax, eax
        if (R.zf) { pc = 0x736529; continue; } // 736506: je 0x736529
        pc = 0x736508; continue;
      case 0x736508:
        R.ecx = (R.m.u32(((R.eax + 0xf) | 0) >>> 0)) | 0; // 736508: mov ecx, dword ptr [eax + 0xf]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 73650b: mov eax, dword ptr [ebx]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 73650d: cmp ecx, eax
        if (!R.zf) { pc = 0x736529; continue; } // 73650f: jne 0x736529
        pc = 0x736511; continue;
      case 0x736511:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 736511: mov edi, dword ptr [esp + 0x18]
        R.sub((R.edi >>> 0), 0xfffffff6, 32); // 736515: cmp edi, -0xa
        if (R.cLE) { pc = 0x73652d; continue; } // 736518: jle 0x73652d
        pc = 0x73651a; continue;
      case 0x73651a:
        R.edx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 73651a: movsx edx, byte ptr [esi + 0x59]
        R.push((R.edx >>> 0)); // 73651e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73651f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 736524: add esp, 4
        pc = 0x73652d; continue; // 736527: jmp 0x73652d
      case 0x736529:
        R.edi = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 736529: mov edi, dword ptr [esp + 0x18]
        pc = 0x73652d; continue;
      case 0x73652d:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73652d: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 736530: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 736533: push ecx
        R.push((R.eax >>> 0)); // 736534: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 736535: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 73653a: movsx edx, al
        R.push((R.edx >>> 0)); // 73653d: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73653e: call 0x90cfc0
        R.push(0xa); // 736543: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 736545: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736547: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 73654c: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 73654f: cmp ebx, eax
        if (!R.cL) { pc = 0x7365c7; continue; } // 736551: jge 0x7365c7
        pc = 0x736553; continue;
      case 0x736553:
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736553: movsx eax, byte ptr [esi + 0x5d]
        R.push((R.eax >>> 0)); // 736557: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736558: call 0x90cfc0
        R.push(0xa); // 73655d: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 73655f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736561: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736566: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 736569: cmp ebx, eax
        if (!R.cL) { pc = 0x7365c7; continue; } // 73656b: jge 0x7365c7
        pc = 0x73656d; continue;
      case 0x73656d:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73656d: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736570: movsx edx, byte ptr [ecx + 0x1d]
        R.push((R.edx >>> 0)); // 736574: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736575: call 0x90cfc0
        R.push(0xa); // 73657a: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 73657c: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73657e: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736583: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 736586: cmp ebx, eax
        if (!R.cL) { pc = 0x7365c7; continue; } // 736588: jge 0x7365c7
        pc = 0x73658a; continue;
      case 0x73658a:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 73658a: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 73658e: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73658f: call 0x90cfc0
        R.push(0xa); // 736594: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 736596: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736598: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73659d: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7365a0: cmp ebx, eax
        if (!R.cL) { pc = 0x7365c7; continue; } // 7365a2: jge 0x7365c7
        pc = 0x7365a4; continue;
      case 0x7365a4:
        R.push((R.edi >>> 0)); // 7365a4: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7365a5: call 0x90cfc0
        R.push(0xfffffffb); // 7365aa: push -5
        R.ebx = ((R.eax >>> 0)) | 0; // 7365ac: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7365ae: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7365b3: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 7365b6: cmp ebx, eax
        if (!R.cL) { pc = 0x7365c7; continue; } // 7365b8: jge 0x7365c7
        pc = 0x7365ba; continue;
      case 0x7365ba:
        R.edi = (R.pop()) | 0; // 7365ba: pop edi
        R.esi = (R.pop()) | 0; // 7365bb: pop esi
        R.ebp = (R.pop()) | 0; // 7365bc: pop ebp
        R.eax = (0x2) | 0; // 7365bd: mov eax, 2
        R.ebx = (R.pop()) | 0; // 7365c2: pop ebx
        R.ecx = (R.pop()) | 0; // 7365c3: pop ecx
        return R.ret(3); // 7365c4: ret 0xc
      case 0x7365c7:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7365c7: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7365ca: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 7365cd: push ecx
        R.push((R.eax >>> 0)); // 7365ce: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 7365cf: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7365d4: movsx edx, al
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7365d7: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7365da: movsx ecx, byte ptr [eax + 0x1d]
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 7365de: movsx eax, byte ptr [esi + 0x59]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7365e2: add edx, ecx
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 7365e4: add edx, eax
        R.push((R.edx >>> 0)); // 7365e6: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7365e7: call 0x90cfc0
        R.push(0x24); // 7365ec: push 0x24
        R.esi = ((R.eax >>> 0)) | 0; // 7365ee: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7365f0: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7365f5: add esp, 0x10
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 7365f8: cmp esi, eax
        if (R.cLE) { pc = 0x736713; continue; } // 7365fa: jle 0x736713
        pc = 0x736600; continue;
      case 0x736600:
        R.push((R.edi >>> 0)); // 736600: push edi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736601: call 0x90cfc0
        R.push(0xfffffffb); // 736606: push -5
        R.esi = ((R.eax >>> 0)) | 0; // 736608: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73660a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73660f: add esp, 8
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 736612: cmp esi, eax
        R.eax = (0x1) | 0; // 736614: mov eax, 1
        if (!R.cLE) { pc = 0x736718; continue; } // 736619: jg 0x736718
        pc = 0x73661f; continue;
      case 0x73661f:
        R.edi = (R.pop()) | 0; // 73661f: pop edi
        R.esi = (R.pop()) | 0; // 736620: pop esi
        R.ebp = (R.pop()) | 0; // 736621: pop ebp
        R.eax = (0x3) | 0; // 736622: mov eax, 3
        R.ebx = (R.pop()) | 0; // 736627: pop ebx
        R.ecx = (R.pop()) | 0; // 736628: pop ecx
        return R.ret(3); // 736629: ret 0xc
      case 0x73662c:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 73662c: mov eax, dword ptr [esi + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 73662f: mov cl, byte ptr [eax + 0x1b]
        R.push((R.ecx >>> 0)); // 736632: push ecx
        R.push((R.eax >>> 0)); // 736633: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 736634: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 736639: movsx edx, al
        R.push((R.edx >>> 0)); // 73663c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73663d: call 0x90cfc0
        R.push(0x17); // 736642: push 0x17
        R.edi = ((R.eax >>> 0)) | 0; // 736644: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736646: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 73664b: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73664e: cmp edi, eax
        if (R.cLE) { pc = 0x736673; continue; } // 736650: jle 0x736673
        pc = 0x736652; continue;
      case 0x736652:
        R.eax = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 736652: mov eax, dword ptr [esi + 0x69]
        R.ecx = (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 736655: movsx ecx, byte ptr [eax + 0x1d]
        R.push((R.ecx >>> 0)); // 736659: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73665a: call 0x90cfc0
        R.push(0xa); // 73665f: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 736661: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736663: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 736668: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73666b: cmp edi, eax
        if (R.cL) { pc = 0x736252; continue; } // 73666d: jl 0x736252
        pc = 0x736673; continue;
      case 0x736673:
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 736673: movsx edx, byte ptr [esi + 0x5a]
        R.push((R.edx >>> 0)); // 736677: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736678: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 73667d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 736680: test eax, eax
        if (R.zf) { pc = 0x735a4c; continue; } // 736682: je 0x735a4c
        pc = 0x736688; continue;
      case 0x736688:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 736688: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 73668c: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 73668d: call 0x90cfc0
        R.push(0x28); // 736692: push 0x28
        R.edi = ((R.eax >>> 0)) | 0; // 736694: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736696: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 73669b: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 73669e: cmp edi, eax
        if (!R.cLE) { pc = 0x735a4c; continue; } // 7366a0: jg 0x735a4c
        pc = 0x7366a6; continue;
      case 0x7366a6:
        R.ecx = (R.m.u32(((R.esi + 0x69) | 0) >>> 0)) | 0; // 7366a6: mov ecx, dword ptr [esi + 0x69]
        R.edx = (((R.m.u8(((R.ecx + 0x1d) | 0) >>> 0)) << 24 >> 24)) | 0; // 7366a9: movsx edx, byte ptr [ecx + 0x1d]
        R.push((R.edx >>> 0)); // 7366ad: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7366ae: call 0x90cfc0
        R.push(0x32); // 7366b3: push 0x32
        R.esi = ((R.eax >>> 0)) | 0; // 7366b5: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7366b7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7366bc: add esp, 8
        pc = 0x735a44; continue; // 7366bf: jmp 0x735a44
      case 0x7366c4:
        R.push((R.ebp >>> 0)); // 7366c4: push ebp
        R.push((R.ebx >>> 0)); // 7366c5: push ebx
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 7366c6: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7366cb: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7366ce: test eax, eax
        if (!R.zf) { pc = 0x736252; continue; } // 7366d0: jne 0x736252
        pc = 0x7366d6; continue;
      case 0x7366d6:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7366d6: mov esi, dword ptr [esp + 0x1c]
        R.push(0x64); // 7366da: push 0x64
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esi + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7366dc: mov bl, byte ptr [esi + 0x3d]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7366df: call 0x90cfc0
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7366e4: movsx ecx, bl
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7366e7: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7366ea: cmp ecx, eax
        if (R.cLE) { pc = 0x736713; continue; } // 7366ec: jle 0x736713
        pc = 0x7366ee; continue;
      case 0x7366ee:
        R.ecx = ((R.esi >>> 0)) | 0; // 7366ee: mov ecx, esi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 7366f0: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7366f5: test eax, eax
        if (!R.zf) { pc = 0x736713; continue; } // 7366f7: jne 0x736713
        pc = 0x7366f9; continue;
      case 0x7366f9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7366f9: mov al, byte ptr [esi + 0x49]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7366fc: test al, al
        if (!R.zf) { pc = 0x736713; continue; } // 7366fe: jne 0x736713
        pc = 0x736700; continue;
      case 0x736700:
        R.push(0x3); // 736700: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 736702: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 736707: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 73670a: test eax, eax
        R.eax = (0x1) | 0; // 73670c: mov eax, 1
        if (!R.zf) { pc = 0x736718; continue; } // 736711: jne 0x736718
        pc = 0x736713; continue;
      case 0x736713:
        R.eax = (0x3) | 0; // 736713: mov eax, 3
        pc = 0x736718; continue;
      case 0x736718:
        R.edi = (R.pop()) | 0; // 736718: pop edi
        R.esi = (R.pop()) | 0; // 736719: pop esi
        R.ebp = (R.pop()) | 0; // 73671a: pop ebp
        R.ebx = (R.pop()) | 0; // 73671b: pop ebx
        R.ecx = (R.pop()) | 0; // 73671c: pop ecx
        return R.ret(3); // 73671d: ret 0xc
      default: throw new Error(`f_735870: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
