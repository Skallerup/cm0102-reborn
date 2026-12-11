// 0x6e8910 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53d740=2, 53d980=3, 6e2000=15, 6e2f20=15
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6e8910(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6e8910;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6e8910:
        R.esp = (R.sub((R.esp >>> 0), 0x470, 32)) | 0; // 6e8910: sub esp, 0x470
        R.push((R.ebx >>> 0)); // 6e8916: push ebx
        R.push((R.ebp >>> 0)); // 6e8917: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8918: mov ebp, dword ptr [esp + 0x484]
        R.push((R.esi >>> 0)); // 6e891f: push esi
        R.push((R.edi >>> 0)); // 6e8920: push edi
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x0); // 6e8921: mov byte ptr [esp + 0x1e], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8926: mov al, byte ptr [ebp]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 6e8929: mov dword ptr [esp + 0x2c], 0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8931: test al, al
        if (R.zf) { pc = 0x6e9447; continue; } // 6e8933: je 0x6e9447
        pc = 0x6e8939; continue;
      case 0x6e8939:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8939: mov al, byte ptr [ebp + 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e893c: mov cl, byte ptr [ebp + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e893f: cmp al, cl
        if (R.cLE) { pc = 0x6e9447; continue; } // 6e8941: jle 0x6e9447
        pc = 0x6e8947; continue;
      case 0x6e8947:
        R.eax = (R.m.u32(((R.esp + 0x4c0) | 0) >>> 0)) | 0; // 6e8947: mov eax, dword ptr [esp + 0x4c0]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e894e: test eax, eax
        if (R.zf) { pc = 0x6e895f; continue; } // 6e8950: je 0x6e895f
        pc = 0x6e8952; continue;
      case 0x6e8952:
        R.ecx = (R.m.u32(((R.eax + 0x2b) | 0) >>> 0)) | 0; // 6e8952: mov ecx, dword ptr [eax + 0x2b]
        R.edx = (R.m.u32(((R.ecx + 0x584) | 0) >>> 0)) | 0; // 6e8955: mov edx, dword ptr [ecx + 0x584]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 6e895b: mov dword ptr [esp + 0x2c], edx
        pc = 0x6e895f; continue;
      case 0x6e895f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e895f: mov cl, byte ptr [esp + 0x49c]
        R.ebx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e8966: mov ebx, dword ptr [esp + 0x4a8]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e896d: xor al, al
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6e896f: test cl, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8971: mov byte ptr [esp + 0x13], al
        if (R.cLE) { pc = 0x6e8a7e; continue; } // 6e8975: jle 0x6e8a7e
        pc = 0x6e897b; continue;
      case 0x6e897b:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6e897b: test ebx, ebx
        if (R.zf) { pc = 0x6e8a7e; continue; } // 6e897d: je 0x6e8a7e
        pc = 0x6e8983; continue;
      case 0x6e8983:
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8983: movsx edi, al
        R.eax = (((R.m.u8(((R.ebp) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8986: movsx eax, byte ptr [ebp]
        R.esi = (R.m.u32(((R.ebx + R.edi * 4) | 0) >>> 0)) | 0; // 6e898a: mov esi, dword ptr [ebx + edi*4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e898d: dec eax
        if (R.zf) { pc = 0x6e89da; continue; } // 6e898e: je 0x6e89da
        pc = 0x6e8990; continue;
      case 0x6e8990:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8990: dec eax
        if (R.zf) { pc = 0x6e89b2; continue; } // 6e8991: je 0x6e89b2
        pc = 0x6e8993; continue;
      case 0x6e8993:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8993: dec eax
        if (!R.zf) { pc = 0x6e8a65; continue; } // 6e8994: jne 0x6e8a65
        pc = 0x6e899a; continue;
      case 0x6e899a:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e899a: test esi, esi
        if (R.zf) { pc = 0x6e8a65; continue; } // 6e899c: je 0x6e8a65
        pc = 0x6e89a2; continue;
      case 0x6e89a2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e89a2: mov al, byte ptr [esi + 0x18]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e89a5: mov cl, byte ptr [ebp + 1]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e89a8: cmp al, cl
        if (R.cLE) { pc = 0x6e8a65; continue; } // 6e89aa: jle 0x6e8a65
        pc = 0x6e89b0; continue;
      case 0x6e89b0:
        pc = 0x6e8a14; continue; // 6e89b0: jmp 0x6e8a14
      case 0x6e89b2:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e89b2: test esi, esi
        if (R.zf) { pc = 0x6e8a65; continue; } // 6e89b4: je 0x6e8a65
        pc = 0x6e89ba; continue;
      case 0x6e89ba:
        R.ecx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e89ba: mov ecx, dword ptr [esp + 0x484]
        R.push(0x1); // 6e89c1: push 1
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6e89c3: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 6e89c6: push edx
        R.push((R.esi >>> 0)); // 6e89c7: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e89c8: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e89cd: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e89d0: test eax, eax
        if (R.zf) { pc = 0x6e8a65; continue; } // 6e89d2: je 0x6e8a65
        pc = 0x6e89d8; continue;
      case 0x6e89d8:
        pc = 0x6e8a14; continue; // 6e89d8: jmp 0x6e8a14
      case 0x6e89da:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e89da: test esi, esi
        if (R.zf) { pc = 0x6e8a65; continue; } // 6e89dc: je 0x6e8a65
        pc = 0x6e89e2; continue;
      case 0x6e89e2:
        R.eax = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e89e2: mov eax, dword ptr [esp + 0x484]
        R.push(0x1); // 6e89e9: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6e89eb: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 6e89ee: push ecx
        R.push((R.esi >>> 0)); // 6e89ef: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e89f0: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e89f5: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e89f8: test eax, eax
        if (R.zf) { pc = 0x6e8a65; continue; } // 6e89fa: je 0x6e8a65
        pc = 0x6e89fc; continue;
      case 0x6e89fc:
        R.edx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e89fc: mov edx, dword ptr [esp + 0x484]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6e8a03: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 6e8a06: push eax
        R.push((R.esi >>> 0)); // 6e8a07: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 6e8a08: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e8a0d: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8a10: test eax, eax
        if (!R.zf) { pc = 0x6e8a65; continue; } // 6e8a12: jne 0x6e8a65
        pc = 0x6e8a14; continue;
      case 0x6e8a14:
        R.eax = (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8a14: movsx eax, byte ptr [esp + 0x49c]
        R.ecx = (((R.eax + -0x1) | 0)) | 0; // 6e8a1c: lea ecx, [eax - 1]
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 6e8a1f: cmp edi, ecx
        if (!R.cL) { pc = 0x6e8a4e; continue; } // 6e8a21: jge 0x6e8a4e
        pc = 0x6e8a23; continue;
      case 0x6e8a23:
        R.edx = (R.m.u32(((R.ebx + R.eax * 4 + -0x4) | 0) >>> 0)) | 0; // 6e8a23: mov edx, dword ptr [ebx + eax*4 - 4]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a27: mov cl, byte ptr [esp + 0x49c]
        R.m.w32(((R.ebx + R.edi * 4) | 0) >>> 0, (R.edx >>> 0)); // 6e8a2e: mov dword ptr [ebx + edi*4], edx
        R.m.w32(((R.ebx + R.eax * 4 + -0x4) | 0) >>> 0, 0x0); // 6e8a31: mov dword ptr [ebx + eax*4 - 4], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a39: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e8a3d: dec cl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e8a3f: dec al
        R.m.w8(((R.esp + 0x49c) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e8a41: mov byte ptr [esp + 0x49c], cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8a48: mov byte ptr [esp + 0x13], al
        pc = 0x6e8a65; continue; // 6e8a4c: jmp 0x6e8a65
      case 0x6e8a4e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a4e: mov al, byte ptr [esp + 0x49c]
        R.m.w32(((R.ebx + R.edi * 4) | 0) >>> 0, 0x0); // 6e8a55: mov dword ptr [ebx + edi*4], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e8a5c: dec al
        R.m.w8(((R.esp + 0x49c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8a5e: mov byte ptr [esp + 0x49c], al
        pc = 0x6e8a65; continue;
      case 0x6e8a65:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a65: mov al, byte ptr [esp + 0x13]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a69: mov cl, byte ptr [esp + 0x49c]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8a70: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e8a72: cmp al, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8a74: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x6e897b; continue; } // 6e8a78: jl 0x6e897b
        pc = 0x6e8a7e; continue;
      case 0x6e8a7e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a7e: mov al, byte ptr [ebp + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x5) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a81: mov cl, byte ptr [ebp + 5]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 6e8a84: cmp al, cl
        if (!R.cLE) { pc = 0x6e8a96; continue; } // 6e8a86: jg 0x6e8a96
        pc = 0x6e8a88; continue;
      case 0x6e8a88:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a88: mov al, byte ptr [ebp + 4]
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8a8b: sub al, cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8a8d: mov byte ptr [esp + 0x13], al
        pc = 0x6e9077; continue; // 6e8a91: jmp 0x6e9077
      case 0x6e8a96:
        R.eax = ((R.eax & 0xffffff00) | (((R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8a96: sub al, cl
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8a98: mov byte ptr [esp + 0x1f], al
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8a9c: mov al, byte ptr [ebp + 3]
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8a9f: mov byte ptr [esp + 0x13], al
        if (R.zf) { pc = 0x6e9077; continue; } // 6e8aa3: je 0x6e9077
        pc = 0x6e8aa9; continue;
      case 0x6e8aa9:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8aa9: mov al, byte ptr [esp + 0x494]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8ab0: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8ab2: test al, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6e8ab4: mov byte ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x6e8c32; continue; } // 6e8ab9: jle 0x6e8c32
        pc = 0x6e8abf; continue;
      case 0x6e8abf:
        R.edi = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 6e8abf: mov edi, dword ptr [esp + 0x4b4]
        R.eax = (R.m.u32(((R.esp + 0x4b0) | 0) >>> 0)) | 0; // 6e8ac6: mov eax, dword ptr [esp + 0x4b0]
        R.ecx = (R.m.u32(((R.esp + 0x4bc) | 0) >>> 0)) | 0; // 6e8acd: mov ecx, dword ptr [esp + 0x4bc]
        R.edx = (R.m.u32(((R.esp + 0x4a0) | 0) >>> 0)) | 0; // 6e8ad4: mov edx, dword ptr [esp + 0x4a0]
        R.ebp = (R.m.u32(((R.esp + 0x4b8) | 0) >>> 0)) | 0; // 6e8adb: mov ebp, dword ptr [esp + 0x4b8]
        R.eax = (R.sub((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 6e8ae2: sub eax, edi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6e8ae4: mov dword ptr [esp + 0x24], ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 6e8ae8: mov dword ptr [esp + 0x18], edx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e8aec: mov dword ptr [esp + 0x20], eax
        pc = 0x6e8af0; continue;
      case 0x6e8af0:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e8af0: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x48c) | 0) >>> 0)) | 0; // 6e8af4: mov ecx, dword ptr [esp + 0x48c]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 6e8afb: mov esi, dword ptr [eax]
        R.eax = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8afd: movsx eax, byte ptr [ecx]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8b00: dec eax
        if (R.zf) { pc = 0x6e8b4d; continue; } // 6e8b01: je 0x6e8b4d
        pc = 0x6e8b03; continue;
      case 0x6e8b03:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8b03: dec eax
        if (R.zf) { pc = 0x6e8b25; continue; } // 6e8b04: je 0x6e8b25
        pc = 0x6e8b06; continue;
      case 0x6e8b06:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8b06: dec eax
        if (!R.zf) { pc = 0x6e8c07; continue; } // 6e8b07: jne 0x6e8c07
        pc = 0x6e8b0d; continue;
      case 0x6e8b0d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e8b0d: test esi, esi
        if (R.zf) { pc = 0x6e8c07; continue; } // 6e8b0f: je 0x6e8c07
        pc = 0x6e8b15; continue;
      case 0x6e8b15:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8b15: mov dl, byte ptr [esi + 0x18]
        R.eax = ((R.ecx >>> 0)) | 0; // 6e8b18: mov eax, ecx
        R.sub(((R.edx >>> 0) & 0xff), R.m.u8(((R.eax + 0x1) | 0) >>> 0), 8); // 6e8b1a: cmp dl, byte ptr [eax + 1]
        if (R.cLE) { pc = 0x6e8c07; continue; } // 6e8b1d: jle 0x6e8c07
        pc = 0x6e8b23; continue;
      case 0x6e8b23:
        pc = 0x6e8b8b; continue; // 6e8b23: jmp 0x6e8b8b
      case 0x6e8b25:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e8b25: test esi, esi
        if (R.zf) { pc = 0x6e8c07; continue; } // 6e8b27: je 0x6e8c07
        pc = 0x6e8b2d; continue;
      case 0x6e8b2d:
        R.ecx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8b2d: mov ecx, dword ptr [esp + 0x484]
        R.push(0x1); // 6e8b34: push 1
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6e8b36: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 6e8b39: push edx
        R.push((R.esi >>> 0)); // 6e8b3a: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e8b3b: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e8b40: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8b43: test eax, eax
        if (R.zf) { pc = 0x6e8c07; continue; } // 6e8b45: je 0x6e8c07
        pc = 0x6e8b4b; continue;
      case 0x6e8b4b:
        pc = 0x6e8b8b; continue; // 6e8b4b: jmp 0x6e8b8b
      case 0x6e8b4d:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e8b4d: test esi, esi
        if (R.zf) { pc = 0x6e8c07; continue; } // 6e8b4f: je 0x6e8c07
        pc = 0x6e8b55; continue;
      case 0x6e8b55:
        R.eax = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8b55: mov eax, dword ptr [esp + 0x484]
        R.push(0x1); // 6e8b5c: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6e8b5e: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 6e8b61: push ecx
        R.push((R.esi >>> 0)); // 6e8b62: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e8b63: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e8b68: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8b6b: test eax, eax
        if (R.zf) { pc = 0x6e8c07; continue; } // 6e8b6d: je 0x6e8c07
        pc = 0x6e8b73; continue;
      case 0x6e8b73:
        R.edx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8b73: mov edx, dword ptr [esp + 0x484]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6e8b7a: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 6e8b7d: push eax
        R.push((R.esi >>> 0)); // 6e8b7e: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 6e8b7f: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e8b84: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8b87: test eax, eax
        if (!R.zf) { pc = 0x6e8c07; continue; } // 6e8b89: jne 0x6e8c07
        pc = 0x6e8b8b; continue;
      case 0x6e8b8b:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e8b8b: mov ecx, dword ptr [esp + 0x20]
        R.eax = (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8b8f: movsx eax, byte ptr [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8b94: mov dx, word ptr [ecx + edi]
        R.ecx = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 6e8b98: mov ecx, dword ptr [esp + 0x4b4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e8b9f: test ecx, ecx
        R.m.w8(((R.esp + R.eax + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e8ba1: mov byte ptr [esp + eax + 0x30], bl
        R.m.w16(((R.esp + R.eax * 2 + 0xfc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6e8ba5: mov word ptr [esp + eax*2 + 0xfc], dx
        if (R.zf) { pc = 0x6e8bb4; continue; } // 6e8bad: je 0x6e8bb4
        pc = 0x6e8baf; continue;
      case 0x6e8baf:
        R.ecx = (((R.m.u16(((R.edi) | 0) >>> 0)) << 16 >> 16)) | 0; // 6e8baf: movsx ecx, word ptr [edi]
        pc = 0x6e8bb6; continue; // 6e8bb2: jmp 0x6e8bb6
      case 0x6e8bb4:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e8bb4: xor ecx, ecx
        pc = 0x6e8bb6; continue;
      case 0x6e8bb6:
        R.m.w16(((R.esp + R.eax * 2 + 0x98) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6e8bb6: mov word ptr [esp + eax*2 + 0x98], cx
        R.ecx = (R.m.u32(((R.esp + 0x4b8) | 0) >>> 0)) | 0; // 6e8bbe: mov ecx, dword ptr [esp + 0x4b8]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e8bc5: test ecx, ecx
        if (R.zf) { pc = 0x6e8bd1; continue; } // 6e8bc7: je 0x6e8bd1
        pc = 0x6e8bc9; continue;
      case 0x6e8bc9:
        R.ecx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e8bc9: mov ecx, dword ptr [ebp]
        R.edx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 6e8bcc: mov edx, dword ptr [ebp + 4]
        pc = 0x6e8bd5; continue; // 6e8bcf: jmp 0x6e8bd5
      case 0x6e8bd1:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e8bd1: xor ecx, ecx
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 6e8bd3: xor edx, edx
        pc = 0x6e8bd5; continue;
      case 0x6e8bd5:
        R.m.w32(((R.esp + R.eax * 8 + 0x2f0) | 0) >>> 0, (R.ecx >>> 0)); // 6e8bd5: mov dword ptr [esp + eax*8 + 0x2f0], ecx
        R.ecx = (R.m.u32(((R.esp + 0x4bc) | 0) >>> 0)) | 0; // 6e8bdc: mov ecx, dword ptr [esp + 0x4bc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e8be3: test ecx, ecx
        R.m.w32(((R.esp + R.eax * 8 + 0x2f4) | 0) >>> 0, (R.edx >>> 0)); // 6e8be5: mov dword ptr [esp + eax*8 + 0x2f4], edx
        if (R.zf) { pc = 0x6e8bf7; continue; } // 6e8bec: je 0x6e8bf7
        pc = 0x6e8bee; continue;
      case 0x6e8bee:
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e8bee: mov ecx, dword ptr [esp + 0x24]
        R.ecx = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8bf2: movsx ecx, byte ptr [ecx]
        pc = 0x6e8bf9; continue; // 6e8bf5: jmp 0x6e8bf9
      case 0x6e8bf7:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6e8bf7: xor ecx, ecx
        pc = 0x6e8bf9; continue;
      case 0x6e8bf9:
        R.m.w8(((R.esp + R.eax + 0x64) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e8bf9: mov byte ptr [esp + eax + 0x64], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8bfd: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8c01: inc al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8c03: mov byte ptr [esp + 0x14], al
        pc = 0x6e8c07; continue;
      case 0x6e8c07:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6e8c07: mov eax, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e8c0b: mov ecx, dword ptr [esp + 0x24]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6e8c0f: add eax, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8c12: inc bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6e8c14: mov dword ptr [esp + 0x18], eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8c18: mov al, byte ptr [esp + 0x494]
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 6e8c1f: add edi, 2
        R.ebp = (R.add((R.ebp >>> 0), 0x8, 32)) | 0; // 6e8c22: add ebp, 8
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 6e8c25: inc ecx
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e8c26: cmp bl, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ecx >>> 0)); // 6e8c28: mov dword ptr [esp + 0x24], ecx
        if (R.cL) { pc = 0x6e8af0; continue; } // 6e8c2c: jl 0x6e8af0
        pc = 0x6e8c32; continue;
      case 0x6e8c32:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x498) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8c32: mov al, byte ptr [esp + 0x498]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8c39: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8c3b: test al, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e8c3d: mov byte ptr [esp + 0x18], bl
        if (R.cLE) { pc = 0x6e8cde; continue; } // 6e8c41: jle 0x6e8cde
        pc = 0x6e8c47; continue;
      case 0x6e8c47:
        R.edi = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e8c47: mov edi, dword ptr [esp + 0x4a4]
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8c4e: movsx ebp, al
        pc = 0x6e8c51; continue;
      case 0x6e8c51:
        R.esi = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6e8c51: mov esi, dword ptr [edi]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e8c53: test esi, esi
        if (R.zf) { pc = 0x6e8cd0; continue; } // 6e8c55: je 0x6e8cd0
        pc = 0x6e8c57; continue;
      case 0x6e8c57:
        R.ecx = (R.m.u32(((R.esp + 0x48c) | 0) >>> 0)) | 0; // 6e8c57: mov ecx, dword ptr [esp + 0x48c]
        R.eax = (((R.m.u8(((R.ecx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8c5e: movsx eax, byte ptr [ecx]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8c61: dec eax
        if (R.zf) { pc = 0x6e8c92; continue; } // 6e8c62: je 0x6e8c92
        pc = 0x6e8c64; continue;
      case 0x6e8c64:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8c64: dec eax
        if (R.zf) { pc = 0x6e8c76; continue; } // 6e8c65: je 0x6e8c76
        pc = 0x6e8c67; continue;
      case 0x6e8c67:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8c67: dec eax
        if (!R.zf) { pc = 0x6e8cc4; continue; } // 6e8c68: jne 0x6e8cc4
        pc = 0x6e8c6a; continue;
      case 0x6e8c6a:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8c6a: mov dl, byte ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8c6d: mov al, byte ptr [ecx + 1]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e8c70: cmp dl, al
        if (R.cLE) { pc = 0x6e8cc4; continue; } // 6e8c72: jle 0x6e8cc4
        pc = 0x6e8c74; continue;
      case 0x6e8c74:
        pc = 0x6e8cd0; continue; // 6e8c74: jmp 0x6e8cd0
      case 0x6e8c76:
        R.eax = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8c76: mov eax, dword ptr [esp + 0x484]
        R.push(0x1); // 6e8c7d: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6e8c7f: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 6e8c82: push ecx
        R.push((R.esi >>> 0)); // 6e8c83: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e8c84: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e8c89: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8c8c: test eax, eax
        if (R.zf) { pc = 0x6e8cc4; continue; } // 6e8c8e: je 0x6e8cc4
        pc = 0x6e8c90; continue;
      case 0x6e8c90:
        pc = 0x6e8cd0; continue; // 6e8c90: jmp 0x6e8cd0
      case 0x6e8c92:
        R.edx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8c92: mov edx, dword ptr [esp + 0x484]
        R.push(0x1); // 6e8c99: push 1
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6e8c9b: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 6e8c9e: push eax
        R.push((R.esi >>> 0)); // 6e8c9f: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e8ca0: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e8ca5: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8ca8: test eax, eax
        if (R.zf) { pc = 0x6e8cc4; continue; } // 6e8caa: je 0x6e8cc4
        pc = 0x6e8cac; continue;
      case 0x6e8cac:
        R.ecx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e8cac: mov ecx, dword ptr [esp + 0x484]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6e8cb3: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 6e8cb6: push edx
        R.push((R.esi >>> 0)); // 6e8cb7: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 6e8cb8: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e8cbd: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8cc0: test eax, eax
        if (R.zf) { pc = 0x6e8cd0; continue; } // 6e8cc2: je 0x6e8cd0
        pc = 0x6e8cc4; continue;
      case 0x6e8cc4:
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8cc4: movsx eax, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8cc7: inc bl
        R.m.w32(((R.esp + R.eax * 4 + 0x228) | 0) >>> 0, (R.esi >>> 0)); // 6e8cc9: mov dword ptr [esp + eax*4 + 0x228], esi
        pc = 0x6e8cd0; continue;
      case 0x6e8cd0:
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 6e8cd0: add edi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 6e8cd3: dec ebp
        if (!R.zf) { pc = 0x6e8c51; continue; } // 6e8cd4: jne 0x6e8c51
        pc = 0x6e8cda; continue;
      case 0x6e8cda:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e8cda: mov byte ptr [esp + 0x18], bl
        pc = 0x6e8cde; continue;
      case 0x6e8cde:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8cde: mov dl, byte ptr [esp + 0x49c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8ce5: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6e8ce7: test dl, dl
        if (R.cLE) { pc = 0x6e8d12; continue; } // 6e8ce9: jle 0x6e8d12
        pc = 0x6e8ceb; continue;
      case 0x6e8ceb:
        R.ecx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e8ceb: mov ecx, dword ptr [esp + 0x4a8]
        pc = 0x6e8cf2; continue;
      case 0x6e8cf2:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 6e8cf2: test ecx, ecx
        if (R.zf) { pc = 0x6e8d0e; continue; } // 6e8cf4: je 0x6e8d0e
        pc = 0x6e8cf6; continue;
      case 0x6e8cf6:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8cf6: movsx esi, al
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8cf9: movsx edi, bl
        R.esi = (R.m.u32(((R.ecx + R.esi * 4) | 0) >>> 0)) | 0; // 6e8cfc: mov esi, dword ptr [ecx + esi*4]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8cff: inc bl
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8d01: inc al
        R.m.w32(((R.esp + R.edi * 4 + 0x228) | 0) >>> 0, (R.esi >>> 0)); // 6e8d03: mov dword ptr [esp + edi*4 + 0x228], esi
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6e8d0a: cmp al, dl
        if (R.cL) { pc = 0x6e8cf2; continue; } // 6e8d0c: jl 0x6e8cf2
        pc = 0x6e8d0e; continue;
      case 0x6e8d0e:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e8d0e: mov byte ptr [esp + 0x18], bl
        pc = 0x6e8d12; continue;
      case 0x6e8d12:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 6e8d12: test bl, bl
        if (R.zf) { pc = 0x6e9077; continue; } // 6e8d14: je 0x6e9077
        pc = 0x6e8d1a; continue;
      case 0x6e8d1a:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e8d1a: mov edx, dword ptr [esp + 0x2c]
        R.ecx = (((R.esp + 0x98) | 0)) | 0; // 6e8d1e: lea ecx, [esp + 0x98]
        R.push((R.ecx >>> 0)); // 6e8d25: push ecx
        R.eax = (((R.esp + 0x68) | 0)) | 0; // 6e8d26: lea eax, [esp + 0x68]
        R.push((R.edx >>> 0)); // 6e8d2a: push edx
        R.edx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 6e8d2b: mov edx, dword ptr [esp + 0x490]
        R.ecx = (((R.esp + 0x2f8) | 0)) | 0; // 6e8d32: lea ecx, [esp + 0x2f8]
        R.push((R.eax >>> 0)); // 6e8d39: push eax
        R.eax = (R.m.u32(((R.esp + 0x4cc) | 0) >>> 0)) | 0; // 6e8d3a: mov eax, dword ptr [esp + 0x4cc]
        R.push((R.ecx >>> 0)); // 6e8d41: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x494) | 0) >>> 0)) | 0; // 6e8d42: mov ecx, dword ptr [esp + 0x494]
        R.push(0x0); // 6e8d49: push 0
        R.push((R.edx >>> 0)); // 6e8d4b: push edx
        R.edx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e8d4c: mov edx, dword ptr [esp + 0x4a8]
        R.push((R.eax >>> 0)); // 6e8d53: push eax
        R.push((R.ecx >>> 0)); // 6e8d54: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6e8d55: mov ecx, dword ptr [esp + 0x34]
        R.eax = (((R.esp + 0x180) | 0)) | 0; // 6e8d59: lea eax, [esp + 0x180]
        R.push((R.edx >>> 0)); // 6e8d60: push edx
        R.push((R.eax >>> 0)); // 6e8d61: push eax
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6e8d62: mov eax, dword ptr [esp + 0x40]
        R.push(0x0); // 6e8d66: push 0
        R.edx = (((R.esp + 0x128) | 0)) | 0; // 6e8d68: lea edx, [esp + 0x128]
        R.push((R.ecx >>> 0)); // 6e8d6f: push ecx
        R.push((R.edx >>> 0)); // 6e8d70: push edx
        R.ecx = (((R.esp + 0x25c) | 0)) | 0; // 6e8d71: lea ecx, [esp + 0x25c]
        R.push((R.eax >>> 0)); // 6e8d78: push eax
        R.push((R.ecx >>> 0)); // 6e8d79: push ecx
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6e8d7a: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e8d7f: add esp, 0x3c
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0x0); // 6e8d82: mov dword ptr [esp + 0x20], 0
        pc = 0x6e8d8a; continue;
      case 0x6e8d8a:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8d8a: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8d8e: test al, al
        if (R.zf) { pc = 0x6e8f8f; continue; } // 6e8d90: je 0x6e8f8f
        pc = 0x6e8d96; continue;
      case 0x6e8d96:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8d96: test al, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0xffffffff); // 6e8d98: mov dword ptr [esp + 0x24], 0xffffffff
        if (R.cLE) { pc = 0x6e8f8f; continue; } // 6e8da0: jle 0x6e8f8f
        pc = 0x6e8da6; continue;
      case 0x6e8da6:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8da6: movsx edx, al
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 6e8da9: xor edi, edi
        R.esi = (((R.esp + 0x2f0) | 0)) | 0; // 6e8dab: lea esi, [esp + 0x2f0]
        R.ebx = (((R.esp + 0x160) | 0)) | 0; // 6e8db2: lea ebx, [esp + 0x160]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edx >>> 0)); // 6e8db9: mov dword ptr [esp + 0x28], edx
        pc = 0x6e8dbd; continue;
      case 0x6e8dbd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8dbd: mov al, byte ptr [esp + edi + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6e8dc1: cmp al, 0xff
        if (R.zf) { pc = 0x6e8eb6; continue; } // 6e8dc3: je 0x6e8eb6
        pc = 0x6e8dc9; continue;
      case 0x6e8dc9:
        R.ecx = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e8dc9: mov ecx, dword ptr [esp + 0x4ac]
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8dd0: movsx eax, al
        R.eax = (R.m.u32(((R.ecx + R.eax * 4) | 0) >>> 0)) | 0; // 6e8dd3: mov eax, dword ptr [ecx + eax*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8dd6: test eax, eax
        if (R.zf) { pc = 0x6e8eb6; continue; } // 6e8dd8: je 0x6e8eb6
        pc = 0x6e8dde; continue;
      case 0x6e8dde:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + R.edi * 2 + 0x98) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8dde: mov dx, word ptr [esp + edi*2 + 0x98]
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e8de6: mov ecx, dword ptr [esp + 0x2c]
        R.push(0x0); // 6e8dea: push 0
        R.push((R.edx >>> 0)); // 6e8dec: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8ded: mov dl, byte ptr [esp + edi + 0x6c]
        R.push((R.ecx >>> 0)); // 6e8df1: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6e8df2: mov ecx, dword ptr [esi + 4]
        R.push((R.edx >>> 0)); // 6e8df5: push edx
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e8df6: mov edx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 6e8df8: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x49c) | 0) >>> 0)) | 0; // 6e8df9: mov ecx, dword ptr [esp + 0x49c]
        R.push((R.edx >>> 0)); // 6e8e00: push edx
        R.edx = (R.m.u32(((R.esp + 0x4d8) | 0) >>> 0)) | 0; // 6e8e01: mov edx, dword ptr [esp + 0x4d8]
        R.push(0xffffffff); // 6e8e08: push -1
        R.push((R.ecx >>> 0)); // 6e8e0a: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e8e0b: mov ecx, dword ptr [esp + 0x4a4]
        R.push((R.edx >>> 0)); // 6e8e12: push edx
        R.edx = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 6e8e13: mov edx, dword ptr [esp + 0x4b4]
        R.push((R.ecx >>> 0)); // 6e8e1a: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.edi * 2 + 0x124) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8e1b: mov cx, word ptr [esp + edi*2 + 0x124]
        R.push((R.edx >>> 0)); // 6e8e23: push edx
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6e8e24: mov edx, dword ptr [eax + 0x61]
        R.push((R.ecx >>> 0)); // 6e8e27: push ecx
        R.push(0x0); // 6e8e28: push 0
        R.push((R.edx >>> 0)); // 6e8e2a: push edx
        R.push((R.eax >>> 0)); // 6e8e2b: push eax
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 6e8e2c: call 0x6e2f20
        R.ebp = ((R.eax >>> 0)) | 0; // 6e8e31: mov ebp, eax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 6e8e33: mov eax, dword ptr [ebx]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e8e35: add esp, 0x3c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8e38: test eax, eax
        if (!R.zf) { pc = 0x6e8e43; continue; } // 6e8e3a: jne 0x6e8e43
        pc = 0x6e8e3c; continue;
      case 0x6e8e3c:
        R.eax = (0xfff0bdc0) | 0; // 6e8e3c: mov eax, 0xfff0bdc0
        pc = 0x6e8e99; continue; // 6e8e41: jmp 0x6e8e99
      case 0x6e8e43:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.edi * 2 + 0x98) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8e43: mov cx, word ptr [esp + edi*2 + 0x98]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6e8e4b: mov edx, dword ptr [esp + 0x2c]
        R.push(0x0); // 6e8e4f: push 0
        R.push((R.ecx >>> 0)); // 6e8e51: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + R.edi + 0x6c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8e52: mov cl, byte ptr [esp + edi + 0x6c]
        R.push((R.edx >>> 0)); // 6e8e56: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 6e8e57: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 6e8e5a: push ecx
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e8e5b: mov ecx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 6e8e5d: push edx
        R.edx = (R.m.u32(((R.esp + 0x49c) | 0) >>> 0)) | 0; // 6e8e5e: mov edx, dword ptr [esp + 0x49c]
        R.push((R.ecx >>> 0)); // 6e8e65: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4d8) | 0) >>> 0)) | 0; // 6e8e66: mov ecx, dword ptr [esp + 0x4d8]
        R.push(0xffffffff); // 6e8e6d: push -1
        R.push((R.edx >>> 0)); // 6e8e6f: push edx
        R.edx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e8e70: mov edx, dword ptr [esp + 0x4a4]
        R.push((R.ecx >>> 0)); // 6e8e77: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 6e8e78: mov ecx, dword ptr [esp + 0x4b4]
        R.push((R.edx >>> 0)); // 6e8e7f: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + R.edi * 2 + 0x124) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e8e80: mov dx, word ptr [esp + edi*2 + 0x124]
        R.push((R.ecx >>> 0)); // 6e8e88: push ecx
        R.ecx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6e8e89: mov ecx, dword ptr [eax + 0x61]
        R.push((R.edx >>> 0)); // 6e8e8c: push edx
        R.push(0x0); // 6e8e8d: push 0
        R.push((R.ecx >>> 0)); // 6e8e8f: push ecx
        R.push((R.eax >>> 0)); // 6e8e90: push eax
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 6e8e91: call 0x6e2f20
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e8e96: add esp, 0x3c
        pc = 0x6e8e99; continue;
      case 0x6e8e99:
        R.sub(R.m.u32(((R.esp + 0x24) | 0) >>> 0), 0xffffffff, 32); // 6e8e99: cmp dword ptr [esp + 0x24], -1
        if (R.zf) { pc = 0x6e8eac; continue; } // 6e8e9e: je 0x6e8eac
        pc = 0x6e8ea0; continue;
      case 0x6e8ea0:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e8ea0: mov ecx, dword ptr [esp + 0x20]
        R.edx = ((R.ebp >>> 0)) | 0; // 6e8ea4: mov edx, ebp
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8ea6: sub edx, eax
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6e8ea8: cmp edx, ecx
        if (!R.cL) { pc = 0x6e8eb6; continue; } // 6e8eaa: jge 0x6e8eb6
        pc = 0x6e8eac; continue;
      case 0x6e8eac:
        R.ebp = (R.sub((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 6e8eac: sub ebp, eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 6e8eae: mov dword ptr [esp + 0x24], edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 6e8eb2: mov dword ptr [esp + 0x20], ebp
        pc = 0x6e8eb6; continue;
      case 0x6e8eb6:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e8eb6: mov eax, dword ptr [esp + 0x28]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6e8eba: inc edi
        R.ebx = (R.add((R.ebx >>> 0), 0x4, 32)) | 0; // 6e8ebb: add ebx, 4
        R.esi = (R.add((R.esi >>> 0), 0x8, 32)) | 0; // 6e8ebe: add esi, 8
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e8ec1: dec eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 6e8ec2: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x6e8dbd; continue; } // 6e8ec6: jne 0x6e8dbd
        pc = 0x6e8ecc; continue;
      case 0x6e8ecc:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e8ecc: mov eax, dword ptr [esp + 0x24]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6e8ed0: cmp eax, -1
        if (R.cLE) { pc = 0x6e8f8f; continue; } // 6e8ed3: jle 0x6e8f8f
        pc = 0x6e8ed9; continue;
      case 0x6e8ed9:
        R.edx = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e8ed9: mov edx, dword ptr [esp + 0x4ac]
        R.ecx = (R.m.u32(((R.esp + R.eax * 4 + 0x160) | 0) >>> 0)) | 0; // 6e8ee0: mov ecx, dword ptr [esp + eax*4 + 0x160]
        R.ebx = (((R.esp + R.eax + 0x30) | 0)) | 0; // 6e8ee7: lea ebx, [esp + eax + 0x30]
        R.esi = (((R.esp + R.eax * 4 + 0x160) | 0)) | 0; // 6e8eeb: lea esi, [esp + eax*4 + 0x160]
        R.eax = (((R.m.u8(((R.ebx) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e8ef2: movsx eax, byte ptr [ebx]
        R.m.w32(((R.edx + R.eax * 4) | 0) >>> 0, (R.ecx >>> 0)); // 6e8ef5: mov dword ptr [edx + eax*4], ecx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8ef8: mov dl, byte ptr [esp + 0x49c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8eff: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6e8f01: test dl, dl
        if (R.cLE) { pc = 0x6e8f4c; continue; } // 6e8f03: jle 0x6e8f4c
        pc = 0x6e8f05; continue;
      case 0x6e8f05:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e8f05: mov ecx, dword ptr [esi]
        R.edi = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e8f07: mov edi, dword ptr [esp + 0x4a8]
        pc = 0x6e8f0e; continue;
      case 0x6e8f0e:
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8f0e: movsx ebp, al
        R.sub(R.m.u32(((R.edi + R.ebp * 4) | 0) >>> 0), (R.ecx >>> 0), 32); // 6e8f11: cmp dword ptr [edi + ebp*4], ecx
        if (R.zf) { pc = 0x6e8f1e; continue; } // 6e8f14: je 0x6e8f1e
        pc = 0x6e8f16; continue;
      case 0x6e8f16:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8f16: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6e8f18: cmp al, dl
        if (R.cL) { pc = 0x6e8f0e; continue; } // 6e8f1a: jl 0x6e8f0e
        pc = 0x6e8f1c; continue;
      case 0x6e8f1c:
        pc = 0x6e8f4c; continue; // 6e8f1c: jmp 0x6e8f4c
      case 0x6e8f1e:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8f1e: movsx ecx, dl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8f21: movsx eax, al
        R.ebp = (((R.ecx + -0x1) | 0)) | 0; // 6e8f24: lea ebp, [ecx - 1]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 6e8f27: cmp eax, ebp
        if (!R.cL) { pc = 0x6e8f3c; continue; } // 6e8f29: jge 0x6e8f3c
        pc = 0x6e8f2b; continue;
      case 0x6e8f2b:
        R.ebp = (R.m.u32(((R.edi + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 6e8f2b: mov ebp, dword ptr [edi + ecx*4 - 4]
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, (R.ebp >>> 0)); // 6e8f2f: mov dword ptr [edi + eax*4], ebp
        R.m.w32(((R.edi + R.ecx * 4 + -0x4) | 0) >>> 0, 0x0); // 6e8f32: mov dword ptr [edi + ecx*4 - 4], 0
        pc = 0x6e8f43; continue; // 6e8f3a: jmp 0x6e8f43
      case 0x6e8f3c:
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, 0x0); // 6e8f3c: mov dword ptr [edi + eax*4], 0
        pc = 0x6e8f43; continue;
      case 0x6e8f43:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e8f43: dec dl
        R.m.w8(((R.esp + 0x49c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e8f45: mov byte ptr [esp + 0x49c], dl
        pc = 0x6e8f4c; continue;
      case 0x6e8f4c:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x498) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8f4c: mov cl, byte ptr [esp + 0x498]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 6e8f53: test cl, cl
        if (R.cLE) { pc = 0x6e8f7c; continue; } // 6e8f55: jle 0x6e8f7c
        pc = 0x6e8f57; continue;
      case 0x6e8f57:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6e8f57: mov esi, dword ptr [esi]
        R.eax = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e8f59: mov eax, dword ptr [esp + 0x4a4]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8f60: movsx ecx, cl
        pc = 0x6e8f63; continue;
      case 0x6e8f63:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e8f63: test esi, esi
        if (R.zf) { pc = 0x6e8f76; continue; } // 6e8f65: je 0x6e8f76
        pc = 0x6e8f67; continue;
      case 0x6e8f67:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 6e8f67: cmp dword ptr [eax], esi
        if (!R.zf) { pc = 0x6e8f76; continue; } // 6e8f69: jne 0x6e8f76
        pc = 0x6e8f6b; continue;
      case 0x6e8f6b:
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x1); // 6e8f6b: mov byte ptr [esp + 0x1e], 1
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 6e8f70: mov dword ptr [eax], 0
        pc = 0x6e8f76; continue;
      case 0x6e8f76:
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 6e8f76: add eax, 4
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 6e8f79: dec ecx
        if (!R.zf) { pc = 0x6e8f63; continue; } // 6e8f7a: jne 0x6e8f63
        pc = 0x6e8f7c; continue;
      case 0x6e8f7c:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8f7c: mov al, byte ptr [esp + 0x1f]
        R.m.w8(((R.ebx) | 0) >>> 0, 0xff); // 6e8f80: mov byte ptr [ebx], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e8f83: dec al
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e8f85: mov byte ptr [esp + 0x1f], al
        if (!R.zf) { pc = 0x6e8d8a; continue; } // 6e8f89: jne 0x6e8d8a
        pc = 0x6e8f8f; continue;
      case 0x6e8f8f:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8f8f: mov al, byte ptr [esp + 0x1e]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8f93: test al, al
        if (R.zf) { pc = 0x6e9077; continue; } // 6e8f95: je 0x6e9077
        pc = 0x6e8f9b; continue;
      case 0x6e8f9b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x498) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8f9b: mov al, byte ptr [esp + 0x498]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e8fa2: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8fa4: test al, al
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e8fa6: mov byte ptr [esp + 0x14], dl
        if (R.cLE) { pc = 0x6e8fd2; continue; } // 6e8faa: jle 0x6e8fd2
        pc = 0x6e8fac; continue;
      case 0x6e8fac:
        R.ecx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e8fac: mov ecx, dword ptr [esp + 0x4a4]
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8fb3: movsx esi, al
        pc = 0x6e8fb6; continue;
      case 0x6e8fb6:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e8fb6: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8fb8: test eax, eax
        if (R.zf) { pc = 0x6e8fc8; continue; } // 6e8fba: je 0x6e8fc8
        pc = 0x6e8fbc; continue;
      case 0x6e8fbc:
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8fbc: movsx edi, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8fbf: inc dl
        R.m.w32(((R.esp + R.edi * 4 + 0x160) | 0) >>> 0, (R.eax >>> 0)); // 6e8fc1: mov dword ptr [esp + edi*4 + 0x160], eax
        pc = 0x6e8fc8; continue;
      case 0x6e8fc8:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6e8fc8: add ecx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 6e8fcb: dec esi
        if (!R.zf) { pc = 0x6e8fb6; continue; } // 6e8fcc: jne 0x6e8fb6
        pc = 0x6e8fce; continue;
      case 0x6e8fce:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e8fce: mov byte ptr [esp + 0x14], dl
        pc = 0x6e8fd2; continue;
      case 0x6e8fd2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e8fd2: mov al, byte ptr [esp + 0x49c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e8fd9: test al, al
        if (R.cLE) { pc = 0x6e9003; continue; } // 6e8fdb: jle 0x6e9003
        pc = 0x6e8fdd; continue;
      case 0x6e8fdd:
        R.ecx = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e8fdd: mov ecx, dword ptr [esp + 0x4a8]
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8fe4: movsx esi, al
        pc = 0x6e8fe7; continue;
      case 0x6e8fe7:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e8fe7: mov eax, dword ptr [ecx]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e8fe9: test eax, eax
        if (R.zf) { pc = 0x6e8ff9; continue; } // 6e8feb: je 0x6e8ff9
        pc = 0x6e8fed; continue;
      case 0x6e8fed:
        R.edi = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e8fed: movsx edi, dl
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e8ff0: inc dl
        R.m.w32(((R.esp + R.edi * 4 + 0x160) | 0) >>> 0, (R.eax >>> 0)); // 6e8ff2: mov dword ptr [esp + edi*4 + 0x160], eax
        pc = 0x6e8ff9; continue;
      case 0x6e8ff9:
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 6e8ff9: add ecx, 4
        R.esi = (R.incdec((R.esi >>> 0), -1, 32)) | 0; // 6e8ffc: dec esi
        if (!R.zf) { pc = 0x6e8fe7; continue; } // 6e8ffd: jne 0x6e8fe7
        pc = 0x6e8fff; continue;
      case 0x6e8fff:
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e8fff: mov byte ptr [esp + 0x14], dl
        pc = 0x6e9003; continue;
      case 0x6e9003:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6e9003: test dl, dl
        if (R.zf) { pc = 0x6e9077; continue; } // 6e9005: je 0x6e9077
        pc = 0x6e9007; continue;
      case 0x6e9007:
        R.eax = (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9007: movsx eax, byte ptr [esp + 0x494]
        R.ecx = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 6e900f: mov ecx, dword ptr [esp + 0x4b4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 6e9016: lea edx, [ecx + eax*2]
        R.ecx = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 6e9019: mov ecx, dword ptr [esp + 0x488]
        R.push((R.edx >>> 0)); // 6e9020: push edx
        R.edx = (R.m.u32(((R.esp + 0x4c4) | 0) >>> 0)) | 0; // 6e9021: mov edx, dword ptr [esp + 0x4c4]
        R.push(0x0); // 6e9028: push 0
        R.push(0x0); // 6e902a: push 0
        R.push(0x0); // 6e902c: push 0
        R.push(0x0); // 6e902e: push 0
        R.push((R.ecx >>> 0)); // 6e9030: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x49c) | 0) >>> 0)) | 0; // 6e9031: mov ecx, dword ptr [esp + 0x49c]
        R.push((R.edx >>> 0)); // 6e9038: push edx
        R.edx = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e9039: mov edx, dword ptr [esp + 0x4ac]
        R.push((R.ecx >>> 0)); // 6e9040: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4cc) | 0) >>> 0)) | 0; // 6e9041: mov ecx, dword ptr [esp + 0x4cc]
        R.push((R.edx >>> 0)); // 6e9048: push edx
        R.edx = (((R.ecx + R.eax * 4) | 0)) | 0; // 6e9049: lea edx, [ecx + eax*4]
        R.ecx = (R.m.u32(((R.esp + 0x4bc) | 0) >>> 0)) | 0; // 6e904c: mov ecx, dword ptr [esp + 0x4bc]
        R.push((R.edx >>> 0)); // 6e9053: push edx
        R.edx = (R.m.u32(((R.esp + 0x4d8) | 0) >>> 0)) | 0; // 6e9054: mov edx, dword ptr [esp + 0x4d8]
        R.push(0x0); // 6e905b: push 0
        R.push((R.ecx >>> 0)); // 6e905d: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 6e905e: mov ecx, dword ptr [esp + 0x44]
        R.eax = (((R.edx + R.eax * 2) | 0)) | 0; // 6e9062: lea eax, [edx + eax*2]
        R.push((R.eax >>> 0)); // 6e9065: push eax
        R.edx = (((R.esp + 0x194) | 0)) | 0; // 6e9066: lea edx, [esp + 0x194]
        R.push((R.ecx >>> 0)); // 6e906d: push ecx
        R.push((R.edx >>> 0)); // 6e906e: push edx
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6e906f: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e9074: add esp, 0x3c
        pc = 0x6e9077; continue;
      case 0x6e9077:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9077: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e907b: test al, al
        if (R.zf) { pc = 0x6e9447; continue; } // 6e907d: je 0x6e9447
        pc = 0x6e9083; continue;
      case 0x6e9083:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x498) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9083: mov dl, byte ptr [esp + 0x498]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e908a: xor bl, bl
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6e908c: test dl, dl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 6e908e: mov byte ptr [esp + 0x14], 0
        if (R.cLE) { pc = 0x6e9192; continue; } // 6e9093: jle 0x6e9192
        pc = 0x6e9099; continue;
      case 0x6e9099:
        R.eax = (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e9099: movsx eax, byte ptr [esp + 0x494]
        R.ecx = (R.m.u32(((R.esp + 0x4b4) | 0) >>> 0)) | 0; // 6e90a1: mov ecx, dword ptr [esp + 0x4b4]
        R.edx = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e90a8: mov edx, dword ptr [esp + 0x4ac]
        R.edi = (((R.ecx + R.eax * 2) | 0)) | 0; // 6e90af: lea edi, [ecx + eax*2]
        R.ebp = (((R.edx + R.eax * 4) | 0)) | 0; // 6e90b2: lea ebp, [edx + eax*4]
        R.eax = (R.m.u32(((R.esp + 0x4b0) | 0) >>> 0)) | 0; // 6e90b5: mov eax, dword ptr [esp + 0x4b0]
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e90bc: sub eax, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 6e90be: mov dword ptr [esp + 0x20], eax
        pc = 0x6e90c2; continue;
      case 0x6e90c2:
        R.eax = (R.m.u32(((R.esp + 0x48c) | 0) >>> 0)) | 0; // 6e90c2: mov eax, dword ptr [esp + 0x48c]
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e90c9: mov esi, dword ptr [ebp]
        R.eax = (((R.m.u8(((R.eax) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e90cc: movsx eax, byte ptr [eax]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e90cf: dec eax
        if (R.zf) { pc = 0x6e9119; continue; } // 6e90d0: je 0x6e9119
        pc = 0x6e90d2; continue;
      case 0x6e90d2:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e90d2: dec eax
        if (R.zf) { pc = 0x6e90f9; continue; } // 6e90d3: je 0x6e90f9
        pc = 0x6e90d5; continue;
      case 0x6e90d5:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e90d5: dec eax
        if (!R.zf) { pc = 0x6e917b; continue; } // 6e90d6: jne 0x6e917b
        pc = 0x6e90dc; continue;
      case 0x6e90dc:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e90dc: test esi, esi
        if (R.zf) { pc = 0x6e917b; continue; } // 6e90de: je 0x6e917b
        pc = 0x6e90e4; continue;
      case 0x6e90e4:
        R.edx = (R.m.u32(((R.esp + 0x48c) | 0) >>> 0)) | 0; // 6e90e4: mov edx, dword ptr [esp + 0x48c]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e90eb: mov cl, byte ptr [esi + 0x18]
        R.sub(((R.ecx >>> 0) & 0xff), R.m.u8(((R.edx + 0x1) | 0) >>> 0), 8); // 6e90ee: cmp cl, byte ptr [edx + 1]
        if (R.cLE) { pc = 0x6e917b; continue; } // 6e90f1: jle 0x6e917b
        pc = 0x6e90f7; continue;
      case 0x6e90f7:
        pc = 0x6e914f; continue; // 6e90f7: jmp 0x6e914f
      case 0x6e90f9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e90f9: test esi, esi
        if (R.zf) { pc = 0x6e917b; continue; } // 6e90fb: je 0x6e917b
        pc = 0x6e90fd; continue;
      case 0x6e90fd:
        R.eax = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e90fd: mov eax, dword ptr [esp + 0x484]
        R.push(0x1); // 6e9104: push 1
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 6e9106: mov ecx, dword ptr [eax + 0x53]
        R.push((R.ecx >>> 0)); // 6e9109: push ecx
        R.push((R.esi >>> 0)); // 6e910a: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e910b: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e9110: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9113: test eax, eax
        if (R.zf) { pc = 0x6e917b; continue; } // 6e9115: je 0x6e917b
        pc = 0x6e9117; continue;
      case 0x6e9117:
        pc = 0x6e914f; continue; // 6e9117: jmp 0x6e914f
      case 0x6e9119:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e9119: test esi, esi
        if (R.zf) { pc = 0x6e917b; continue; } // 6e911b: je 0x6e917b
        pc = 0x6e911d; continue;
      case 0x6e911d:
        R.edx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e911d: mov edx, dword ptr [esp + 0x484]
        R.push(0x1); // 6e9124: push 1
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 6e9126: mov eax, dword ptr [edx + 0x53]
        R.push((R.eax >>> 0)); // 6e9129: push eax
        R.push((R.esi >>> 0)); // 6e912a: push esi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 6e912b: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 6e9130: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e9133: test eax, eax
        if (R.zf) { pc = 0x6e917b; continue; } // 6e9135: je 0x6e917b
        pc = 0x6e9137; continue;
      case 0x6e9137:
        R.ecx = (R.m.u32(((R.esp + 0x484) | 0) >>> 0)) | 0; // 6e9137: mov ecx, dword ptr [esp + 0x484]
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 6e913e: mov edx, dword ptr [ecx + 0x53]
        R.push((R.edx >>> 0)); // 6e9141: push edx
        R.push((R.esi >>> 0)); // 6e9142: push esi
        R.call(0x53d740, { n: 2, thisEcx: false, calleeClean: false }); // 6e9143: call 0x53d740
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 6e9148: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e914b: test eax, eax
        if (!R.zf) { pc = 0x6e917b; continue; } // 6e914d: jne 0x6e917b
        pc = 0x6e914f; continue;
      case 0x6e914f:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e914f: mov cl, byte ptr [esp + 0x14]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e9153: mov edx, dword ptr [esp + 0x20]
        R.eax = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e9157: movsx eax, cl
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi + R.edx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e915a: mov dx, word ptr [edi + edx]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e915e: inc cl
        R.m.w16(((R.esp + R.eax * 2 + 0xfc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6e9160: mov word ptr [esp + eax*2 + 0xfc], dx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e9168: mov dx, word ptr [edi]
        R.m.w16(((R.esp + R.eax * 2 + 0x98) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 6e916b: mov word ptr [esp + eax*2 + 0x98], dx
        R.m.w8(((R.esp + R.eax + 0x30) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6e9173: mov byte ptr [esp + eax + 0x30], bl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6e9177: mov byte ptr [esp + 0x14], cl
        pc = 0x6e917b; continue;
      case 0x6e917b:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x498) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e917b: mov dl, byte ptr [esp + 0x498]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e9182: inc bl
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6e9184: add ebp, 4
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 6e9187: add edi, 2
        R.sub(((R.ebx >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6e918a: cmp bl, dl
        if (R.cL) { pc = 0x6e90c2; continue; } // 6e918c: jl 0x6e90c2
        pc = 0x6e9192; continue;
      case 0x6e9192:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9192: mov al, byte ptr [esp + 0x49c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e9199: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e919b: test al, al
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 6e919d: mov byte ptr [esp + 0x18], 0
        if (R.cLE) { pc = 0x6e9447; continue; } // 6e91a2: jle 0x6e9447
        pc = 0x6e91a8; continue;
      case 0x6e91a8:
        R.esi = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e91a8: mov esi, dword ptr [esp + 0x4a8]
        pc = 0x6e91af; continue;
      case 0x6e91af:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6e91af: test esi, esi
        if (R.zf) { pc = 0x6e9215; continue; } // 6e91b1: je 0x6e9215
        pc = 0x6e91b3; continue;
      case 0x6e91b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e91b3: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6e91b5: test dl, dl
        if (R.cLE) { pc = 0x6e91e5; continue; } // 6e91b7: jle 0x6e91e5
        pc = 0x6e91b9; continue;
      case 0x6e91b9:
        R.ecx = (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e91b9: movsx ecx, byte ptr [esp + 0x494]
        R.edi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e91c1: movsx edi, bl
        R.esi = (R.m.u32(((R.esi + R.edi * 4) | 0) >>> 0)) | 0; // 6e91c4: mov esi, dword ptr [esi + edi*4]
        R.edi = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e91c7: mov edi, dword ptr [esp + 0x4ac]
        pc = 0x6e91ce; continue;
      case 0x6e91ce:
        R.ebp = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e91ce: movsx ebp, al
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 6e91d1: add ebp, ecx
        R.sub((R.esi >>> 0), R.m.u32(((R.edi + R.ebp * 4) | 0) >>> 0), 32); // 6e91d3: cmp esi, dword ptr [edi + ebp*4]
        if (R.zf) { pc = 0x6e9201; continue; } // 6e91d6: je 0x6e9201
        pc = 0x6e91d8; continue;
      case 0x6e91d8:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e91d8: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6e91da: cmp al, dl
        if (R.cL) { pc = 0x6e91ce; continue; } // 6e91dc: jl 0x6e91ce
        pc = 0x6e91de; continue;
      case 0x6e91de:
        R.esi = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e91de: mov esi, dword ptr [esp + 0x4a8]
        pc = 0x6e91e5; continue;
      case 0x6e91e5:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e91e5: mov al, byte ptr [esp + 0x18]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e91e9: movsx ecx, bl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e91ec: movsx edi, al
        R.ecx = (R.m.u32(((R.esi + R.ecx * 4) | 0) >>> 0)) | 0; // 6e91ef: mov ecx, dword ptr [esi + ecx*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e91f2: inc al
        R.m.w32(((R.esp + R.edi * 4 + 0x228) | 0) >>> 0, (R.ecx >>> 0)); // 6e91f4: mov dword ptr [esp + edi*4 + 0x228], ecx
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e91fb: mov byte ptr [esp + 0x18], al
        pc = 0x6e9208; continue; // 6e91ff: jmp 0x6e9208
      case 0x6e9201:
        R.esi = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e9201: mov esi, dword ptr [esp + 0x4a8]
        pc = 0x6e9208; continue;
      case 0x6e9208:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9208: mov al, byte ptr [esp + 0x49c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e920f: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 6e9211: cmp bl, al
        if (R.cL) { pc = 0x6e91af; continue; } // 6e9213: jl 0x6e91af
        pc = 0x6e9215; continue;
      case 0x6e9215:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9215: mov al, byte ptr [esp + 0x18]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9219: test al, al
        if (R.zf) { pc = 0x6e9447; continue; } // 6e921b: je 0x6e9447
        pc = 0x6e9221; continue;
      case 0x6e9221:
        R.eax = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 6e9221: mov eax, dword ptr [esp + 0x488]
        R.ecx = (R.m.u32(((R.esp + 0x4c0) | 0) >>> 0)) | 0; // 6e9228: mov ecx, dword ptr [esp + 0x4c0]
        R.edx = (((R.esp + 0x98) | 0)) | 0; // 6e922f: lea edx, [esp + 0x98]
        R.push((R.edx >>> 0)); // 6e9236: push edx
        R.edx = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 6e9237: mov edx, dword ptr [esp + 0x488]
        R.push(0x0); // 6e923e: push 0
        R.push(0x0); // 6e9240: push 0
        R.push(0x0); // 6e9242: push 0
        R.push(0x0); // 6e9244: push 0
        R.push((R.eax >>> 0)); // 6e9246: push eax
        R.eax = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e9247: mov eax, dword ptr [esp + 0x4a8]
        R.push((R.ecx >>> 0)); // 6e924e: push ecx
        R.push((R.edx >>> 0)); // 6e924f: push edx
        R.edx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 6e9250: mov edx, dword ptr [esp + 0x34]
        R.ecx = (((R.esp + 0x180) | 0)) | 0; // 6e9254: lea ecx, [esp + 0x180]
        R.push((R.eax >>> 0)); // 6e925b: push eax
        R.push((R.ecx >>> 0)); // 6e925c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 6e925d: mov ecx, dword ptr [esp + 0x40]
        R.push(0x0); // 6e9261: push 0
        R.eax = (((R.esp + 0x128) | 0)) | 0; // 6e9263: lea eax, [esp + 0x128]
        R.push((R.edx >>> 0)); // 6e926a: push edx
        R.push((R.eax >>> 0)); // 6e926b: push eax
        R.edx = (((R.esp + 0x25c) | 0)) | 0; // 6e926c: lea edx, [esp + 0x25c]
        R.push((R.ecx >>> 0)); // 6e9273: push ecx
        R.push((R.edx >>> 0)); // 6e9274: push edx
        R.call(0x6e2000, { n: 15, thisEcx: false, calleeClean: false }); // 6e9275: call 0x6e2000
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e927a: add esp, 0x3c
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x0); // 6e927d: mov dword ptr [esp + 0x28], 0
        pc = 0x6e9285; continue;
      case 0x6e9285:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9285: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6e9289: test al, al
        if (R.zf) { pc = 0x6e9447; continue; } // 6e928b: je 0x6e9447
        pc = 0x6e9291; continue;
      case 0x6e9291:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, 0xffffffff); // 6e9291: mov dword ptr [esp + 0x20], 0xffffffff
        if (R.cLE) { pc = 0x6e9447; continue; } // 6e9299: jle 0x6e9447
        pc = 0x6e929f; continue;
      case 0x6e929f:
        R.ebx = (R.m.u32(((R.esp + 0x490) | 0) >>> 0)) | 0; // 6e929f: mov ebx, dword ptr [esp + 0x490]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 6e92a6: xor esi, esi
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e92a8: movsx eax, al
        R.ebp = (((R.esp + 0x160) | 0)) | 0; // 6e92ab: lea ebp, [esp + 0x160]
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6e92b2: mov dword ptr [esp + 0x24], eax
        pc = 0x6e92b6; continue;
      case 0x6e92b6:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x30) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e92b6: mov al, byte ptr [esp + esi + 0x30]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6e92ba: cmp al, 0xff
        if (R.zf) { pc = 0x6e939a; continue; } // 6e92bc: je 0x6e939a
        pc = 0x6e92c2; continue;
      case 0x6e92c2:
        R.edx = (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e92c2: movsx edx, byte ptr [esp + 0x494]
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e92ca: movsx ecx, al
        R.eax = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e92cd: mov eax, dword ptr [esp + 0x4ac]
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 6e92d4: add ecx, edx
        R.eax = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 6e92d6: mov eax, dword ptr [eax + ecx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e92d9: test eax, eax
        if (R.zf) { pc = 0x6e939a; continue; } // 6e92db: je 0x6e939a
        pc = 0x6e92e1; continue;
      case 0x6e92e1:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x98) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e92e1: mov cx, word ptr [esp + esi*2 + 0x98]
        R.edx = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 6e92e9: mov edx, dword ptr [esp + 0x488]
        R.push(0x0); // 6e92f0: push 0
        R.push((R.ecx >>> 0)); // 6e92f2: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c8) | 0) >>> 0)) | 0; // 6e92f3: mov ecx, dword ptr [esp + 0x4c8]
        R.push(0x0); // 6e92fa: push 0
        R.push(0x0); // 6e92fc: push 0
        R.push(0x0); // 6e92fe: push 0
        R.push(0x0); // 6e9300: push 0
        R.push(0xffffffff); // 6e9302: push -1
        R.push((R.edx >>> 0)); // 6e9304: push edx
        R.edx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e9305: mov edx, dword ptr [esp + 0x4a4]
        R.push((R.ecx >>> 0)); // 6e930c: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x120) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e930d: mov cx, word ptr [esp + esi*2 + 0x120]
        R.push((R.edx >>> 0)); // 6e9315: push edx
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6e9316: mov edx, dword ptr [eax + 0x61]
        R.push((R.ebx >>> 0)); // 6e9319: push ebx
        R.push((R.ecx >>> 0)); // 6e931a: push ecx
        R.push(0x0); // 6e931b: push 0
        R.push((R.edx >>> 0)); // 6e931d: push edx
        R.push((R.eax >>> 0)); // 6e931e: push eax
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 6e931f: call 0x6e2f20
        R.edi = ((R.eax >>> 0)) | 0; // 6e9324: mov edi, eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6e9326: mov eax, dword ptr [ebp]
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e9329: add esp, 0x3c
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6e932c: test eax, eax
        if (!R.zf) { pc = 0x6e9337; continue; } // 6e932e: jne 0x6e9337
        pc = 0x6e9330; continue;
      case 0x6e9330:
        R.eax = (0xfff0bdc0) | 0; // 6e9330: mov eax, 0xfff0bdc0
        pc = 0x6e937d; continue; // 6e9335: jmp 0x6e937d
      case 0x6e9337:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x98) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e9337: mov cx, word ptr [esp + esi*2 + 0x98]
        R.edx = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 6e933f: mov edx, dword ptr [esp + 0x488]
        R.push(0x0); // 6e9346: push 0
        R.push((R.ecx >>> 0)); // 6e9348: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x4c8) | 0) >>> 0)) | 0; // 6e9349: mov ecx, dword ptr [esp + 0x4c8]
        R.push(0x0); // 6e9350: push 0
        R.push(0x0); // 6e9352: push 0
        R.push(0x0); // 6e9354: push 0
        R.push(0x0); // 6e9356: push 0
        R.push(0xffffffff); // 6e9358: push -1
        R.push((R.edx >>> 0)); // 6e935a: push edx
        R.edx = (R.m.u32(((R.esp + 0x4a4) | 0) >>> 0)) | 0; // 6e935b: mov edx, dword ptr [esp + 0x4a4]
        R.push((R.ecx >>> 0)); // 6e9362: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + R.esi * 2 + 0x120) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6e9363: mov cx, word ptr [esp + esi*2 + 0x120]
        R.push((R.edx >>> 0)); // 6e936b: push edx
        R.edx = (R.m.u32(((R.eax + 0x61) | 0) >>> 0)) | 0; // 6e936c: mov edx, dword ptr [eax + 0x61]
        R.push((R.ebx >>> 0)); // 6e936f: push ebx
        R.push((R.ecx >>> 0)); // 6e9370: push ecx
        R.push(0x0); // 6e9371: push 0
        R.push((R.edx >>> 0)); // 6e9373: push edx
        R.push((R.eax >>> 0)); // 6e9374: push eax
        R.call(0x6e2f20, { n: 15, thisEcx: false, calleeClean: false }); // 6e9375: call 0x6e2f20
        R.esp = (R.add((R.esp >>> 0), 0x3c, 32)) | 0; // 6e937a: add esp, 0x3c
        pc = 0x6e937d; continue;
      case 0x6e937d:
        R.sub(R.m.u32(((R.esp + 0x20) | 0) >>> 0), 0xffffffff, 32); // 6e937d: cmp dword ptr [esp + 0x20], -1
        if (R.zf) { pc = 0x6e9390; continue; } // 6e9382: je 0x6e9390
        pc = 0x6e9384; continue;
      case 0x6e9384:
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 6e9384: mov edx, dword ptr [esp + 0x28]
        R.ecx = ((R.edi >>> 0)) | 0; // 6e9388: mov ecx, edi
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e938a: sub ecx, eax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 6e938c: cmp ecx, edx
        if (!R.cL) { pc = 0x6e939a; continue; } // 6e938e: jge 0x6e939a
        pc = 0x6e9390; continue;
      case 0x6e9390:
        R.edi = (R.sub((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 6e9390: sub edi, eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 6e9392: mov dword ptr [esp + 0x20], esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 6e9396: mov dword ptr [esp + 0x28], edi
        pc = 0x6e939a; continue;
      case 0x6e939a:
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 6e939a: mov eax, dword ptr [esp + 0x24]
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 6e939e: inc esi
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 6e939f: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6e93a2: dec eax
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 6e93a3: mov dword ptr [esp + 0x24], eax
        if (!R.zf) { pc = 0x6e92b6; continue; } // 6e93a7: jne 0x6e92b6
        pc = 0x6e93ad; continue;
      case 0x6e93ad:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6e93ad: mov eax, dword ptr [esp + 0x20]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 6e93b1: cmp eax, -1
        if (R.cLE) { pc = 0x6e9447; continue; } // 6e93b4: jle 0x6e9447
        pc = 0x6e93ba; continue;
      case 0x6e93ba:
        R.edx = (((R.m.u8(((R.esp + R.eax + 0x30) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e93ba: movsx edx, byte ptr [esp + eax + 0x30]
        R.edi = (R.m.u32(((R.esp + 0x4ac) | 0) >>> 0)) | 0; // 6e93bf: mov edi, dword ptr [esp + 0x4ac]
        R.esi = (((R.esp + R.eax + 0x30) | 0)) | 0; // 6e93c6: lea esi, [esp + eax + 0x30]
        R.ecx = (((R.esp + R.eax * 4 + 0x160) | 0)) | 0; // 6e93ca: lea ecx, [esp + eax*4 + 0x160]
        R.eax = (((R.m.u8(((R.esp + 0x494) | 0) >>> 0)) << 24 >> 24)) | 0; // 6e93d1: movsx eax, byte ptr [esp + 0x494]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6e93d9: add edx, eax
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e93db: mov eax, dword ptr [ecx]
        R.m.w32(((R.edi + R.edx * 4) | 0) >>> 0, (R.eax >>> 0)); // 6e93dd: mov dword ptr [edi + edx*4], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x49c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e93e0: mov dl, byte ptr [esp + 0x49c]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 6e93e7: xor al, al
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6e93e9: test dl, dl
        if (R.cLE) { pc = 0x6e9434; continue; } // 6e93eb: jle 0x6e9434
        pc = 0x6e93ed; continue;
      case 0x6e93ed:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 6e93ed: mov ecx, dword ptr [ecx]
        R.edi = (R.m.u32(((R.esp + 0x4a8) | 0) >>> 0)) | 0; // 6e93ef: mov edi, dword ptr [esp + 0x4a8]
        pc = 0x6e93f6; continue;
      case 0x6e93f6:
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e93f6: movsx ebx, al
        R.sub(R.m.u32(((R.edi + R.ebx * 4) | 0) >>> 0), (R.ecx >>> 0), 32); // 6e93f9: cmp dword ptr [edi + ebx*4], ecx
        if (R.zf) { pc = 0x6e9406; continue; } // 6e93fc: je 0x6e9406
        pc = 0x6e93fe; continue;
      case 0x6e93fe:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 6e93fe: inc al
        R.sub(((R.eax >>> 0) & 0xff), ((R.edx >>> 0) & 0xff), 8); // 6e9400: cmp al, dl
        if (R.cL) { pc = 0x6e93f6; continue; } // 6e9402: jl 0x6e93f6
        pc = 0x6e9404; continue;
      case 0x6e9404:
        pc = 0x6e9434; continue; // 6e9404: jmp 0x6e9434
      case 0x6e9406:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e9406: movsx ecx, dl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6e9409: movsx eax, al
        R.ebx = (((R.ecx + -0x1) | 0)) | 0; // 6e940c: lea ebx, [ecx - 1]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6e940f: cmp eax, ebx
        if (!R.cL) { pc = 0x6e9424; continue; } // 6e9411: jge 0x6e9424
        pc = 0x6e9413; continue;
      case 0x6e9413:
        R.ebx = (R.m.u32(((R.edi + R.ecx * 4 + -0x4) | 0) >>> 0)) | 0; // 6e9413: mov ebx, dword ptr [edi + ecx*4 - 4]
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, (R.ebx >>> 0)); // 6e9417: mov dword ptr [edi + eax*4], ebx
        R.m.w32(((R.edi + R.ecx * 4 + -0x4) | 0) >>> 0, 0x0); // 6e941a: mov dword ptr [edi + ecx*4 - 4], 0
        pc = 0x6e942b; continue; // 6e9422: jmp 0x6e942b
      case 0x6e9424:
        R.m.w32(((R.edi + R.eax * 4) | 0) >>> 0, 0x0); // 6e9424: mov dword ptr [edi + eax*4], 0
        pc = 0x6e942b; continue;
      case 0x6e942b:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e942b: dec dl
        R.m.w8(((R.esp + 0x49c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 6e942d: mov byte ptr [esp + 0x49c], dl
        pc = 0x6e9434; continue;
      case 0x6e9434:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6e9434: mov al, byte ptr [esp + 0x13]
        R.m.w8(((R.esi) | 0) >>> 0, 0xff); // 6e9438: mov byte ptr [esi], 0xff
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 6e943b: dec al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 6e943d: mov byte ptr [esp + 0x13], al
        if (!R.zf) { pc = 0x6e9285; continue; } // 6e9441: jne 0x6e9285
        pc = 0x6e9447; continue;
      case 0x6e9447:
        R.edi = (R.pop()) | 0; // 6e9447: pop edi
        R.esi = (R.pop()) | 0; // 6e9448: pop esi
        R.ebp = (R.pop()) | 0; // 6e9449: pop ebp
        R.ebx = (R.pop()) | 0; // 6e944a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x470, 32)) | 0; // 6e944b: add esp, 0x470
        return R.ret(0); // 6e9451: ret 
      default: throw new Error(`f_6e8910: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
