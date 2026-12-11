// 0x8cf880 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d740=2, 53d980=3, 66f4e0=2, 8968f0=3tc, 8cf7e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8cf880(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8cf880;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8cf880:
        R.esp = (R.sub((R.esp >>> 0), 0xc, 32)) | 0; // 8cf880: sub esp, 0xc
        R.push((R.ebp >>> 0)); // 8cf883: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 8cf884: mov ebp, dword ptr [esp + 0x18]
        R.push((R.esi >>> 0)); // 8cf888: push esi
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 8cf889: lea eax, [esp + 0xc]
        R.push((R.edi >>> 0)); // 8cf88d: push edi
        R.push((R.eax >>> 0)); // 8cf88e: push eax
        R.push((R.ebp >>> 0)); // 8cf88f: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x0); // 8cf890: mov dword ptr [esp + 0x14], 0
        R.call(0x8cf7e0, { n: 2, thisEcx: false, calleeClean: true }); // 8cf898: call 0x8cf7e0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf89d: mov dl, byte ptr [esp + 0x10]
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 8cf8a1: test dl, dl
        if (R.zf) { pc = 0x8cfc7a; continue; } // 8cf8a3: je 0x8cfc7a
        pc = 0x8cf8a9; continue;
      case 0x8cf8a9:
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8cf8a9: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 8cf8ad: mov eax, dword ptr [ebp + 0x1c]
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 8cf8b0: cmp edi, eax
        if (!R.zf) { pc = 0x8cf8bb; continue; } // 8cf8b2: jne 0x8cf8bb
        pc = 0x8cf8b4; continue;
      case 0x8cf8b4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf8b4: mov al, byte ptr [ebp + 0x40]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cf8b7: test al, al
        if (R.zf) { pc = 0x8cf8c7; continue; } // 8cf8b9: je 0x8cf8c7
        pc = 0x8cf8bb; continue;
      case 0x8cf8bb:
        R.sub((R.edi >>> 0), R.m.u32(((R.ebp + 0x20) | 0) >>> 0), 32); // 8cf8bb: cmp edi, dword ptr [ebp + 0x20]
        if (!R.zf) { pc = 0x8cf8cf; continue; } // 8cf8be: jne 0x8cf8cf
        pc = 0x8cf8c0; continue;
      case 0x8cf8c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf8c0: mov al, byte ptr [ebp + 0x41]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cf8c3: test al, al
        if (!R.zf) { pc = 0x8cf8cf; continue; } // 8cf8c5: jne 0x8cf8cf
        pc = 0x8cf8c7; continue;
      case 0x8cf8c7:
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, 0x1); // 8cf8c7: mov dword ptr [esp + 0xc], 1
        pc = 0x8cf8cf; continue;
      case 0x8cf8cf:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf8cf: mov cl, byte ptr [ebp + 0x4d]
        R.push((R.ebx >>> 0)); // 8cf8d2: push ebx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8cf8d3: and cl, 0xf
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8cf8d6: xor bl, bl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 8cf8d8: add cl, 0xb
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cf8db: mov byte ptr [esp + 0x24], bl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8cf8df: test cl, cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf8e1: mov cl, byte ptr [esp + 0x18]
        if (R.cLE) { pc = 0x8cf9f7; continue; } // 8cf8e5: jle 0x8cf9f7
        pc = 0x8cf8eb; continue;
      case 0x8cf8eb:
        R.eax = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 8cf8eb: mov eax, dword ptr [esp + 0x2c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf8ef: test eax, eax
        if (!R.zf) { pc = 0x8cf91d; continue; } // 8cf8f1: jne 0x8cf91d
        pc = 0x8cf8f3; continue;
      case 0x8cf8f3:
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cf8f3: mov edx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cf8f7: mov eax, dword ptr [esp + 0x24]
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 8cf8fb: mov ecx, dword ptr [0xde1d08]
        R.push((R.edx >>> 0)); // 8cf901: push edx
        R.push((R.eax >>> 0)); // 8cf902: push eax
        R.push((R.edi >>> 0)); // 8cf903: push edi
        R.call(0x8968f0, { n: 3, thisEcx: true, calleeClean: true }); // 8cf904: call 0x8968f0
        R.esi = ((R.eax >>> 0)) | 0; // 8cf909: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cf90b: test esi, esi
        if (R.zf) { pc = 0x8cf9da; continue; } // 8cf90d: je 0x8cf9da
        pc = 0x8cf913; continue;
      case 0x8cf913:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf913: mov cl, byte ptr [esp + 0x18]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf917: mov dl, byte ptr [esp + 0x14]
        pc = 0x8cf92b; continue; // 8cf91b: jmp 0x8cf92b
      case 0x8cf91d:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cf91d: movsx esi, bl
        R.esi = (R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0)) | 0; // 8cf920: mov esi, dword ptr [eax + esi*4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cf923: test esi, esi
        if (R.zf) { pc = 0x8cf9e2; continue; } // 8cf925: je 0x8cf9e2
        pc = 0x8cf92b; continue;
      case 0x8cf92b:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 8cf92b: cmp dl, 2
        if (!R.zf) { pc = 0x8cf949; continue; } // 8cf92e: jne 0x8cf949
        pc = 0x8cf930; continue;
      case 0x8cf930:
        R.ecx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8cf930: mov ecx, dword ptr [edi + 0x53]
        R.push(0x1); // 8cf933: push 1
        R.push((R.ecx >>> 0)); // 8cf935: push ecx
        R.push((R.esi >>> 0)); // 8cf936: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8cf937: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cf93c: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf93f: test eax, eax
        if (R.zf) { pc = 0x8cf9da; continue; } // 8cf941: je 0x8cf9da
        pc = 0x8cf947; continue;
      case 0x8cf947:
        pc = 0x8cf972; continue; // 8cf947: jmp 0x8cf972
      case 0x8cf949:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 8cf949: cmp dl, 1
        if (!R.zf) { pc = 0x8cf9a3; continue; } // 8cf94c: jne 0x8cf9a3
        pc = 0x8cf94e; continue;
      case 0x8cf94e:
        R.edx = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8cf94e: mov edx, dword ptr [edi + 0x53]
        R.push(0x1); // 8cf951: push 1
        R.push((R.edx >>> 0)); // 8cf953: push edx
        R.push((R.esi >>> 0)); // 8cf954: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8cf955: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cf95a: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf95d: test eax, eax
        if (R.zf) { pc = 0x8cf9da; continue; } // 8cf95f: je 0x8cf9da
        pc = 0x8cf961; continue;
      case 0x8cf961:
        R.eax = (R.m.u32(((R.edi + 0x53) | 0) >>> 0)) | 0; // 8cf961: mov eax, dword ptr [edi + 0x53]
        R.push((R.eax >>> 0)); // 8cf964: push eax
        R.push((R.esi >>> 0)); // 8cf965: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 8cf966: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cf96b: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf96e: test eax, eax
        if (!R.zf) { pc = 0x8cf9da; continue; } // 8cf970: jne 0x8cf9da
        pc = 0x8cf972; continue;
      case 0x8cf972:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 8cf972: cmp bl, 0xb
        if (!R.cL) { pc = 0x8cf98d; continue; } // 8cf975: jge 0x8cf98d
        pc = 0x8cf977; continue;
      case 0x8cf977:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf977: mov al, byte ptr [esp + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf97b: mov cl, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf97f: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf981: inc cl
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf983: mov byte ptr [esp + 0x16], al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cf987: mov byte ptr [esp + 0x18], cl
        pc = 0x8cf9de; continue; // 8cf98b: jmp 0x8cf9de
      case 0x8cf98d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf98d: mov al, byte ptr [esp + 0x17]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf991: mov cl, byte ptr [esp + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf995: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf997: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf999: mov byte ptr [esp + 0x17], al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cf99d: mov byte ptr [esp + 0x18], cl
        pc = 0x8cf9de; continue; // 8cf9a1: jmp 0x8cf9de
      case 0x8cf9a3:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 8cf9a3: cmp dl, 3
        if (!R.zf) { pc = 0x8cf9e2; continue; } // 8cf9a6: jne 0x8cf9e2
        pc = 0x8cf9a8; continue;
      case 0x8cf9a8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf9a8: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esp + 0x15) | 0) >>> 0), 8); // 8cf9ab: cmp al, byte ptr [esp + 0x15]
        if (R.cLE) { pc = 0x8cf9e2; continue; } // 8cf9af: jle 0x8cf9e2
        pc = 0x8cf9b1; continue;
      case 0x8cf9b1:
        R.sub(((R.ebx >>> 0) & 0xff), 0xb, 8); // 8cf9b1: cmp bl, 0xb
        if (!R.cL) { pc = 0x8cf9c8; continue; } // 8cf9b4: jge 0x8cf9c8
        pc = 0x8cf9b6; continue;
      case 0x8cf9b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x16) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf9b6: mov al, byte ptr [esp + 0x16]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf9ba: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf9bc: inc cl
        R.m.w8(((R.esp + 0x16) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf9be: mov byte ptr [esp + 0x16], al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cf9c2: mov byte ptr [esp + 0x18], cl
        pc = 0x8cf9e2; continue; // 8cf9c6: jmp 0x8cf9e2
      case 0x8cf9c8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf9c8: mov al, byte ptr [esp + 0x17]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf9cc: inc al
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf9ce: inc cl
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8cf9d0: mov byte ptr [esp + 0x17], al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 8cf9d4: mov byte ptr [esp + 0x18], cl
        pc = 0x8cf9e2; continue; // 8cf9d8: jmp 0x8cf9e2
      case 0x8cf9da:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf9da: mov cl, byte ptr [esp + 0x18]
        pc = 0x8cf9de; continue;
      case 0x8cf9de:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf9de: mov dl, byte ptr [esp + 0x14]
        pc = 0x8cf9e2; continue;
      case 0x8cf9e2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cf9e2: mov al, byte ptr [ebp + 0x4d]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8cf9e5: inc bl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xf, 8)) & 0xff) << 0)) | 0; // 8cf9e7: and al, 0xf
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8cf9e9: mov byte ptr [esp + 0x24], bl
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0xb, 8)) & 0xff) << 0)) | 0; // 8cf9ed: add al, 0xb
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8cf9ef: cmp bl, al
        if (R.cL) { pc = 0x8cf8eb; continue; } // 8cf9f1: jl 0x8cf8eb
        pc = 0x8cf9f7; continue;
      case 0x8cf9f7:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 8cf9f7: mov eax, dword ptr [esp + 0x34]
        R.ebx = (R.pop()) | 0; // 8cf9fb: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8cf9fc: test eax, eax
        if (R.zf) { pc = 0x8cfa0f; continue; } // 8cf9fe: je 0x8cfa0f
        pc = 0x8cfa00; continue;
      case 0x8cfa00:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8cfa00: mov esi, dword ptr [esp + 0x10]
        R.m.w32(((R.eax) | 0) >>> 0, (R.esi >>> 0)); // 8cfa04: mov dword ptr [eax], esi
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 8cfa06: mov si, word ptr [esp + 0x14]
        R.m.w16(((R.eax + 0x4) | 0) >>> 0, ((R.esi >>> 0) & 0xffff)); // 8cfa0b: mov word ptr [eax + 4], si
        pc = 0x8cfa0f; continue;
      case 0x8cfa0f:
        R.sub(((R.edx >>> 0) & 0xff), 0x1, 8); // 8cfa0f: cmp dl, 1
        if (!R.zf) { pc = 0x8cfae7; continue; } // 8cfa12: jne 0x8cfae7
        pc = 0x8cfa18; continue;
      case 0x8cfa18:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cfa18: mov al, byte ptr [esp + 0x15]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8cfa1c: cmp cl, al
        if (R.cLE) { pc = 0x8cfc7a; continue; } // 8cfa1e: jle 0x8cfc7a
        pc = 0x8cfa24; continue;
      case 0x8cfa24:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cfa24: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8cfa28: test edx, edx
        if (R.zf) { pc = 0x8cfc6c; continue; } // 8cfa2a: je 0x8cfc6c
        pc = 0x8cfa30; continue;
      case 0x8cfa30:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8cfa30: cmp cl, 1
        if (R.cLE) { pc = 0x8cfa9f; continue; } // 8cfa33: jle 0x8cfa9f
        pc = 0x8cfa35; continue;
      case 0x8cfa35:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8cfa35: cmp al, 1
        if (R.cLE) { pc = 0x8cfa5d; continue; } // 8cfa37: jle 0x8cfa5d
        pc = 0x8cfa39; continue;
      case 0x8cfa39:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfa39: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfa3c: movsx ecx, cl
        R.push((R.eax >>> 0)); // 8cfa3f: push eax
        R.push((R.ecx >>> 0)); // 8cfa40: push ecx
        R.push(0xa8f208); // 8cfa41: push 0xa8f208
        R.push((R.edx >>> 0)); // 8cfa46: push edx
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 8cfa47: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cfa4c: add esp, 0x10
        R.eax = (0x1) | 0; // 8cfa4f: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfa54: pop edi
        R.esi = (R.pop()) | 0; // 8cfa55: pop esi
        R.ebp = (R.pop()) | 0; // 8cfa56: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfa57: add esp, 0xc
        return R.ret(6); // 8cfa5a: ret 0x18
      case 0x8cfa5d:
        if (!R.zf) { pc = 0x8cfa7f; continue; } // 8cfa5d: jne 0x8cfa7f
        pc = 0x8cfa5f; continue;
      case 0x8cfa5f:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfa5f: movsx eax, cl
        R.push((R.eax >>> 0)); // 8cfa62: push eax
        R.push(0xa8f19c); // 8cfa63: push 0xa8f19c
        R.push((R.edx >>> 0)); // 8cfa68: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfa69: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfa6e: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfa71: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfa76: pop edi
        R.esi = (R.pop()) | 0; // 8cfa77: pop esi
        R.ebp = (R.pop()) | 0; // 8cfa78: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfa79: add esp, 0xc
        return R.ret(6); // 8cfa7c: ret 0x18
      case 0x8cfa7f:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfa7f: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 8cfa82: push ecx
        R.push(0xa8f134); // 8cfa83: push 0xa8f134
        R.push((R.edx >>> 0)); // 8cfa88: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfa89: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfa8e: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfa91: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfa96: pop edi
        R.esi = (R.pop()) | 0; // 8cfa97: pop esi
        R.ebp = (R.pop()) | 0; // 8cfa98: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfa99: add esp, 0xc
        return R.ret(6); // 8cfa9c: ret 0x18
      case 0x8cfa9f:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8cfa9f: cmp al, 1
        if (!R.zf) { pc = 0x8cfac3; continue; } // 8cfaa1: jne 0x8cfac3
        pc = 0x8cfaa3; continue;
      case 0x8cfaa3:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfaa3: movsx eax, cl
        R.push((R.eax >>> 0)); // 8cfaa6: push eax
        R.push(0xa8f0cc); // 8cfaa7: push 0xa8f0cc
        R.push((R.edx >>> 0)); // 8cfaac: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfaad: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfab2: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfab5: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfaba: pop edi
        R.esi = (R.pop()) | 0; // 8cfabb: pop esi
        R.ebp = (R.pop()) | 0; // 8cfabc: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfabd: add esp, 0xc
        return R.ret(6); // 8cfac0: ret 0x18
      case 0x8cfac3:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cfac3: test al, al
        if (!R.zf) { pc = 0x8cfc6c; continue; } // 8cfac5: jne 0x8cfc6c
        pc = 0x8cfacb; continue;
      case 0x8cfacb:
        R.push(0xa8f07c); // 8cfacb: push 0xa8f07c
        R.push((R.edx >>> 0)); // 8cfad0: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cfad1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cfad6: add esp, 8
        R.eax = (0x1) | 0; // 8cfad9: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfade: pop edi
        R.esi = (R.pop()) | 0; // 8cfadf: pop esi
        R.ebp = (R.pop()) | 0; // 8cfae0: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfae1: add esp, 0xc
        return R.ret(6); // 8cfae4: ret 0x18
      case 0x8cfae7:
        R.sub(((R.edx >>> 0) & 0xff), 0x2, 8); // 8cfae7: cmp dl, 2
        if (!R.zf) { pc = 0x8cfbbf; continue; } // 8cfaea: jne 0x8cfbbf
        pc = 0x8cfaf0; continue;
      case 0x8cfaf0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cfaf0: mov al, byte ptr [esp + 0x15]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8cfaf4: cmp cl, al
        if (R.cLE) { pc = 0x8cfc7a; continue; } // 8cfaf6: jle 0x8cfc7a
        pc = 0x8cfafc; continue;
      case 0x8cfafc:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cfafc: mov edx, dword ptr [esp + 0x24]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 8cfb00: test edx, edx
        if (R.zf) { pc = 0x8cfc6c; continue; } // 8cfb02: je 0x8cfc6c
        pc = 0x8cfb08; continue;
      case 0x8cfb08:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8cfb08: cmp cl, 1
        if (R.cLE) { pc = 0x8cfb77; continue; } // 8cfb0b: jle 0x8cfb77
        pc = 0x8cfb0d; continue;
      case 0x8cfb0d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8cfb0d: cmp al, 1
        if (R.cLE) { pc = 0x8cfb35; continue; } // 8cfb0f: jle 0x8cfb35
        pc = 0x8cfb11; continue;
      case 0x8cfb11:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfb11: movsx eax, al
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfb14: movsx ecx, cl
        R.push((R.eax >>> 0)); // 8cfb17: push eax
        R.push((R.ecx >>> 0)); // 8cfb18: push ecx
        R.push(0xa8effc); // 8cfb19: push 0xa8effc
        R.push((R.edx >>> 0)); // 8cfb1e: push edx
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 8cfb1f: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cfb24: add esp, 0x10
        R.eax = (0x1) | 0; // 8cfb27: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfb2c: pop edi
        R.esi = (R.pop()) | 0; // 8cfb2d: pop esi
        R.ebp = (R.pop()) | 0; // 8cfb2e: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb2f: add esp, 0xc
        return R.ret(6); // 8cfb32: ret 0x18
      case 0x8cfb35:
        if (!R.zf) { pc = 0x8cfb57; continue; } // 8cfb35: jne 0x8cfb57
        pc = 0x8cfb37; continue;
      case 0x8cfb37:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfb37: movsx eax, cl
        R.push((R.eax >>> 0)); // 8cfb3a: push eax
        R.push(0xa8ef90); // 8cfb3b: push 0xa8ef90
        R.push((R.edx >>> 0)); // 8cfb40: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfb41: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb46: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfb49: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfb4e: pop edi
        R.esi = (R.pop()) | 0; // 8cfb4f: pop esi
        R.ebp = (R.pop()) | 0; // 8cfb50: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb51: add esp, 0xc
        return R.ret(6); // 8cfb54: ret 0x18
      case 0x8cfb57:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfb57: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 8cfb5a: push ecx
        R.push(0xa8ef28); // 8cfb5b: push 0xa8ef28
        R.push((R.edx >>> 0)); // 8cfb60: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfb61: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb66: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfb69: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfb6e: pop edi
        R.esi = (R.pop()) | 0; // 8cfb6f: pop esi
        R.ebp = (R.pop()) | 0; // 8cfb70: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb71: add esp, 0xc
        return R.ret(6); // 8cfb74: ret 0x18
      case 0x8cfb77:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8cfb77: cmp al, 1
        if (!R.zf) { pc = 0x8cfb9b; continue; } // 8cfb79: jne 0x8cfb9b
        pc = 0x8cfb7b; continue;
      case 0x8cfb7b:
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfb7b: movsx eax, cl
        R.push((R.eax >>> 0)); // 8cfb7e: push eax
        R.push(0xa8eebc); // 8cfb7f: push 0xa8eebc
        R.push((R.edx >>> 0)); // 8cfb84: push edx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfb85: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb8a: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfb8d: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfb92: pop edi
        R.esi = (R.pop()) | 0; // 8cfb93: pop esi
        R.ebp = (R.pop()) | 0; // 8cfb94: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfb95: add esp, 0xc
        return R.ret(6); // 8cfb98: ret 0x18
      case 0x8cfb9b:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8cfb9b: test al, al
        if (!R.zf) { pc = 0x8cfc6c; continue; } // 8cfb9d: jne 0x8cfc6c
        pc = 0x8cfba3; continue;
      case 0x8cfba3:
        R.push(0xa8ee68); // 8cfba3: push 0xa8ee68
        R.push((R.edx >>> 0)); // 8cfba8: push edx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cfba9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cfbae: add esp, 8
        R.eax = (0x1) | 0; // 8cfbb1: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfbb6: pop edi
        R.esi = (R.pop()) | 0; // 8cfbb7: pop esi
        R.ebp = (R.pop()) | 0; // 8cfbb8: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfbb9: add esp, 0xc
        return R.ret(6); // 8cfbbc: ret 0x18
      case 0x8cfbbf:
        R.sub(((R.edx >>> 0) & 0xff), 0x3, 8); // 8cfbbf: cmp dl, 3
        if (!R.zf) { pc = 0x8cfc7a; continue; } // 8cfbc2: jne 0x8cfc7a
        pc = 0x8cfbc8; continue;
      case 0x8cfbc8:
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.esp + 0x15) | 0) >>> 0), 8); // 8cfbc8: cmp cl, byte ptr [esp + 0x15]
        if (R.cLE) { pc = 0x8cfc7a; continue; } // 8cfbcc: jle 0x8cfc7a
        pc = 0x8cfbd2; continue;
      case 0x8cfbd2:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8cfbd2: mov esi, dword ptr [esp + 0x24]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8cfbd6: test esi, esi
        if (R.zf) { pc = 0x8cfc6c; continue; } // 8cfbd8: je 0x8cfc6c
        pc = 0x8cfbde; continue;
      case 0x8cfbde:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 8cfbde: cmp cl, 1
        if (R.cLE) { pc = 0x8cfbfd; continue; } // 8cfbe1: jle 0x8cfbfd
        pc = 0x8cfbe3; continue;
      case 0x8cfbe3:
        R.edx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8cfbe3: movsx edx, byte ptr [esp + 0x11]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfbe8: movsx eax, cl
        R.push((R.edx >>> 0)); // 8cfbeb: push edx
        R.push((R.eax >>> 0)); // 8cfbec: push eax
        R.push(0xa8ee08); // 8cfbed: push 0xa8ee08
        R.push((R.esi >>> 0)); // 8cfbf2: push esi
        R.call(0x66f4e0, { n: 4, thisEcx: false, calleeClean: false }); // 8cfbf3: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8cfbf8: add esp, 0x10
        pc = 0x8cfc11; continue; // 8cfbfb: jmp 0x8cfc11
      case 0x8cfbfd:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 8cfbfd: movsx ecx, byte ptr [esp + 0x11]
        R.push((R.ecx >>> 0)); // 8cfc02: push ecx
        R.push(0xa8edbc); // 8cfc03: push 0xa8edbc
        R.push((R.esi >>> 0)); // 8cfc08: push esi
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfc09: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfc0e: add esp, 0xc
        pc = 0x8cfc11; continue;
      case 0x8cfc11:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8cfc11: mov al, byte ptr [esp + 0x15]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8cfc15: cmp al, 1
        if (R.cLE) { pc = 0x8cfc47; continue; } // 8cfc17: jle 0x8cfc47
        pc = 0x8cfc19; continue;
      case 0x8cfc19:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8cfc19: movsx edx, al
        R.edi = ((R.esi >>> 0)) | 0; // 8cfc1c: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8cfc1e: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cfc21: xor eax, eax
        R.push((R.edx >>> 0)); // 8cfc23: push edx
        R.str('repne scasb'); // 8cfc24: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8cfc26: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8cfc28: dec ecx
        R.push(0xa8ed8c); // 8cfc29: push 0xa8ed8c
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8cfc2e: add ecx, esi
        R.push((R.ecx >>> 0)); // 8cfc30: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 8cfc31: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfc36: add esp, 0xc
        R.eax = (0x1) | 0; // 8cfc39: mov eax, 1
        R.edi = (R.pop()) | 0; // 8cfc3e: pop edi
        R.esi = (R.pop()) | 0; // 8cfc3f: pop esi
        R.ebp = (R.pop()) | 0; // 8cfc40: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfc41: add esp, 0xc
        return R.ret(6); // 8cfc44: ret 0x18
      case 0x8cfc47:
        if (!R.zf) { pc = 0x8cfc50; continue; } // 8cfc47: jne 0x8cfc50
        pc = 0x8cfc49; continue;
      case 0x8cfc49:
        R.push(0xa8ed70); // 8cfc49: push 0xa8ed70
        pc = 0x8cfc55; continue; // 8cfc4e: jmp 0x8cfc55
      case 0x8cfc50:
        R.push(0xa8ed48); // 8cfc50: push 0xa8ed48
        pc = 0x8cfc55; continue;
      case 0x8cfc55:
        R.edi = ((R.esi >>> 0)) | 0; // 8cfc55: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 8cfc57: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cfc5a: xor eax, eax
        R.str('repne scasb'); // 8cfc5c: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 8cfc5e: not ecx
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 8cfc60: dec ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 8cfc61: add ecx, esi
        R.push((R.ecx >>> 0)); // 8cfc63: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8cfc64: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8cfc69: add esp, 8
        pc = 0x8cfc6c; continue;
      case 0x8cfc6c:
        R.edi = (R.pop()) | 0; // 8cfc6c: pop edi
        R.esi = (R.pop()) | 0; // 8cfc6d: pop esi
        R.eax = (0x1) | 0; // 8cfc6e: mov eax, 1
        R.ebp = (R.pop()) | 0; // 8cfc73: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfc74: add esp, 0xc
        return R.ret(6); // 8cfc77: ret 0x18
      case 0x8cfc7a:
        R.edi = (R.pop()) | 0; // 8cfc7a: pop edi
        R.esi = (R.pop()) | 0; // 8cfc7b: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8cfc7c: xor eax, eax
        R.ebp = (R.pop()) | 0; // 8cfc7e: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8cfc7f: add esp, 0xc
        return R.ret(6); // 8cfc82: ret 0x18
      default: throw new Error(`f_8cf880: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
