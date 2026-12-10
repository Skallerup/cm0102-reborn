// 0x8e8800 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d980=3, 68d1b0=0t, 8e8c40=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e8800(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e8800;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e8800:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 8e8800: sub esp, 8
        R.push((R.ebx >>> 0)); // 8e8803: push ebx
        R.push((R.ebp >>> 0)); // 8e8804: push ebp
        R.push((R.esi >>> 0)); // 8e8805: push esi
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e8806: mov esi, dword ptr [esp + 0x1c]
        R.push((R.edi >>> 0)); // 8e880a: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 8e880b: mov edi, ecx
        R.edx = (R.m.u32(((0x9cf4dc) | 0) >>> 0)) | 0; // 8e880d: mov edx, dword ptr [0x9cf4dc]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e8813: xor bl, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8815: mov al, byte ptr [edi + 0x13]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 8e8818: mov dword ptr [esp + 0x14], edi
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e881c: mov byte ptr [esp + 0x13], al
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e8820: mov eax, dword ptr [esi + 0x53]
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e8823: mov byte ptr [esp + 0x12], bl
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e8827: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8e8829: cmp ecx, edx
        if (!R.zf) { pc = 0x8e8845; continue; } // 8e882b: jne 0x8e8845
        pc = 0x8e882d; continue;
      case 0x8e882d:
        R.ecx = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 8e882d: mov ecx, dword ptr [esi + 0x57]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 8e8830: test ecx, ecx
        if (R.zf) { pc = 0x8e8840; continue; } // 8e8832: je 0x8e8840
        pc = 0x8e8834; continue;
      case 0x8e8834:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8e8834: mov edx, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9cf8d8) | 0) >>> 0)) | 0; // 8e8836: mov ecx, dword ptr [0x9cf8d8]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 8e883c: cmp edx, ecx
        if (R.zf) { pc = 0x8e8845; continue; } // 8e883e: je 0x8e8845
        pc = 0x8e8840; continue;
      case 0x8e8840:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 8e8840: mov byte ptr [esp + 0x13], 0
        pc = 0x8e8845; continue;
      case 0x8e8845:
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 8e8845: mov ebp, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e8849: mov ecx, dword ptr [esi]
        R.sub((R.ecx >>> 0), R.m.u32(((R.ebp + 0x8) | 0) >>> 0), 32); // 8e884b: cmp ecx, dword ptr [ebp + 8]
        if (!R.zf) { pc = 0x8e88de; continue; } // 8e884e: jne 0x8e88de
        pc = 0x8e8854; continue;
      case 0x8e8854:
        R.push(0x1); // 8e8854: push 1
        R.push((R.eax >>> 0)); // 8e8856: push eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8e8857: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e885a: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e8860: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e8863: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e8866: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8e8869: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 8e886c: push edx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e886d: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e8872: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8875: test eax, eax
        if (R.zf) { pc = 0x8e8882; continue; } // 8e8877: je 0x8e8882
        pc = 0x8e8879; continue;
      case 0x8e8879:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, 0x1); // 8e8879: mov byte ptr [esp + 0x12], 1
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e887e: mov bl, byte ptr [esp + 0x12]
        pc = 0x8e8882; continue;
      case 0x8e8882:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e8882: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8885: test eax, eax
        if (R.zf) { pc = 0x8e896d; continue; } // 8e8887: je 0x8e896d
        pc = 0x8e888d; continue;
      case 0x8e888d:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8e888d: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 8e8890: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e8893: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e8896: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e889b: test eax, eax
        if (R.zf) { pc = 0x8e896d; continue; } // 8e889d: je 0x8e896d
        pc = 0x8e88a3; continue;
      case 0x8e88a3:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e88a3: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e88a5: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 8e88a8: push 1
        R.push((R.edx >>> 0)); // 8e88aa: push edx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e88ab: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8e88ae: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e88b1: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e88b4: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8e88b9: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8e88bc: push ecx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e88bd: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e88c2: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e88c5: test eax, eax
        if (!R.zf) { pc = 0x8e89f8; continue; } // 8e88c7: jne 0x8e89f8
        pc = 0x8e88cd; continue;
      case 0x8e88cd:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e88cd: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e88d0: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e88d5: test eax, eax
        if (!R.zf) { pc = 0x8e88a3; continue; } // 8e88d7: jne 0x8e88a3
        pc = 0x8e88d9; continue;
      case 0x8e88d9:
        pc = 0x8e896d; continue; // 8e88d9: jmp 0x8e896d
      case 0x8e88de:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e88de: mov eax, dword ptr [ebp + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e88e1: test eax, eax
        if (R.zf) { pc = 0x8e89f8; continue; } // 8e88e3: je 0x8e89f8
        pc = 0x8e88e9; continue;
      case 0x8e88e9:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8e88e9: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8e88ec: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e88ef: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e88f2: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e88f7: test eax, eax
        if (R.zf) { pc = 0x8e89f8; continue; } // 8e88f9: je 0x8e89f8
        pc = 0x8e88ff; continue;
      case 0x8e88ff:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8e88ff: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e8901: mov ecx, dword ptr [esi + 0x53]
        R.push(0x1); // 8e8904: push 1
        R.push((R.ecx >>> 0)); // 8e8906: push ecx
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e8907: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e890d: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8e8910: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8e8913: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8e8916: lea edx, [ecx + eax*2]
        R.push((R.edx >>> 0)); // 8e8919: push edx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e891a: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e891f: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8922: test eax, eax
        if (R.zf) { pc = 0x8e8928; continue; } // 8e8924: je 0x8e8928
        pc = 0x8e8926; continue;
      case 0x8e8926:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e8926: inc bl
        pc = 0x8e8928; continue;
      case 0x8e8928:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 8e8928: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8e892b: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8930: test eax, eax
        if (!R.zf) { pc = 0x8e88ff; continue; } // 8e8932: jne 0x8e88ff
        pc = 0x8e8934; continue;
      case 0x8e8934:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e8934: test bl, bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e8936: mov byte ptr [esp + 0x12], bl
        if (R.zf) { pc = 0x8e89f8; continue; } // 8e893a: je 0x8e89f8
        pc = 0x8e8940; continue;
      case 0x8e8940:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e8940: mov eax, dword ptr [esi + 0x53]
        R.push(0x1); // 8e8943: push 1
        R.push((R.eax >>> 0)); // 8e8945: push eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 8e8946: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e8949: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8e894c: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8e894f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8e8952: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8e8957: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8e895a: push ecx
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e895b: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e8960: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8963: test eax, eax
        if (R.zf) { pc = 0x8e896d; continue; } // 8e8965: je 0x8e896d
        pc = 0x8e8967; continue;
      case 0x8e8967:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 8e8967: dec bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 8e8969: mov byte ptr [esp + 0x12], bl
        pc = 0x8e896d; continue;
      case 0x8e896d:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e896d: test bl, bl
        if (R.cLE) { pc = 0x8e89f8; continue; } // 8e896f: jle 0x8e89f8
        pc = 0x8e8975; continue;
      case 0x8e8975:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.neg(((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e8975: neg bl
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 8e8977: mov byte ptr [esp + 0x20], 0
        R.edi = (((R.esi + 0xd7) | 0)) | 0; // 8e897c: lea edi, [esi + 0xd7]
        pc = 0x8e8982; continue;
      case 0x8e8982:
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8e8982: mov eax, dword ptr [edi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8984: test eax, eax
        if (R.zf) { pc = 0x8e89a1; continue; } // 8e8986: je 0x8e89a1
        pc = 0x8e8988; continue;
      case 0x8e8988:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 8e8988: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 8e898b: push 1
        R.push((R.edx >>> 0)); // 8e898d: push edx
        R.push((R.eax >>> 0)); // 8e898e: push eax
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 8e898f: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 8e8994: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8997: test eax, eax
        if (R.zf) { pc = 0x8e89a1; continue; } // 8e8999: je 0x8e89a1
        pc = 0x8e899b; continue;
      case 0x8e899b:
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, R.incdec(R.m.u8(((R.esp + 0x12) | 0) >>> 0), 1, 8)); // 8e899b: inc byte ptr [esp + 0x12]
        pc = 0x8e89a3; continue; // 8e899f: jmp 0x8e89a3
      case 0x8e89a1:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e89a1: inc bl
        pc = 0x8e89a3; continue;
      case 0x8e89a3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e89a3: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e89a7: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e89ab: cmp cl, al
        if (!R.cLE) { pc = 0x8e89db; continue; } // 8e89ad: jg 0x8e89db
        pc = 0x8e89af; continue;
      case 0x8e89af:
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e89af: movsx ecx, al
        R.edx = (0x32) | 0; // 8e89b2: mov edx, 0x32
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 8e89b7: sub edx, ecx
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e89b9: movsx ecx, bl
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8e89bc: cmp ecx, edx
        if (!R.cLE) { pc = 0x8e89d5; continue; } // 8e89be: jg 0x8e89d5
        pc = 0x8e89c0; continue;
      case 0x8e89c0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e89c0: mov al, byte ptr [esp + 0x20]
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 8e89c4: add edi, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e89c7: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x32, 8); // 8e89c9: cmp al, 0x32
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 8e89cb: mov byte ptr [esp + 0x20], al
        if (R.cL) { pc = 0x8e8982; continue; } // 8e89cf: jl 0x8e8982
        pc = 0x8e89d1; continue;
      case 0x8e89d1:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e89d1: mov al, byte ptr [esp + 0x13]
        pc = 0x8e89d5; continue;
      case 0x8e89d5:
        R.sub(R.m.u8(((R.esp + 0x12) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 8e89d5: cmp byte ptr [esp + 0x12], al
        if (R.cLE) { pc = 0x8e89f4; continue; } // 8e89d9: jle 0x8e89f4
        pc = 0x8e89db; continue;
      case 0x8e89db:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8e89db: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e89df: test eax, eax
        if (R.zf) { pc = 0x8e89e8; continue; } // 8e89e1: je 0x8e89e8
        pc = 0x8e89e3; continue;
      case 0x8e89e3:
        R.m.w16(((R.eax) | 0) >>> 0, 0x14); // 8e89e3: mov word ptr [eax], 0x14
        pc = 0x8e89e8; continue;
      case 0x8e89e8:
        R.edi = (R.pop()) | 0; // 8e89e8: pop edi
        R.esi = (R.pop()) | 0; // 8e89e9: pop esi
        R.ebp = (R.pop()) | 0; // 8e89ea: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e89eb: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8e89ed: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e89ee: add esp, 8
        return R.ret(4); // 8e89f1: ret 0x10
      case 0x8e89f4:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8e89f4: mov edi, dword ptr [esp + 0x14]
        pc = 0x8e89f8; continue;
      case 0x8e89f8:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 8e89f8: mov edx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 8e89fa: mov eax, dword ptr [ebp + 8]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 8e89fd: cmp edx, eax
        if (!R.zf) { pc = 0x8e8a4d; continue; } // 8e89ff: jne 0x8e8a4d
        pc = 0x8e8a01; continue;
      case 0x8e8a01:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8a01: mov al, byte ptr [edi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e8a04: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e8a06: test al, al
        if (R.cLE) { pc = 0x8e8a32; continue; } // 8e8a08: jle 0x8e8a32
        pc = 0x8e8a0a; continue;
      case 0x8e8a0a:
        R.esi = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 8e8a0a: mov esi, dword ptr [esp + 0x24]
        pc = 0x8e8a0e; continue;
      case 0x8e8a0e:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 8e8a0e: mov ecx, dword ptr [edi + 4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8e8a11: movsx eax, bl
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 8e8a14: lea eax, [eax + eax*2]
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 8e8a17: lea edx, [ecx + eax*4]
        R.ecx = ((R.edi >>> 0)) | 0; // 8e8a1a: mov ecx, edi
        R.push((R.edx >>> 0)); // 8e8a1c: push edx
        R.push((R.esi >>> 0)); // 8e8a1d: push esi
        R.call(0x8e8c40, { n: 2, thisEcx: false, calleeClean: true }); // 8e8a1e: call 0x8e8c40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8a23: test eax, eax
        if (!R.zf) { pc = 0x8e8a4d; continue; } // 8e8a25: jne 0x8e8a4d
        pc = 0x8e8a27; continue;
      case 0x8e8a27:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8a27: mov al, byte ptr [edi + 8]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 8e8a2a: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 8e8a2c: cmp bl, al
        if (R.cL) { pc = 0x8e8a0e; continue; } // 8e8a2e: jl 0x8e8a0e
        pc = 0x8e8a30; continue;
      case 0x8e8a30:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e8a30: test al, al
        pc = 0x8e8a32; continue;
      case 0x8e8a32:
        if (R.zf) { pc = 0x8e8a4d; continue; } // 8e8a32: je 0x8e8a4d
        pc = 0x8e8a34; continue;
      case 0x8e8a34:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 8e8a34: mov eax, dword ptr [esp + 0x28]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8a38: test eax, eax
        if (R.zf) { pc = 0x8e8a41; continue; } // 8e8a3a: je 0x8e8a41
        pc = 0x8e8a3c; continue;
      case 0x8e8a3c:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 8e8a3c: mov word ptr [eax], 9
        pc = 0x8e8a41; continue;
      case 0x8e8a41:
        R.edi = (R.pop()) | 0; // 8e8a41: pop edi
        R.esi = (R.pop()) | 0; // 8e8a42: pop esi
        R.ebp = (R.pop()) | 0; // 8e8a43: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e8a44: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8e8a46: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e8a47: add esp, 8
        return R.ret(4); // 8e8a4a: ret 0x10
      case 0x8e8a4d:
        R.edi = (R.pop()) | 0; // 8e8a4d: pop edi
        R.esi = (R.pop()) | 0; // 8e8a4e: pop esi
        R.ebp = (R.pop()) | 0; // 8e8a4f: pop ebp
        R.eax = (0x1) | 0; // 8e8a50: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8e8a55: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e8a56: add esp, 8
        return R.ret(4); // 8e8a59: ret 0x10
      default: throw new Error(`f_8e8800: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
