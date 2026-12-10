// 0x5c5820 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 51c800=1tc, 5c5310=1tc, 5c6350=2c, 5c6b70=3c, 5e8290=9, 600a50=5, 765bf0=6tc, 766500=11tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c5820(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c5820;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c5820:
        R.push(0xffffffff); // 5c5820: push -1
        R.push(0x95a097); // 5c5822: push 0x95a097
        R.eax = (0) | 0; // 5c5827: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5c582d: push eax
        /* fs */ // 5c582e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x424, 32)) | 0; // 5c5835: sub esp, 0x424
        R.push((R.ebx >>> 0)); // 5c583b: push ebx
        R.push((R.ebp >>> 0)); // 5c583c: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x43c) | 0) >>> 0)) | 0; // 5c583d: mov ebp, dword ptr [esp + 0x43c]
        R.push((R.esi >>> 0)); // 5c5844: push esi
        R.push((R.edi >>> 0)); // 5c5845: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c5846: xor edi, edi
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c5848: mov eax, dword ptr [ebp]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 5c584b: mov dword ptr [esp + 0x18], ecx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5c584f: mov dword ptr [esp + 0x14], eax
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5c5853: mov byte ptr [esp + 0x13], 0
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 5c5858: mov eax, dword ptr [eax + 0x53]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c585b: cmp eax, edi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5c585d: mov dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 0x5c586c; continue; } // 5c5861: je 0x5c586c
        pc = 0x5c5863; continue;
      case 0x5c5863:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5c5863: mov eax, dword ptr [eax + 0x71]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 5c5866: mov dword ptr [esp + 0x1c], eax
        pc = 0x5c5870; continue; // 5c586a: jmp 0x5c5870
      case 0x5c586c:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edi >>> 0)); // 5c586c: mov dword ptr [esp + 0x1c], edi
        pc = 0x5c5870; continue;
      case 0x5c5870:
        R.sub(R.m.u16(((R.ebp + 0x13) | 0) >>> 0), 0x1, 16); // 5c5870: cmp word ptr [ebp + 0x13], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c5875: mov bl, 1
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c5877: mov byte ptr [esp + 0x20], bl
        if (R.cLE) { pc = 0x5c5b1a; continue; } // 5c587b: jle 0x5c5b1a
        pc = 0x5c5881; continue;
      case 0x5c5881:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5881: movsx esi, bl
        R.eax = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5884: mov eax, dword ptr [ebp + esi*4 + 0x15]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5888: cmp eax, edi
        if (R.zf) { pc = 0x5c5af5; continue; } // 5c588a: je 0x5c5af5
        pc = 0x5c5890; continue;
      case 0x5c5890:
        R.sub(R.m.u8(((R.esi + R.ebp + 0x25) | 0) >>> 0), 0x1, 8); // 5c5890: cmp byte ptr [esi + ebp + 0x25], 1
        if (!R.zf) { pc = 0x5c5af5; continue; } // 5c5895: jne 0x5c5af5
        pc = 0x5c589b; continue;
      case 0x5c589b:
        R.push((R.edi >>> 0)); // 5c589b: push edi
        R.push((R.edi >>> 0)); // 5c589c: push edi
        R.push(0x1); // 5c589d: push 1
        R.push((R.edi >>> 0)); // 5c589f: push edi
        R.push((R.eax >>> 0)); // 5c58a0: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c58a1: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c58a6: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c58a9: test eax, eax
        if (R.zf) { pc = 0x5c58c0; continue; } // 5c58ab: je 0x5c58c0
        pc = 0x5c58ad; continue;
      case 0x5c58ad:
        R.ecx = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 5c58ad: mov ecx, dword ptr [esp + 0x44c]
        R.eax = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c58b4: mov eax, dword ptr [ebp + esi*4 + 0x15]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c58b8: cmp eax, ecx
        if (!R.zf) { pc = 0x5c5b06; continue; } // 5c58ba: jne 0x5c5b06
        pc = 0x5c58c0; continue;
      case 0x5c58c0:
        R.edx = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c58c0: mov edx, dword ptr [ebp + esi*4 + 0x15]
        R.push((R.edi >>> 0)); // 5c58c4: push edi
        R.push((R.edi >>> 0)); // 5c58c5: push edi
        R.push(0x1); // 5c58c6: push 1
        R.push((R.edi >>> 0)); // 5c58c8: push edi
        R.push((R.edx >>> 0)); // 5c58c9: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c58ca: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c58cf: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c58d2: test eax, eax
        if (!R.zf) { pc = 0x5c58f2; continue; } // 5c58d4: jne 0x5c58f2
        pc = 0x5c58d6; continue;
      case 0x5c58d6:
        R.sub(R.m.u32(((R.esp + 0x448) | 0) >>> 0), (R.edi >>> 0), 32); // 5c58d6: cmp dword ptr [esp + 0x448], edi
        if (!R.zf) { pc = 0x5c58f2; continue; } // 5c58dd: jne 0x5c58f2
        pc = 0x5c58df; continue;
      case 0x5c58df:
        R.eax = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 5c58df: mov eax, dword ptr [esp + 0x44c]
        R.ecx = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c58e6: mov ecx, dword ptr [ebp + esi*4 + 0x15]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5c58ea: cmp ecx, eax
        if (!R.zf) { pc = 0x5c5b06; continue; } // 5c58ec: jne 0x5c5b06
        pc = 0x5c58f2; continue;
      case 0x5c58f2:
        R.eax = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c58f2: mov eax, dword ptr [ebp + esi*4 + 0x15]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c58f6: mov dl, byte ptr [ebp + 0xc]
        R.push((R.edx >>> 0)); // 5c58f9: push edx
        R.push((R.eax >>> 0)); // 5c58fa: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c58fb: mov ecx, dword ptr [eax]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5c58fd: mov dword ptr [esp + 0x2c], ecx
        R.ecx = (((R.ebp + 0x4) | 0)) | 0; // 5c5901: lea ecx, [ebp + 4]
        R.push((R.ecx >>> 0)); // 5c5904: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c5905: mov ecx, dword ptr [esp + 0x24]
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c5909: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c590e: test eax, eax
        if (!R.zf) { pc = 0x5c5921; continue; } // 5c5910: jne 0x5c5921
        pc = 0x5c5912; continue;
      case 0x5c5912:
        R.m.w32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0, (R.edi >>> 0)); // 5c5912: mov dword ptr [ebp + esi*4 + 0x15], edi
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5c5916: mov bl, 4
        R.m.w8(((R.esi + R.ebp + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c5918: mov byte ptr [esi + ebp + 0x25], al
        pc = 0x5c5a21; continue; // 5c591c: jmp 0x5c5a21
      case 0x5c5921:
        R.edi = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5921: mov edi, dword ptr [ebp + esi*4 + 0x15]
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 5c5925: xor edx, edx
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 5c5927: mov eax, dword ptr [edi + 0x53]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c592a: cmp eax, edx
        if (R.zf) { pc = 0x5c5a14; continue; } // 5c592c: je 0x5c5a14
        pc = 0x5c5932; continue;
      case 0x5c5932:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c5932: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 5c5936: mov ecx, dword ptr [ecx + 0x53]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5c5939: cmp ecx, edx
        if (R.zf) { pc = 0x5c5a14; continue; } // 5c593b: je 0x5c5a14
        pc = 0x5c5941; continue;
      case 0x5c5941:
        R.fpush(1.65); // 5c5941: fld qword ptr [0x96af20]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5c5947: cmp eax, ecx
        if (R.zf) { pc = 0x5c5953; continue; } // 5c5949: je 0x5c5953
        pc = 0x5c594b; continue;
      case 0x5c594b:
        R.fpop(); // 5c594b: fstp st(0)
        R.fpush(1.5262499999999999); // 5c594d: fld qword ptr [0x96af18]
        pc = 0x5c5953; continue;
      case 0x5c5953:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.eax + 0x76) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5953: mov bl, byte ptr [eax + 0x76]
        R.sub(((R.ebx >>> 0) & 0xff), R.m.u8(((R.ecx + 0x76) | 0) >>> 0), 8); // 5c5956: cmp bl, byte ptr [ecx + 0x76]
        if (R.zf) { pc = 0x5c5961; continue; } // 5c5959: je 0x5c5961
        pc = 0x5c595b; continue;
      case 0x5c595b:
        R.st[0] = R.st[0] * 0.85; // 5c595b: fmul qword ptr [0x969520]
        pc = 0x5c5961; continue;
      case 0x5c5961:
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 5c5961: mov eax, dword ptr [eax + 0x71]
        R.ebx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 5c5964: mov ebx, dword ptr [ecx + 0x71]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5c5967: cmp eax, ebx
        if (R.zf) { pc = 0x5c5971; continue; } // 5c5969: je 0x5c5971
        pc = 0x5c596b; continue;
      case 0x5c596b:
        R.st[0] = R.st[0] * 0.85; // 5c596b: fmul qword ptr [0x969520]
        pc = 0x5c5971; continue;
      case 0x5c5971:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 5c5971: mov eax, dword ptr [edi + 0x69]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c5974: cmp eax, edx
        if (R.zf) { pc = 0x5c59cc; continue; } // 5c5976: je 0x5c59cc
        pc = 0x5c5978; continue;
      case 0x5c5978:
        R.ecx = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5c5978: mov ecx, dword ptr [eax + 0x38]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5c597b: cmp ecx, edx
        if (R.zf) { pc = 0x5c59cc; continue; } // 5c597d: je 0x5c59cc
        pc = 0x5c597f; continue;
      case 0x5c597f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c597f: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5c5983: mov eax, dword ptr [eax + 0x69]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c5986: cmp eax, edx
        if (R.zf) { pc = 0x5c59cc; continue; } // 5c5988: je 0x5c59cc
        pc = 0x5c598a; continue;
      case 0x5c598a:
        R.eax = (R.m.u32(((R.eax + 0x38) | 0) >>> 0)) | 0; // 5c598a: mov eax, dword ptr [eax + 0x38]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c598d: cmp eax, edx
        if (R.zf) { pc = 0x5c59cc; continue; } // 5c598f: je 0x5c59cc
        pc = 0x5c5991; continue;
      case 0x5c5991:
        R.fpush(R.f64(((R.ecx + 0x2b) | 0))); // 5c5991: fld qword ptr [ecx + 0x2b]
        R.st[0] = R.st[0] - R.f64(((R.eax + 0x2b) | 0)); // 5c5994: fsub qword ptr [eax + 0x2b]
        R.fpush(R.f64(((R.ecx + 0x23) | 0))); // 5c5997: fld qword ptr [ecx + 0x23]
        R.st[0] = R.st[0] - R.f64(((R.eax + 0x23) | 0)); // 5c599a: fsub qword ptr [eax + 0x23]
        R.fpush(R.m.s32(((R.edi + 0x77) | 0) >>> 0)); // 5c599d: fild dword ptr [edi + 0x77]
        R.fpush(R.st[1]); // 5c59a0: fld st(1)
        R.st[0] = R.st[0] * R.st[2]; // 5c59a2: fmul st(2)
        R.fpush(R.st[3]); // 5c59a4: fld st(3)
        R.st[0] = R.st[0] * R.st[4]; // 5c59a6: fmul st(4)
        R.st[1] = R.st[1] + R.st[0]; R.fpop(); // 5c59a8: faddp st(1)
        R.st[0] = Math.sqrt(R.st[0]); // 5c59aa: fsqrt 
        R.st[0] = R.st[0] * 0.55; // 5c59ac: fmul qword ptr [0x96a5d8]
        R.st[0] = R.st[0] + 1.0; // 5c59b2: fadd qword ptr [0x967890]
        R.st[0] = R.st[0] * 60000.0; // 5c59b8: fmul qword ptr [0x96af10]
        R.st[1] = R.st[1] / R.st[0]; R.fpop(); // 5c59be: fdivp st(1)
        R.st[0] = R.st[0] + 1.0; // 5c59c0: fadd qword ptr [0x967890]
        R.st[2] = R.st[0]; R.fpop(); // 5c59c6: fstp st(2)
        R.fpop(); // 5c59c8: fstp st(0)
        R.st[1] = R.st[1] * R.st[0]; R.fpop(); // 5c59ca: fmulp st(1)
        pc = 0x5c59cc; continue;
      case 0x5c59cc:
        R.ecx = (((R.m.u16(((R.edi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c59cc: movsx ecx, word ptr [edi + 0x80]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 5c59d3: mov dword ptr [esp + 0x30], ecx
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5c59d7: mov eax, dword ptr [esp + 0x14]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 5c59db: fild dword ptr [esp + 0x30]
        R.edi = (((R.m.u16(((R.eax + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c59df: movsx edi, word ptr [eax + 0x80]
        R.st[0] = R.st[0] / R.st[1]; // 5c59e6: fdiv st(1)
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 5c59e8: mov dword ptr [esp + 0x2c], edi
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 5c59ec: fild dword ptr [esp + 0x2c]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5c59f0: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5c59f2: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5c59f4: test ah, 1
        if (R.zf) { pc = 0x5c5a51; continue; } // 5c59f7: je 0x5c5a51
        pc = 0x5c59f9; continue;
      case 0x5c59f9:
        R.ecx = (R.sub((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 5c59f9: sub ecx, edi
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 5c59fb: mov dword ptr [esp + 0x2c], ecx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 5c59ff: fild dword ptr [esp + 0x2c]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 5c5a03: fxch st(1)
        R.st[0] = R.st[0] * 600.0; // 5c5a05: fmul qword ptr [0x96a690]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 5c5a0b: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 5c5a0d: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 5c5a0f: test ah, 1
        if (R.zf) { pc = 0x5c5a53; continue; } // 5c5a12: je 0x5c5a53
        pc = 0x5c5a14; continue;
      case 0x5c5a14:
        R.m.w32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0, (R.edx >>> 0)); // 5c5a14: mov dword ptr [ebp + esi*4 + 0x15], edx
        R.ebx = ((R.ebx & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 5c5a18: mov bl, 4
        R.m.w8(((R.esi + R.ebp + 0x25) | 0) >>> 0, 0x0); // 5c5a1a: mov byte ptr [esi + ebp + 0x25], 0
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c5a1f: xor edi, edi
        pc = 0x5c5a21; continue;
      case 0x5c5a21:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c5a21: mov ecx, dword ptr [ebp]
        R.push((R.edi >>> 0)); // 5c5a24: push edi
        R.push((R.edi >>> 0)); // 5c5a25: push edi
        R.push(0x1); // 5c5a26: push 1
        R.push((R.edi >>> 0)); // 5c5a28: push edi
        R.push((R.ecx >>> 0)); // 5c5a29: push ecx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5c5a2a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c5a2f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5a32: test eax, eax
        if (!R.zf) { pc = 0x5c5a5b; continue; } // 5c5a34: jne 0x5c5a5b
        pc = 0x5c5a36; continue;
      case 0x5c5a36:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5c5a36: mov edx, dword ptr [esp + 0x20]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c5a3a: mov ecx, dword ptr [esp + 0x18]
        R.push((R.edx >>> 0)); // 5c5a3e: push edx
        R.push((R.ebp >>> 0)); // 5c5a3f: push ebp
        R.call(0x5c6350, { n: 2, thisEcx: false, calleeClean: true }); // 5c5a40: call 0x5c6350
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c5a45: mov ecx, dword ptr [esp + 0x18]
        R.push((R.ebp >>> 0)); // 5c5a49: push ebp
        R.call(0x5c5310, { n: 1, thisEcx: true, calleeClean: true }); // 5c5a4a: call 0x5c5310
        pc = 0x5c5a5b; continue; // 5c5a4f: jmp 0x5c5a5b
      case 0x5c5a51:
        R.fpop(); // 5c5a51: fstp st(0)
        pc = 0x5c5a53; continue;
      case 0x5c5a53:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 5c5a53: mov bl, 3
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c5a55: xor edi, edi
        R.m.w8(((R.esi + R.ebp + 0x25) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c5a57: mov byte ptr [esi + ebp + 0x25], bl
        pc = 0x5c5a5b; continue;
      case 0x5c5a5b:
        R.push((R.edi >>> 0)); // 5c5a5b: push edi
        R.push(0xa); // 5c5a5c: push 0xa
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5c5a5e: lea ecx, [esp + 0x3c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5c5a62: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c5a67: mov eax, dword ptr [ebp]
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, (R.edi >>> 0)); // 5c5a6a: mov dword ptr [esp + 0x43c], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5c5a71: mov ecx, dword ptr [eax]
        R.push((R.ecx >>> 0)); // 5c5a73: push ecx
        R.push((R.edi >>> 0)); // 5c5a74: push edi
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5c5a75: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5a79: call 0x785790
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c5a7e: mov edx, dword ptr [esp + 0x24]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c5a82: lea ecx, [esp + 0x34]
        R.push((R.edx >>> 0)); // 5c5a86: push edx
        R.push(0x1); // 5c5a87: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5a89: call 0x785790
        R.eax = (((R.m.u16(((R.ebp + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c5a8e: movsx eax, word ptr [ebp + 4]
        R.push((R.eax >>> 0)); // 5c5a92: push eax
        R.push(0x2); // 5c5a93: push 2
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5c5a95: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5a99: call 0x785790
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5a9e: mov ax, word ptr [ebp + 6]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c5aa2: lea ecx, [esp + 0x34]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5c5aa6: and eax, 0xffff
        R.push((R.eax >>> 0)); // 5c5aab: push eax
        R.push(0x3); // 5c5aac: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5aae: call 0x785790
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5ab3: movsx ecx, bl
        R.push((R.ecx >>> 0)); // 5c5ab6: push ecx
        R.push(0x4); // 5c5ab7: push 4
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5c5ab9: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5abd: call 0x785790
        R.edx = (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5ac2: movsx edx, byte ptr [ebp + 0x64]
        R.push((R.edx >>> 0)); // 5c5ac6: push edx
        R.push(0x5); // 5c5ac7: push 5
        R.ecx = (((R.esp + 0x3c) | 0)) | 0; // 5c5ac9: lea ecx, [esp + 0x3c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5c5acd: call 0x785790
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c5ad2: mov eax, dword ptr [ebp]
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c5ad5: lea ecx, [esp + 0x34]
        R.push((R.eax >>> 0)); // 5c5ad9: push eax
        R.push((R.ecx >>> 0)); // 5c5ada: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5c5adb: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5c5ae1: call 0x7861e0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5ae6: mov bl, byte ptr [esp + 0x20]
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, 0xffffffff); // 5c5aea: mov dword ptr [esp + 0x43c], 0xffffffff
        pc = 0x5c5af5; continue;
      case 0x5c5af5:
        R.sub(R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0), (R.edi >>> 0), 32); // 5c5af5: cmp dword ptr [ebp + esi*4 + 0x15], edi
        if (R.zf) { pc = 0x5c5b06; continue; } // 5c5af9: je 0x5c5b06
        pc = 0x5c5afb; continue;
      case 0x5c5afb:
        R.sub(R.m.u8(((R.esi + R.ebp + 0x25) | 0) >>> 0), 0x3, 8); // 5c5afb: cmp byte ptr [esi + ebp + 0x25], 3
        if (!R.zf) { pc = 0x5c5b06; continue; } // 5c5b00: jne 0x5c5b06
        pc = 0x5c5b02; continue;
      case 0x5c5b02:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 1, 8)); // 5c5b02: inc byte ptr [esp + 0x13]
        pc = 0x5c5b06; continue;
      case 0x5c5b06:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c5b06: inc bl
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c5b08: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.ebp + 0x13) | 0) >>> 0), 16); // 5c5b0c: cmp dx, word ptr [ebp + 0x13]
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 5c5b10: mov byte ptr [esp + 0x20], bl
        if (R.cL) { pc = 0x5c5881; continue; } // 5c5b14: jl 0x5c5881
        pc = 0x5c5b1a; continue;
      case 0x5c5b1a:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5b1a: mov cx, word ptr [ebp + 0x13]
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5b1e: movsx edx, byte ptr [esp + 0x13]
        R.eax = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c5b23: movsx eax, cx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5c5b26: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5c5b27: cmp edx, eax
        if (!R.zf) { pc = 0x5c5baf; continue; } // 5c5b29: jne 0x5c5baf
        pc = 0x5c5b2f; continue;
      case 0x5c5b2f:
        R.sub(R.m.u32(((R.ebp + 0x65) | 0) >>> 0), (R.edi >>> 0), 32); // 5c5b2f: cmp dword ptr [ebp + 0x65], edi
        if (!R.zf) { pc = 0x5c5baf; continue; } // 5c5b32: jne 0x5c5baf
        pc = 0x5c5b34; continue;
      case 0x5c5b34:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c5b34: xor bl, bl
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5c5b36: cmp cx, di
        if (R.cLE) { pc = 0x5c5baf; continue; } // 5c5b39: jle 0x5c5baf
        pc = 0x5c5b3b; continue;
      case 0x5c5b3b:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5c5b3b: xor al, al
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 5c5b3d: cmp cx, di
        if (R.cLE) { pc = 0x5c5b73; continue; } // 5c5b40: jle 0x5c5b73
        pc = 0x5c5b42; continue;
      case 0x5c5b42:
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5c5b42: cmp bl, al
        if (R.zf) { pc = 0x5c5b56; continue; } // 5c5b44: je 0x5c5b56
        pc = 0x5c5b46; continue;
      case 0x5c5b46:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5b46: movsx esi, bl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5b49: movsx edx, al
        R.esi = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5b4c: mov esi, dword ptr [ebp + esi*4 + 0x15]
        R.sub((R.esi >>> 0), R.m.u32(((R.ebp + R.edx * 4 + 0x15) | 0) >>> 0), 32); // 5c5b50: cmp esi, dword ptr [ebp + edx*4 + 0x15]
        if (R.zf) { pc = 0x5c5b63; continue; } // 5c5b54: je 0x5c5b63
        pc = 0x5c5b56; continue;
      case 0x5c5b56:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c5b56: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c5b58: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c5b5c: cmp dx, cx
        if (R.cL) { pc = 0x5c5b42; continue; } // 5c5b5f: jl 0x5c5b42
        pc = 0x5c5b61; continue;
      case 0x5c5b61:
        pc = 0x5c5b73; continue; // 5c5b61: jmp 0x5c5b73
      case 0x5c5b63:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5b63: movsx eax, bl
        R.m.w32(((R.ebp + R.eax * 4 + 0x15) | 0) >>> 0, (R.edi >>> 0)); // 5c5b66: mov dword ptr [ebp + eax*4 + 0x15], edi
        R.m.w8(((R.eax + R.ebp + 0x25) | 0) >>> 0, 0x0); // 5c5b6a: mov byte ptr [eax + ebp + 0x25], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), -1, 8)); // 5c5b6f: dec byte ptr [esp + 0x13]
        pc = 0x5c5b73; continue;
      case 0x5c5b73:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5b73: movsx esi, bl
        R.eax = (R.m.u32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5b76: mov eax, dword ptr [ebp + esi*4 + 0x15]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5b7a: cmp eax, edi
        if (R.zf) { pc = 0x5c5ba0; continue; } // 5c5b7c: je 0x5c5ba0
        pc = 0x5c5b7e; continue;
      case 0x5c5b7e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5b7e: mov cl, byte ptr [ebp + 0xc]
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 5c5b81: lea edx, [ebp + 4]
        R.push((R.ecx >>> 0)); // 5c5b84: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c5b85: mov ecx, dword ptr [esp + 0x1c]
        R.push((R.eax >>> 0)); // 5c5b89: push eax
        R.push((R.edx >>> 0)); // 5c5b8a: push edx
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5c5b8b: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c5b90: test eax, eax
        if (!R.zf) { pc = 0x5c5ba0; continue; } // 5c5b92: jne 0x5c5ba0
        pc = 0x5c5b94; continue;
      case 0x5c5b94:
        R.m.w32(((R.ebp + R.esi * 4 + 0x15) | 0) >>> 0, (R.edi >>> 0)); // 5c5b94: mov dword ptr [ebp + esi*4 + 0x15], edi
        R.m.w8(((R.esi + R.ebp + 0x25) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c5b98: mov byte ptr [esi + ebp + 0x25], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x13) | 0) >>> 0), -1, 8)); // 5c5b9c: dec byte ptr [esp + 0x13]
        pc = 0x5c5ba0; continue;
      case 0x5c5ba0:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5ba0: mov cx, word ptr [ebp + 0x13]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c5ba4: inc bl
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c5ba6: movsx ax, bl
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c5baa: cmp ax, cx
        if (R.cL) { pc = 0x5c5b3b; continue; } // 5c5bad: jl 0x5c5b3b
        pc = 0x5c5baf; continue;
      case 0x5c5baf:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5baf: mov cx, word ptr [ebp + 0x13]
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5bb3: movsx eax, byte ptr [esp + 0x13]
        R.edx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5c5bb8: movsx edx, cx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 5c5bbb: dec edx
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5c5bbc: cmp eax, edx
        if (!R.zf) { pc = 0x5c5f16; continue; } // 5c5bbe: jne 0x5c5f16
        pc = 0x5c5bc4; continue;
      case 0x5c5bc4:
        R.sub(R.m.u32(((R.ebp + 0x65) | 0) >>> 0), (R.edi >>> 0), 32); // 5c5bc4: cmp dword ptr [ebp + 0x65], edi
        if (!R.zf) { pc = 0x5c5f16; continue; } // 5c5bc7: jne 0x5c5f16
        pc = 0x5c5bcd; continue;
      case 0x5c5bcd:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 5c5bcd: cmp cx, 1
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 5c5bd1: mov al, 1
        if (R.cLE) { pc = 0x5c5bf4; continue; } // 5c5bd3: jle 0x5c5bf4
        pc = 0x5c5bd5; continue;
      case 0x5c5bd5:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5c5bd5: movsx edx, al
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c5bd8: mov esi, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.ebp + R.edx * 4 + 0x15) | 0) >>> 0)) | 0; // 5c5bdc: mov edx, dword ptr [ebp + edx*4 + 0x15]
        R.sub(R.m.u32(((R.edx + 0x53) | 0) >>> 0), (R.esi >>> 0), 32); // 5c5be0: cmp dword ptr [edx + 0x53], esi
        if (R.zf) { pc = 0x5c5be9; continue; } // 5c5be3: je 0x5c5be9
        pc = 0x5c5be5; continue;
      case 0x5c5be5:
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5c5be5: mov dword ptr [esp + 0x28], edi
        pc = 0x5c5be9; continue;
      case 0x5c5be9:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5c5be9: inc al
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5c5beb: movsx dx, al
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5c5bef: cmp dx, cx
        if (R.cL) { pc = 0x5c5bd5; continue; } // 5c5bf2: jl 0x5c5bd5
        pc = 0x5c5bf4; continue;
      case 0x5c5bf4:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c5bf4: mov eax, dword ptr [esp + 0x18]
        R.edx = (((R.ebp + 0x31) | 0)) | 0; // 5c5bf8: lea edx, [ebp + 0x31]
        R.ecx = (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5bfb: movsx ecx, byte ptr [ebp + 0x64]
        R.eax = (((R.m.u16(((R.eax + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c5bff: movsx eax, word ptr [eax + 0xaf]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5c06: add eax, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 5c5c08: mov ecx, dword ptr [0xae23d0]
        R.edi = ((R.edx >>> 0)) | 0; // 5c5c0e: mov edi, edx
        R.ebx = (((R.eax + R.eax * 2) | 0)) | 0; // 5c5c10: lea ebx, [eax + eax*2]
        R.ebx = (((R.ebx + R.ebx * 8) | 0)) | 0; // 5c5c13: lea ebx, [ebx + ebx*8]
        R.ebx = (R.shl((R.ebx >>> 0), 0x2, 32)) | 0; // 5c5c16: shl ebx, 2
        R.ebx = (R.sub((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5c19: sub ebx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5c1b: xor eax, eax
        R.ebx = (R.add((R.ebx >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5c1d: add ebx, ecx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5c5c1f: or ecx, 0xffffffff
        R.str('repne scasb'); // 5c5c22: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5c5c24: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5c26: sub edi, ecx
        R.esi = (((R.ebx + 0x4) | 0)) | 0; // 5c5c28: lea esi, [ebx + 4]
        R.eax = ((R.ecx >>> 0)) | 0; // 5c5c2b: mov eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 5c5c2d: mov dword ptr [esp + 0x24], esi
        R.esi = ((R.edi >>> 0)) | 0; // 5c5c31: mov esi, edi
        R.edi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5c5c33: mov edi, dword ptr [esp + 0x24]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5c5c37: shr ecx, 2
        R.str('rep movsd'); // 5c5c3a: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5c5c3c: mov ecx, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5c3e: xor eax, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5c5c40: and ecx, 3
        R.str('rep movsb'); // 5c5c43: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = ((R.edx >>> 0)) | 0; // 5c5c45: mov edi, edx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5c5c47: or ecx, 0xffffffff
        R.str('repne scasb'); // 5c5c4a: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5c5c4c: not ecx
        R.esi = (((R.ebx + 0x38) | 0)) | 0; // 5c5c4e: lea esi, [ebx + 0x38]
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5c51: sub edi, ecx
        R.eax = ((R.esi >>> 0)) | 0; // 5c5c53: mov eax, esi
        R.edx = ((R.ecx >>> 0)) | 0; // 5c5c55: mov edx, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5c5c57: mov esi, edi
        R.edi = ((R.eax >>> 0)) | 0; // 5c5c59: mov edi, eax
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5c5b: xor eax, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5c5c5d: shr ecx, 2
        R.str('rep movsd'); // 5c5c60: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 5c5c62: mov ecx, edx
        R.edx = (((R.ebx + 0x53) | 0)) | 0; // 5c5c64: lea edx, [ebx + 0x53]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5c5c67: and ecx, 3
        R.str('rep movsb'); // 5c5c6a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (0x9cd0f0) | 0; // 5c5c6c: mov edi, 0x9cd0f0
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 5c5c71: or ecx, 0xffffffff
        R.str('repne scasb'); // 5c5c74: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 5c5c76: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5c5c78: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 5c5c7a: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 5c5c7c: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 5c5c7e: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 5c5c80: shr ecx, 2
        R.str('rep movsd'); // 5c5c83: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 5c5c85: mov ecx, eax
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 5c5c87: and ecx, 3
        R.str('rep movsb'); // 5c5c8a: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c5c8c: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5c5c90: xor edi, edi
        R.eax = (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5c92: movsx eax, byte ptr [ebp + 0x64]
        R.edx = (((R.m.u16(((R.ecx + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c5c96: movsx edx, word ptr [ecx + 0xaf]
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5c5c9d: mov ecx, dword ptr [esp + 0x28]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5ca1: add edx, eax
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 5c5ca3: mov dword ptr [ebx], edx
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c5ca5: mov edx, dword ptr [esp + 0x1c]
        R.m.w32(((R.ebx + 0x59) | 0) >>> 0, (R.edx >>> 0)); // 5c5ca9: mov dword ptr [ebx + 0x59], edx
        R.m.w32(((R.ebx + 0x5d) | 0) >>> 0, (R.ecx >>> 0)); // 5c5cac: mov dword ptr [ebx + 0x5d], ecx
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c5caf: mov eax, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + 0x83) | 0) >>> 0)) | 0; // 5c5cb2: mov eax, dword ptr [eax + 0x83]
        R.m.w32(((R.ebx + 0x61) | 0) >>> 0, (R.eax >>> 0)); // 5c5cb8: mov dword ptr [ebx + 0x61], eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5c5cbb: mov eax, dword ptr [ebp]
        R.eax = (R.m.u32(((R.eax + 0x87) | 0) >>> 0)) | 0; // 5c5cbe: mov eax, dword ptr [eax + 0x87]
        R.m.w16(((R.ebx + 0x69) | 0) >>> 0, ((R.edi >>> 0) & 0xffff)); // 5c5cc4: mov word ptr [ebx + 0x69], di
        R.m.w32(((R.ebx + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 5c5cc8: mov dword ptr [ebx + 0x65], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5ccb: mov al, byte ptr [ebp + 0xc]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5c5cce: cmp al, 1
        if (!R.zf) { pc = 0x5c5ddb; continue; } // 5c5cd0: jne 0x5c5ddb
        pc = 0x5c5cd6; continue;
      case 0x5c5cd6:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5cd6: mov ax, word ptr [ebp + 0xf]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5cda: mov si, word ptr [ebp + 0x11]
        R.esi = ((R.esi & 0xffff0000) | (((R.logic(((R.esi >>> 0) & 0xffff) | ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5c5cde: or si, ax
        R.sub(((R.eax >>> 0) & 0xffff), 0x80, 16); // 5c5ce1: cmp ax, 0x80
        if (!R.zf) { pc = 0x5c5cea; continue; } // 5c5ce5: jne 0x5c5cea
        pc = 0x5c5ce7; continue;
      case 0x5c5ce7:
        R.esi = (R.logic((R.esi >>> 0) | 0x2, 32)) | 0; // 5c5ce7: or esi, 2
        pc = 0x5c5cea; continue;
      case 0x5c5cea:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5c5cea: cmp ecx, edi
        if (R.zf) { pc = 0x5c5cf5; continue; } // 5c5cec: je 0x5c5cf5
        pc = 0x5c5cee; continue;
      case 0x5c5cee:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 5c5cee: mov byte ptr [esp + 0x1c], 1
        pc = 0x5c5d03; continue; // 5c5cf3: jmp 0x5c5d03
      case 0x5c5cf5:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 5c5cf5: neg edx
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 5c5cf7: sbb dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 5c5cf9: and dl, 0xfe
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5c5cfc: add dl, 4
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c5cff: mov byte ptr [esp + 0x1c], dl
        pc = 0x5c5d03; continue;
      case 0x5c5d03:
        R.push(0xbc); // 5c5d03: push 0xbc
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c5d08: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c5d0d: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c5d10: mov dword ptr [esp + 0x24], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5d14: cmp eax, edi
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, 0x1); // 5c5d16: mov dword ptr [esp + 0x43c], 1
        if (R.zf) { pc = 0x5c5d40; continue; } // 5c5d21: je 0x5c5d40
        pc = 0x5c5d23; continue;
      case 0x5c5d23:
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c5d23: mov ecx, dword ptr [esp + 0x1c]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5d27: mov dx, word ptr [ebp + 6]
        R.push((R.esi >>> 0)); // 5c5d2b: push esi
        R.push((R.ecx >>> 0)); // 5c5d2c: push ecx
        R.push((R.edx >>> 0)); // 5c5d2d: push edx
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 5c5d2e: lea edx, [ebp + 4]
        R.push((R.edx >>> 0)); // 5c5d31: push edx
        R.ecx = (((R.ebp + 0x15) | 0)) | 0; // 5c5d32: lea ecx, [ebp + 0x15]
        R.push((R.ebx >>> 0)); // 5c5d35: push ebx
        R.push((R.ecx >>> 0)); // 5c5d36: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 5c5d37: mov ecx, eax
        R.call(0x765bf0, { n: 6, thisEcx: true, calleeClean: true }); // 5c5d39: call 0x765bf0
        pc = 0x5c5d42; continue; // 5c5d3e: jmp 0x5c5d42
      case 0x5c5d40:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5d40: xor eax, eax
        pc = 0x5c5d42; continue;
      case 0x5c5d42:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5d42: cmp eax, edi
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, 0xffffffff); // 5c5d44: mov dword ptr [esp + 0x43c], 0xffffffff
        R.m.w32(((R.ebp + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 5c5d4f: mov dword ptr [ebp + 0x65], eax
        if (!R.zf) { pc = 0x5c5db0; continue; } // 5c5d52: jne 0x5c5db0
        pc = 0x5c5d54; continue;
      case 0x5c5d54:
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 5c5d54: lea edx, [esp + 0x34]
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 5c5d58: lea eax, [esp + 0x134]
        R.push((R.edx >>> 0)); // 5c5d5f: push edx
        R.push((R.eax >>> 0)); // 5c5d60: push eax
        R.push((R.edi >>> 0)); // 5c5d61: push edi
        R.push((R.edi >>> 0)); // 5c5d62: push edi
        R.push(0x9cd0a0); // 5c5d63: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c5d68: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c5d6d: add esp, 0x14
        R.ecx = (((R.esp + 0x34) | 0)) | 0; // 5c5d70: lea ecx, [esp + 0x34]
        R.edx = (((R.esp + 0x134) | 0)) | 0; // 5c5d74: lea edx, [esp + 0x134]
        R.push(0xac0); // 5c5d7b: push 0xac0
        R.push((R.ecx >>> 0)); // 5c5d80: push ecx
        R.push((R.edx >>> 0)); // 5c5d81: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c5d82: call 0x90d130
        R.push((R.eax >>> 0)); // 5c5d87: push eax
        R.push(0x9870e8); // 5c5d88: push 0x9870e8
        R.push(0xae24d0); // 5c5d8d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c5d92: call 0x944c9f
        R.push((R.edi >>> 0)); // 5c5d97: push edi
        R.push(0xae24d0); // 5c5d98: push 0xae24d0
        R.push(0x9870e0); // 5c5d9d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c5da2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c5da7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5c5daa: mov dword ptr [0xb67a34], edi
        pc = 0x5c5db0; continue;
      case 0x5c5db0:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c5db0: mov eax, dword ptr [esp + 0x18]
        R.push((R.edi >>> 0)); // 5c5db4: push edi
        R.edx = (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5db5: movsx edx, byte ptr [ebp + 0x64]
        R.ecx = (((R.m.u16(((R.eax + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c5db9: movsx ecx, word ptr [eax + 0xaf]
        R.eax = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5c5dc0: mov eax, dword ptr [ebp + 0x65]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5c5dc3: add ecx, edx
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5c5dc5: mov edx, dword ptr [0xadadfc]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 5c5dcb: mov dword ptr [edx + ecx*4], eax
        R.ecx = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5c5dce: mov ecx, dword ptr [ebp + 0x65]
        R.call(0x51c800, { n: 1, thisEcx: true, calleeClean: true }); // 5c5dd1: call 0x51c800
        pc = 0x5c5f16; continue; // 5c5dd6: jmp 0x5c5f16
      case 0x5c5ddb:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebp + 0xf) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5ddb: mov ax, word ptr [ebp + 0xf]
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.ebp + 0x11) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5ddf: mov si, word ptr [ebp + 0x11]
        R.esi = ((R.esi & 0xffff0000) | (((R.logic(((R.esi >>> 0) & 0xffff) | ((R.eax >>> 0) & 0xffff), 16)) & 0xffff) << 0)) | 0; // 5c5de3: or si, ax
        R.sub(((R.eax >>> 0) & 0xffff), 0x80, 16); // 5c5de6: cmp ax, 0x80
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x1); // 5c5dea: mov byte ptr [esp + 0x15], 1
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, 0x2); // 5c5def: mov byte ptr [esp + 0x16], 2
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, 0x3); // 5c5df4: mov byte ptr [esp + 0x17], 3
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 5c5df9: mov byte ptr [esp + 0x20], 0
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x0); // 5c5dfe: mov byte ptr [esp + 0x21], 0
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x0); // 5c5e03: mov byte ptr [esp + 0x22], 0
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x0); // 5c5e08: mov byte ptr [esp + 0x23], 0
        if (!R.zf) { pc = 0x5c5e12; continue; } // 5c5e0d: jne 0x5c5e12
        pc = 0x5c5e0f; continue;
      case 0x5c5e0f:
        R.esi = (R.logic((R.esi >>> 0) | 0x2, 32)) | 0; // 5c5e0f: or esi, 2
        pc = 0x5c5e12; continue;
      case 0x5c5e12:
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5c5e12: cmp ecx, edi
        if (R.zf) { pc = 0x5c5e1d; continue; } // 5c5e14: je 0x5c5e1d
        pc = 0x5c5e16; continue;
      case 0x5c5e16:
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 5c5e16: mov byte ptr [esp + 0x1c], 1
        pc = 0x5c5e2b; continue; // 5c5e1b: jmp 0x5c5e2b
      case 0x5c5e1d:
        R.edx = (R.neg((R.edx >>> 0), 32)) | 0; // 5c5e1d: neg edx
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8, R.cf ? 1 : 0)) & 0xff) << 0)) | 0; // 5c5e1f: sbb dl, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 5c5e21: and dl, 0xfe
        R.edx = ((R.edx & 0xffffff00) | (((R.add(((R.edx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 5c5e24: add dl, 4
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5c5e27: mov byte ptr [esp + 0x1c], dl
        pc = 0x5c5e2b; continue;
      case 0x5c5e2b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0xe) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5e2b: mov al, byte ptr [ebp + 0xe]
        R.push(0xf6); // 5c5e2e: push 0xf6
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5c5e33: mov byte ptr [esp + 0x18], al
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5c5e37: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5c5e3c: add esp, 4
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 5c5e3f: mov dword ptr [esp + 0x24], eax
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5e43: cmp eax, edi
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, 0x2); // 5c5e45: mov dword ptr [esp + 0x43c], 2
        if (R.zf) { pc = 0x5c5e84; continue; } // 5c5e50: je 0x5c5e84
        pc = 0x5c5e52; continue;
      case 0x5c5e52:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5c5e52: mov edx, dword ptr [esp + 0x1c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5e56: mov cx, word ptr [ebp + 6]
        R.push((R.esi >>> 0)); // 5c5e5a: push esi
        R.push((R.edx >>> 0)); // 5c5e5b: push edx
        R.push((R.ecx >>> 0)); // 5c5e5c: push ecx
        R.ecx = (((R.esp + 0x2c) | 0)) | 0; // 5c5e5d: lea ecx, [esp + 0x2c]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5c5e61: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 5c5e65: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0xd) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5c5e66: mov cl, byte ptr [ebp + 0xd]
        R.push((R.edx >>> 0)); // 5c5e69: push edx
        R.push(0x1); // 5c5e6a: push 1
        R.edx = (((R.ebp + 0x4) | 0)) | 0; // 5c5e6c: lea edx, [ebp + 4]
        R.push((R.ecx >>> 0)); // 5c5e6f: push ecx
        R.push((R.edx >>> 0)); // 5c5e70: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ebp + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c5e71: mov dx, word ptr [ebp + 0x13]
        R.ecx = (((R.ebp + 0x15) | 0)) | 0; // 5c5e75: lea ecx, [ebp + 0x15]
        R.push((R.ebx >>> 0)); // 5c5e78: push ebx
        R.push((R.ecx >>> 0)); // 5c5e79: push ecx
        R.push((R.edx >>> 0)); // 5c5e7a: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 5c5e7b: mov ecx, eax
        R.call(0x766500, { n: 11, thisEcx: true, calleeClean: true }); // 5c5e7d: call 0x766500
        pc = 0x5c5e86; continue; // 5c5e82: jmp 0x5c5e86
      case 0x5c5e84:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5c5e84: xor eax, eax
        pc = 0x5c5e86; continue;
      case 0x5c5e86:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5c5e86: cmp eax, edi
        R.m.w32(((R.esp + 0x43c) | 0) >>> 0, 0xffffffff); // 5c5e88: mov dword ptr [esp + 0x43c], 0xffffffff
        R.m.w32(((R.ebp + 0x65) | 0) >>> 0, (R.eax >>> 0)); // 5c5e93: mov dword ptr [ebp + 0x65], eax
        if (!R.zf) { pc = 0x5c5efa; continue; } // 5c5e96: jne 0x5c5efa
        pc = 0x5c5e98; continue;
      case 0x5c5e98:
        R.eax = (((R.esp + 0x234) | 0)) | 0; // 5c5e98: lea eax, [esp + 0x234]
        R.ecx = (((R.esp + 0x334) | 0)) | 0; // 5c5e9f: lea ecx, [esp + 0x334]
        R.push((R.eax >>> 0)); // 5c5ea6: push eax
        R.push((R.ecx >>> 0)); // 5c5ea7: push ecx
        R.push((R.edi >>> 0)); // 5c5ea8: push edi
        R.push((R.edi >>> 0)); // 5c5ea9: push edi
        R.push(0x9cd0a0); // 5c5eaa: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c5eaf: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c5eb4: add esp, 0x14
        R.edx = (((R.esp + 0x234) | 0)) | 0; // 5c5eb7: lea edx, [esp + 0x234]
        R.eax = (((R.esp + 0x334) | 0)) | 0; // 5c5ebe: lea eax, [esp + 0x334]
        R.push(0xaeb); // 5c5ec5: push 0xaeb
        R.push((R.edx >>> 0)); // 5c5eca: push edx
        R.push((R.eax >>> 0)); // 5c5ecb: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c5ecc: call 0x90d130
        R.push((R.eax >>> 0)); // 5c5ed1: push eax
        R.push(0x9870e8); // 5c5ed2: push 0x9870e8
        R.push(0xae24d0); // 5c5ed7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c5edc: call 0x944c9f
        R.push((R.edi >>> 0)); // 5c5ee1: push edi
        R.push(0xae24d0); // 5c5ee2: push 0xae24d0
        R.push(0x9870e0); // 5c5ee7: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c5eec: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c5ef1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 5c5ef4: mov dword ptr [0xb67a34], edi
        pc = 0x5c5efa; continue;
      case 0x5c5efa:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5c5efa: mov ecx, dword ptr [esp + 0x18]
        R.eax = (((R.m.u8(((R.ebp + 0x64) | 0) >>> 0)) << 24 >> 24)) | 0; // 5c5efe: movsx eax, byte ptr [ebp + 0x64]
        R.edx = (((R.m.u16(((R.ecx + 0xaf) | 0) >>> 0)) << 16 >> 16)) | 0; // 5c5f02: movsx edx, word ptr [ecx + 0xaf]
        R.ecx = (R.m.u32(((R.ebp + 0x65) | 0) >>> 0)) | 0; // 5c5f09: mov ecx, dword ptr [ebp + 0x65]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5c5f0c: add edx, eax
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 5c5f0e: mov eax, dword ptr [0xadadfc]
        R.m.w32(((R.eax + R.edx * 4) | 0) >>> 0, (R.ecx >>> 0)); // 5c5f13: mov dword ptr [eax + edx*4], ecx
        pc = 0x5c5f16; continue;
      case 0x5c5f16:
        R.ecx = (R.m.u32(((R.esp + 0x434) | 0) >>> 0)) | 0; // 5c5f16: mov ecx, dword ptr [esp + 0x434]
        R.edi = (R.pop()) | 0; // 5c5f1d: pop edi
        R.esi = (R.pop()) | 0; // 5c5f1e: pop esi
        R.ebp = (R.pop()) | 0; // 5c5f1f: pop ebp
        R.ebx = (R.pop()) | 0; // 5c5f20: pop ebx
        /* fs */ // 5c5f21: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x430, 32)) | 0; // 5c5f28: add esp, 0x430
        return R.ret(3); // 5c5f2e: ret 0xc
      default: throw new Error(`f_5c5820: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
