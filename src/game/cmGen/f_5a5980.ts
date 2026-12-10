// 0x5a5980 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 418f60=2tc, 419840=3tc, 4cf5a0=1tc, 4cf5f0=2tc, 544410=2, 547810=2, 547af0=3, 547e70=3, 54a110=0t, 54c5b0=2tc, 54c770=2tc, 56a100=4tc, 5a69b0=3tc, 5a74b0=5c, 600a50=5, 68d0d0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 866f60=0t, 8676d0=1tc, 8676f0=0t, 867700=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a5980(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a5980;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5a5980:
        R.push(0xffffffff); // 5a5980: push -1
        R.push(0x95935d); // 5a5982: push 0x95935d
        R.eax = (0) | 0; // 5a5987: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5a598d: push eax
        /* fs */ // 5a598e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x134, 32)) | 0; // 5a5995: sub esp, 0x134
        R.push((R.ebx >>> 0)); // 5a599b: push ebx
        R.push((R.ebp >>> 0)); // 5a599c: push ebp
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 5a599d: mov dword ptr [esp + 0x14], ecx
        R.push((R.esi >>> 0)); // 5a59a1: push esi
        R.push((R.edi >>> 0)); // 5a59a2: push edi
        R.ecx = (((R.esp + 0x46) | 0)) | 0; // 5a59a3: lea ecx, [esp + 0x46]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5a59a7: call 0x54a110
        R.esi = (R.m.u32(((R.esp + 0x154) | 0) >>> 0)) | 0; // 5a59ac: mov esi, dword ptr [esp + 0x154]
        R.m.w32(((R.esp + 0x14c) | 0) >>> 0, 0x0); // 5a59b3: mov dword ptr [esp + 0x14c], 0
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5a59be: test esi, esi
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x1); // 5a59c0: mov byte ptr [esp + 0x1b], 1
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x0); // 5a59c5: mov byte ptr [esp + 0x14], 0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 5a59ca: mov byte ptr [esp + 0x13], 0
        if (R.zf) { pc = 0x5a6991; continue; } // 5a59cf: je 0x5a6991
        pc = 0x5a59d5; continue;
      case 0x5a59d5:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a59d5: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a59d8: test eax, eax
        if (R.zf) { pc = 0x5a6991; continue; } // 5a59da: je 0x5a6991
        pc = 0x5a59e0; continue;
      case 0x5a59e0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a59e0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5a59e2: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5a59e8: cmp eax, ecx
        if (!R.cL) { pc = 0x5a6991; continue; } // 5a59ea: jge 0x5a6991
        pc = 0x5a59f0; continue;
      case 0x5a59f0:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a59f0: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5a59f6: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5a59f7: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a59fc: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5a59fe: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5a6991; continue; } // 5a5a03: je 0x5a6991
        pc = 0x5a5a09; continue;
      case 0x5a5a09:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5a5a09: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5a5a0c: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5a12: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a5a14: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5a5a17: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5a1a: add ecx, eax
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 5a5a1c: lea ebx, [edx + ecx*4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5a5a1f: test ebx, ebx
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebx >>> 0)); // 5a5a21: mov dword ptr [esp + 0x30], ebx
        if (R.zf) { pc = 0x5a6991; continue; } // 5a5a25: je 0x5a6991
        pc = 0x5a5a2b; continue;
      case 0x5a5a2b:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a5a2b: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 5a5a31: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 5a5a32: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5a37: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 5a5a39: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x5a5a58; continue; } // 5a5a3e: je 0x5a5a58
        pc = 0x5a5a40; continue;
      case 0x5a5a40:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5a5a40: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 5a5a43: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a5a49: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 5a5a4c: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5a4f: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5a51: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5a5a53: lea eax, [edx + ecx*4]
        pc = 0x5a5a5a; continue; // 5a5a56: jmp 0x5a5a5a
      case 0x5a5a58:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a5a58: xor eax, eax
        pc = 0x5a5a5a; continue;
      case 0x5a5a5a:
        R.ebp = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a5a5a: mov ebp, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a5a5c: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 5a5a62: push ebx
        R.push((R.esi >>> 0)); // 5a5a63: push esi
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ebp >>> 0)); // 5a5a64: mov dword ptr [esp + 0x30], ebp
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5a5a68: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 5a5a6d: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a5a6f: test edi, edi
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 5a5a71: mov dword ptr [esp + 0x20], edi
        if (R.zf) { pc = 0x5a6991; continue; } // 5a5a75: je 0x5a6991
        pc = 0x5a5a7b; continue;
      case 0x5a5a7b:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5a7b: mov al, byte ptr [esp + 0x15c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a5a82: test al, al
        if (R.zf) { pc = 0x5a5a8a; continue; } // 5a5a84: je 0x5a5a8a
        pc = 0x5a5a86; continue;
      case 0x5a5a86:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5a5a86: cmp al, 1
        if (!R.zf) { pc = 0x5a5aa4; continue; } // 5a5a88: jne 0x5a5aa4
        pc = 0x5a5a8a; continue;
      case 0x5a5a8a:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5a5a8a: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5a5a90: push 0
        R.push((R.esi >>> 0)); // 5a5a92: push esi
        R.call(0x418f60, { n: 2, thisEcx: true, calleeClean: true }); // 5a5a93: call 0x418f60
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a5a98: test al, al
        if (R.zf) { pc = 0x5a5aa4; continue; } // 5a5a9a: je 0x5a5aa4
        pc = 0x5a5a9c; continue;
      case 0x5a5a9c:
        R.m.w8(((R.esp + 0x15c) | 0) >>> 0, 0x5); // 5a5a9c: mov byte ptr [esp + 0x15c], 5
        pc = 0x5a5aa4; continue;
      case 0x5a5aa4:
        R.eax = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 5a5aa4: mov eax, dword ptr [esp + 0x15c]
        R.ecx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5a5aab: mov ecx, dword ptr [esp + 0x158]
        R.push((R.eax >>> 0)); // 5a5ab2: push eax
        R.push((R.ecx >>> 0)); // 5a5ab3: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5a5ab4: mov ecx, dword ptr [esp + 0x24]
        R.push((R.esi >>> 0)); // 5a5ab8: push esi
        R.call(0x5a69b0, { n: 3, thisEcx: true, calleeClean: true }); // 5a5ab9: call 0x5a69b0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a5abe: test al, al
        R.m.w8(((R.esp + 0x27) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5ac0: mov byte ptr [esp + 0x27], al
        if (R.zf) { pc = 0x5a6077; continue; } // 5a5ac4: je 0x5a6077
        pc = 0x5a5aca; continue;
      case 0x5a5aca:
        R.ebp = (((R.ebx + 0xd7) | 0)) | 0; // 5a5aca: lea ebp, [ebx + 0xd7]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x32); // 5a5ad0: mov dword ptr [esp + 0x30], 0x32
        pc = 0x5a5ad8; continue;
      case 0x5a5ad8:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 5a5ad8: mov eax, dword ptr [ebp]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5adb: test eax, eax
        if (R.zf) { pc = 0x5a5b1f; continue; } // 5a5add: je 0x5a5b1f
        pc = 0x5a5adf; continue;
      case 0x5a5adf:
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 5a5adf: cmp eax, esi
        if (R.zf) { pc = 0x5a5b1f; continue; } // 5a5ae1: je 0x5a5b1f
        pc = 0x5a5ae3; continue;
      case 0x5a5ae3:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a5ae3: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 5a5ae9: push ebx
        R.push((R.eax >>> 0)); // 5a5aea: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5a5aeb: call 0x4cf5f0
        R.edi = ((R.eax >>> 0)) | 0; // 5a5af0: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a5af2: test edi, edi
        if (R.zf) { pc = 0x5a5b1b; continue; } // 5a5af4: je 0x5a5b1b
        pc = 0x5a5af6; continue;
      case 0x5a5af6:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5af6: mov ecx, edi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5a5af8: call 0x8676f0
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 5a5afd: test al, 2
        if (R.zf) { pc = 0x5a5b1b; continue; } // 5a5aff: je 0x5a5b1b
        pc = 0x5a5b01; continue;
      case 0x5a5b01:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5b01: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 5a5b05: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5b06: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5b0b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5b0e: test eax, eax
        if (R.zf) { pc = 0x5a5b1b; continue; } // 5a5b10: je 0x5a5b1b
        pc = 0x5a5b12; continue;
      case 0x5a5b12:
        R.push(0x2); // 5a5b12: push 2
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5b14: mov ecx, edi
        R.call(0x8676d0, { n: 1, thisEcx: true, calleeClean: true }); // 5a5b16: call 0x8676d0
        pc = 0x5a5b1b; continue;
      case 0x5a5b1b:
        R.edi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a5b1b: mov edi, dword ptr [esp + 0x20]
        pc = 0x5a5b1f; continue;
      case 0x5a5b1f:
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a5b1f: mov eax, dword ptr [esp + 0x30]
        R.ebp = (R.add((R.ebp >>> 0), 0x4, 32)) | 0; // 5a5b23: add ebp, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5a5b26: dec eax
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 5a5b27: mov dword ptr [esp + 0x30], eax
        if (!R.zf) { pc = 0x5a5ad8; continue; } // 5a5b2b: jne 0x5a5ad8
        pc = 0x5a5b2d; continue;
      case 0x5a5b2d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5b2d: mov al, byte ptr [esi + 0x5b]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5b30: mov cl, byte ptr [esp + 0x15c]
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5a5b37: cmp al, 2
        if (R.cLE) { pc = 0x5a5b40; continue; } // 5a5b39: jle 0x5a5b40
        pc = 0x5a5b3b; continue;
      case 0x5a5b3b:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5a5b3b: cmp cl, 2
        if (R.zf) { pc = 0x5a5b6d; continue; } // 5a5b3e: je 0x5a5b6d
        pc = 0x5a5b40; continue;
      case 0x5a5b40:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 5a5b40: cmp al, 4
        if (R.cLE) { pc = 0x5a5b49; continue; } // 5a5b42: jle 0x5a5b49
        pc = 0x5a5b44; continue;
      case 0x5a5b44:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5a5b44: cmp cl, 1
        if (R.zf) { pc = 0x5a5b76; continue; } // 5a5b47: je 0x5a5b76
        pc = 0x5a5b49; continue;
      case 0x5a5b49:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 5a5b49: cmp al, 2
        if (R.cLE) { pc = 0x5a5b52; continue; } // 5a5b4b: jle 0x5a5b52
        pc = 0x5a5b4d; continue;
      case 0x5a5b4d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 5a5b4d: cmp cl, 3
        if (R.zf) { pc = 0x5a5b6d; continue; } // 5a5b50: je 0x5a5b6d
        pc = 0x5a5b52; continue;
      case 0x5a5b52:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a5b52: movsx eax, al
        R.push((R.eax >>> 0)); // 5a5b55: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5b56: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5b5b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5b5e: test eax, eax
        if (R.zf) { pc = 0x5a5f43; continue; } // 5a5b60: je 0x5a5f43
        pc = 0x5a5b66; continue;
      case 0x5a5b66:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x15c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5b66: mov cl, byte ptr [esp + 0x15c]
        pc = 0x5a5b6d; continue;
      case 0x5a5b6d:
        R.sub(((R.ecx >>> 0) & 0xff), 0x1, 8); // 5a5b6d: cmp cl, 1
        if (!R.zf) { pc = 0x5a5c29; continue; } // 5a5b70: jne 0x5a5c29
        pc = 0x5a5b76; continue;
      case 0x5a5b76:
        R.ecx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5b76: movsx ecx, byte ptr [esp + 0x158]
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5b7e: movsx eax, byte ptr [esi + 0x5b]
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 5a5b82: add ecx, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5a5b85: cmp eax, ecx
        if (!R.cL) { pc = 0x5a5ba3; continue; } // 5a5b87: jge 0x5a5ba3
        pc = 0x5a5b89; continue;
      case 0x5a5b89:
        R.push((R.eax >>> 0)); // 5a5b89: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5b8a: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5b8f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5b92: test eax, eax
        if (R.zf) { pc = 0x5a5ba3; continue; } // 5a5b94: je 0x5a5ba3
        pc = 0x5a5b96; continue;
      case 0x5a5b96:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5b96: mov al, byte ptr [esi + 0x5b]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x1); // 5a5b99: mov byte ptr [esp + 0x14], 1
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5b9e: inc al
        R.m.w8(((R.esi + 0x5b) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5ba0: mov byte ptr [esi + 0x5b], al
        pc = 0x5a5ba3; continue;
      case 0x5a5ba3:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5ba3: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5ba6: test eax, eax
        if (R.zf) { pc = 0x5a5e33; continue; } // 5a5ba8: je 0x5a5e33
        pc = 0x5a5bae; continue;
      case 0x5a5bae:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a5bae: mov edx, dword ptr [esp + 0x20]
        R.sub(R.m.u8(((R.edx + 0x44) | 0) >>> 0), 0xe7, 8); // 5a5bb2: cmp byte ptr [edx + 0x44], 0xe7
        if (!R.cL) { pc = 0x5a5e33; continue; } // 5a5bb6: jge 0x5a5e33
        pc = 0x5a5bbc; continue;
      case 0x5a5bbc:
        R.sub(R.m.u8(((R.eax + 0x44) | 0) >>> 0), 0xa, 8); // 5a5bbc: cmp byte ptr [eax + 0x44], 0xa
        if (!R.cL) { pc = 0x5a5e33; continue; } // 5a5bc0: jge 0x5a5e33
        pc = 0x5a5bc6; continue;
      case 0x5a5bc6:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5bc6: mov cl, byte ptr [esi + 0x5b]
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 5a5bc9: cmp cl, 0xa
        if (!R.cL) { pc = 0x5a5e33; continue; } // 5a5bcc: jge 0x5a5e33
        pc = 0x5a5bd2; continue;
      case 0x5a5bd2:
        R.edx = (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 5a5bd2: movsx edx, word ptr [ebx + 0x80]
        R.eax = (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5a5bd9: movsx eax, word ptr [eax + 0xb]
        R.edx = (R.add((R.edx >>> 0), 0xfa, 32)) | 0; // 5a5bdd: add edx, 0xfa
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5a5be3: cmp eax, edx
        if (R.cLE) { pc = 0x5a5e33; continue; } // 5a5be5: jle 0x5a5e33
        pc = 0x5a5beb; continue;
      case 0x5a5beb:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a5beb: movsx ecx, cl
        R.push((R.ecx >>> 0)); // 5a5bee: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5bef: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5bf4: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5bf7: test eax, eax
        if (!R.zf) { pc = 0x5a5c07; continue; } // 5a5bf9: jne 0x5a5c07
        pc = 0x5a5bfb; continue;
      case 0x5a5bfb:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5bfb: mov al, byte ptr [esp + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a5bff: test al, al
        if (R.zf) { pc = 0x5a5e33; continue; } // 5a5c01: je 0x5a5e33
        pc = 0x5a5c07; continue;
      case 0x5a5c07:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5c07: mov eax, dword ptr [esi + 0x61]
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a5c0a: mov edx, dword ptr [esp + 0x20]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5c0e: mov cl, byte ptr [eax + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5c11: inc cl
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a5c13: mov byte ptr [eax + 0x44], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5c16: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 5a5c1a: or al, 2
        R.m.w8(((R.edx + 0x44) | 0) >>> 0, 0x0); // 5a5c1c: mov byte ptr [edx + 0x44], 0
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5c20: mov byte ptr [esp + 0x14], al
        pc = 0x5a5e33; continue; // 5a5c24: jmp 0x5a5e33
      case 0x5a5c29:
        R.sub(((R.ecx >>> 0) & 0xff), 0x2, 8); // 5a5c29: cmp cl, 2
        if (!R.zf) { pc = 0x5a5c68; continue; } // 5a5c2c: jne 0x5a5c68
        pc = 0x5a5c2e; continue;
      case 0x5a5c2e:
        R.ecx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5c2e: movsx ecx, byte ptr [esp + 0x158]
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5c36: movsx eax, byte ptr [esi + 0x5d]
        R.ecx = (R.add((R.ecx >>> 0), 0x8, 32)) | 0; // 5a5c3a: add ecx, 8
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5a5c3d: cmp eax, ecx
        if (!R.cL) { pc = 0x5a5e33; continue; } // 5a5c3f: jge 0x5a5e33
        pc = 0x5a5c45; continue;
      case 0x5a5c45:
        R.push((R.eax >>> 0)); // 5a5c45: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5c46: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5c4b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5c4e: test eax, eax
        if (!R.zf) { pc = 0x5a5e33; continue; } // 5a5c50: jne 0x5a5e33
        pc = 0x5a5c56; continue;
      case 0x5a5c56:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5c56: mov al, byte ptr [esi + 0x5d]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x4); // 5a5c59: mov byte ptr [esp + 0x14], 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5c5e: inc al
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5c60: mov byte ptr [esi + 0x5d], al
        pc = 0x5a5e33; continue; // 5a5c63: jmp 0x5a5e33
      case 0x5a5c68:
        R.sub(((R.ecx >>> 0) & 0xff), 0x3, 8); // 5a5c68: cmp cl, 3
        if (!R.zf) { pc = 0x5a5ceb; continue; } // 5a5c6b: jne 0x5a5ceb
        pc = 0x5a5c6d; continue;
      case 0x5a5c6d:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5c6d: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5c70: test eax, eax
        if (R.zf) { pc = 0x5a5cac; continue; } // 5a5c72: je 0x5a5cac
        pc = 0x5a5c74; continue;
      case 0x5a5c74:
        R.edx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5c74: movsx edx, byte ptr [esp + 0x158]
        R.eax = (((R.m.u8(((R.eax + 0x1c) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5c7c: movsx eax, byte ptr [eax + 0x1c]
        R.ecx = (0xe) | 0; // 5a5c80: mov ecx, 0xe
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 5a5c85: sub ecx, edx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 5a5c87: cmp eax, ecx
        if (R.cLE) { pc = 0x5a5cac; continue; } // 5a5c89: jle 0x5a5cac
        pc = 0x5a5c8b; continue;
      case 0x5a5c8b:
        R.push((R.eax >>> 0)); // 5a5c8b: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5c8c: call 0x90cfc0
        R.push(0x15); // 5a5c91: push 0x15
        R.edi = ((R.eax >>> 0)) | 0; // 5a5c93: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5c95: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a5c9a: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5a5c9d: cmp edi, eax
        if (R.cLE) { pc = 0x5a5cac; continue; } // 5a5c9f: jle 0x5a5cac
        pc = 0x5a5ca1; continue;
      case 0x5a5ca1:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5ca1: mov eax, dword ptr [esi + 0x61]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x8); // 5a5ca4: mov byte ptr [esp + 0x14], 8
        R.m.w8(((R.eax + 0x1c) | 0) >>> 0, R.incdec(R.m.u8(((R.eax + 0x1c) | 0) >>> 0), -1, 8)); // 5a5ca9: dec byte ptr [eax + 0x1c]
        pc = 0x5a5cac; continue;
      case 0x5a5cac:
        R.edx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5cac: movsx edx, byte ptr [esp + 0x158]
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5cb4: movsx eax, byte ptr [esi + 0x5d]
        R.edx = (R.add((R.edx >>> 0), 0xa, 32)) | 0; // 5a5cb8: add edx, 0xa
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 5a5cbb: cmp eax, edx
        if (!R.cL) { pc = 0x5a5e33; continue; } // 5a5cbd: jge 0x5a5e33
        pc = 0x5a5cc3; continue;
      case 0x5a5cc3:
        R.push((R.eax >>> 0)); // 5a5cc3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5cc4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5cc9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5ccc: test eax, eax
        if (!R.zf) { pc = 0x5a5e33; continue; } // 5a5cce: jne 0x5a5e33
        pc = 0x5a5cd4; continue;
      case 0x5a5cd4:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5cd4: mov cl, byte ptr [esi + 0x5d]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5cd7: mov al, byte ptr [esp + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5cdb: inc cl
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x4, 8)) & 0xff) << 0)) | 0; // 5a5cdd: or al, 4
        R.m.w8(((R.esi + 0x5d) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a5cdf: mov byte ptr [esi + 0x5d], cl
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5ce2: mov byte ptr [esp + 0x14], al
        pc = 0x5a5e33; continue; // 5a5ce6: jmp 0x5a5e33
      case 0x5a5ceb:
        R.sub(((R.ecx >>> 0) & 0xff), 0x4, 8); // 5a5ceb: cmp cl, 4
        if (!R.zf) { pc = 0x5a5e33; continue; } // 5a5cee: jne 0x5a5e33
        pc = 0x5a5cf4; continue;
      case 0x5a5cf4:
        R.ecx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5cf4: movsx ecx, byte ptr [esp + 0x158]
        R.eax = (((R.m.u8(((R.esi + 0x58) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5cfc: movsx eax, byte ptr [esi + 0x58]
        R.edi = (((R.ecx + 0xe) | 0)) | 0; // 5a5d00: lea edi, [ecx + 0xe]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5a5d03: cmp eax, edi
        if (!R.cL) { pc = 0x5a5d44; continue; } // 5a5d05: jge 0x5a5d44
        pc = 0x5a5d07; continue;
      case 0x5a5d07:
        R.push((R.eax >>> 0)); // 5a5d07: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d08: call 0x90cfc0
        R.push(0x15); // 5a5d0d: push 0x15
        R.ebp = ((R.eax >>> 0)) | 0; // 5a5d0f: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d11: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a5d16: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5a5d19: cmp ebp, eax
        if (!R.cL) { pc = 0x5a5d44; continue; } // 5a5d1b: jge 0x5a5d44
        pc = 0x5a5d1d; continue;
      case 0x5a5d1d:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5d1d: movsx eax, byte ptr [esi + 0x5b]
        R.push((R.eax >>> 0)); // 5a5d21: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d22: call 0x90cfc0
        R.push(0xa); // 5a5d27: push 0xa
        R.ebp = ((R.eax >>> 0)) | 0; // 5a5d29: mov ebp, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d2b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a5d30: add esp, 8
        R.sub((R.ebp >>> 0), (R.eax >>> 0), 32); // 5a5d33: cmp ebp, eax
        if (R.cLE) { pc = 0x5a5d44; continue; } // 5a5d35: jle 0x5a5d44
        pc = 0x5a5d37; continue;
      case 0x5a5d37:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x58) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5d37: mov al, byte ptr [esi + 0x58]
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, 0x10); // 5a5d3a: mov byte ptr [esp + 0x14], 0x10
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5d3f: inc al
        R.m.w8(((R.esi + 0x58) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5d41: mov byte ptr [esi + 0x58], al
        pc = 0x5a5d44; continue;
      case 0x5a5d44:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5d44: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5d47: test eax, eax
        if (R.zf) { pc = 0x5a5d97; continue; } // 5a5d49: je 0x5a5d97
        pc = 0x5a5d4b; continue;
      case 0x5a5d4b:
        R.ecx = (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5d4b: movsx ecx, byte ptr [eax + 0x44]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 5a5d4f: cmp ecx, edi
        if (!R.cL) { pc = 0x5a5d97; continue; } // 5a5d51: jge 0x5a5d97
        pc = 0x5a5d53; continue;
      case 0x5a5d53:
        R.push(0x15); // 5a5d53: push 0x15
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d55: call 0x90cfc0
        R.edx = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5d5a: mov edx, dword ptr [esi + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5d5d: add esp, 4
        R.ecx = (((R.m.u8(((R.edx + 0x44) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5d60: movsx ecx, byte ptr [edx + 0x44]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a5d64: cmp ecx, eax
        if (!R.cL) { pc = 0x5a5d97; continue; } // 5a5d66: jge 0x5a5d97
        pc = 0x5a5d68; continue;
      case 0x5a5d68:
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5d68: movsx edx, byte ptr [esi + 0x5b]
        R.push((R.edx >>> 0)); // 5a5d6c: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d6d: call 0x90cfc0
        R.push(0xa); // 5a5d72: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 5a5d74: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d76: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a5d7b: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5a5d7e: cmp edi, eax
        if (R.cLE) { pc = 0x5a5d97; continue; } // 5a5d80: jle 0x5a5d97
        pc = 0x5a5d82; continue;
      case 0x5a5d82:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5d82: mov eax, dword ptr [esi + 0x61]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5d85: mov cl, byte ptr [eax + 0x44]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5d88: inc cl
        R.m.w8(((R.eax + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a5d8a: mov byte ptr [eax + 0x44], cl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5d8d: mov al, byte ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 5a5d91: or al, 2
        R.m.w8(((R.esp + 0x14) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5d93: mov byte ptr [esp + 0x14], al
        pc = 0x5a5d97; continue;
      case 0x5a5d97:
        R.push(0x1e); // 5a5d97: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5d99: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5d9e: movsx ecx, byte ptr [esi + 0x5a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5da2: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a5da5: cmp ecx, eax
        if (R.cLE) { pc = 0x5a5de5; continue; } // 5a5da7: jle 0x5a5de5
        pc = 0x5a5da9; continue;
      case 0x5a5da9:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a5da9: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5a5dab: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5a5dae: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5db1: sub edx, eax
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5a5db3: mov eax, dword ptr [0xae2d0c]
        R.edi = (((R.edx + R.eax + 0xa) | 0)) | 0; // 5a5db8: lea edi, [edx + eax + 0xa]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0xa) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5dbc: mov al, byte ptr [edx + eax + 0xa]
        R.sub(((R.eax >>> 0) & 0xff), 0xc, 8); // 5a5dc0: cmp al, 0xc
        if (R.cBE) { pc = 0x5a5de5; continue; } // 5a5dc2: jbe 0x5a5de5
        pc = 0x5a5dc4; continue;
      case 0x5a5dc4:
        R.eax = (R.logic((R.eax >>> 0) & 0xff, 32)) | 0; // 5a5dc4: and eax, 0xff
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5a5dc9: mov dword ptr [esp + 0x28], eax
        R.fpush(R.m.s32(((R.esp + 0x28) | 0) >>> 0)); // 5a5dcd: fild dword ptr [esp + 0x28]
        R.st[0] = R.st[0] * 0.5; // 5a5dd1: fmul qword ptr [0x968968]
        R.ftol(); // 5a5dd7: call 0x945640
        R.m.w8(((R.edi) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5ddc: mov byte ptr [edi], al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x1); // 5a5dde: mov byte ptr [esp + 0x13], 1
        pc = 0x5a5e33; continue; // 5a5de3: jmp 0x5a5e33
      case 0x5a5de5:
        R.push(0xa); // 5a5de5: push 0xa
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5de7: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a5dec: movsx ecx, byte ptr [esi + 0x5a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5df0: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 5a5df3: cmp ecx, eax
        if (!R.cL) { pc = 0x5a5e33; continue; } // 5a5df5: jge 0x5a5e33
        pc = 0x5a5df7; continue;
      case 0x5a5df7:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a5df7: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 5a5df9: mov ecx, dword ptr [0xae2d0c]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5a5dff: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5a5e02: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5e05: sub edx, eax
        R.sub(R.m.u8(((R.edx + R.ecx + 0xa) | 0) >>> 0), 0x1e, 8); // 5a5e07: cmp byte ptr [edx + ecx + 0xa], 0x1e
        if (!R.cf) { pc = 0x5a5e33; continue; } // 5a5e0c: jae 0x5a5e33
        pc = 0x5a5e0e; continue;
      case 0x5a5e0e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a5e0e: mov eax, dword ptr [esi]
        R.push(0xa); // 5a5e10: push 0xa
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5a5e12: lea edx, [eax + eax*4]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 5a5e15: shl edx, 4
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5a5e18: sub edx, eax
        R.edi = (((R.edx + R.ecx + 0xa) | 0)) | 0; // 5a5e1a: lea edi, [edx + ecx + 0xa]
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5e1e: call 0x90cfc0
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5e23: mov cl, byte ptr [edi]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5e25: add esp, 4
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a5e28: inc al
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x2); // 5a5e2a: mov byte ptr [esp + 0x13], 2
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a5e2f: add cl, al
        R.m.w8(((R.edi) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a5e31: mov byte ptr [edi], cl
        pc = 0x5a5e33; continue;
      case 0x5a5e33:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 5a5e33: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5a5e37: mov ecx, dword ptr [esp + 0x158]
        R.edx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 5a5e3e: mov edx, dword ptr [esp + 0x15c]
        R.push((R.eax >>> 0)); // 5a5e45: push eax
        R.push((R.ecx >>> 0)); // 5a5e46: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5a5e47: mov ecx, dword ptr [esp + 0x24]
        R.push(0x2); // 5a5e4b: push 2
        R.push((R.edx >>> 0)); // 5a5e4d: push edx
        R.push((R.esi >>> 0)); // 5a5e4e: push esi
        R.call(0x5a74b0, { n: 5, thisEcx: false, calleeClean: true }); // 5a5e4f: call 0x5a74b0
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5e54: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a5e58: test al, al
        if (R.zf) { pc = 0x5a6930; continue; } // 5a5e5a: je 0x5a6930
        pc = 0x5a5e60; continue;
      case 0x5a5e60:
        R.push(0x0); // 5a5e60: push 0
        R.push(0x0); // 5a5e62: push 0
        R.push(0x1); // 5a5e64: push 1
        R.push(0x0); // 5a5e66: push 0
        R.push((R.ebx >>> 0)); // 5a5e68: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5a5e69: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a5e6e: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5e71: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a5e73: je 0x5a6930
        pc = 0x5a5e79; continue;
      case 0x5a5e79:
        R.eax = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 5a5e79: mov eax, dword ptr [ebx + 0xd3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5e7f: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a5e81: je 0x5a6930
        pc = 0x5a5e87; continue;
      case 0x5a5e87:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5a5e87: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5e8a: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a5e8c: je 0x5a6930
        pc = 0x5a5e92; continue;
      case 0x5a5e92:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5e92: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 5a5e95: push ecx
        R.push((R.eax >>> 0)); // 5a5e96: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 5a5e97: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a5e9c: movsx edx, al
        R.push((R.edx >>> 0)); // 5a5e9f: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5ea0: call 0x90cfc0
        R.push(0x6); // 5a5ea5: push 6
        R.edi = ((R.eax >>> 0)) | 0; // 5a5ea7: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5ea9: call 0x90cfc0
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 5a5eae: add eax, 5
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5a5eb1: add esp, 0x10
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 5a5eb4: cmp edi, eax
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a5eb6: jle 0x5a6930
        pc = 0x5a5ebc; continue;
      case 0x5a5ebc:
        R.ecx = (((R.esp + 0x59) | 0)) | 0; // 5a5ebc: lea ecx, [esp + 0x59]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 5a5ec0: call 0x54a110
        R.eax = (R.m.u32(((R.ebx + 0xd3) | 0) >>> 0)) | 0; // 5a5ec5: mov eax, dword ptr [ebx + 0xd3]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a5ecb: mov edx, dword ptr [esi]
        R.push(0x5); // 5a5ecd: push 5
        R.m.w8(((R.esp + 0x150) | 0) >>> 0, 0x1); // 5a5ecf: mov byte ptr [esp + 0x150], 1
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a5ed7: mov ecx, dword ptr [eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5ed9: mov al, byte ptr [esp + 0x17]
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.ecx >>> 0)); // 5a5edd: mov dword ptr [esp + 0x54], ecx
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.edx >>> 0)); // 5a5ee1: mov dword ptr [esp + 0x58], edx
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a5ee5: mov byte ptr [esp + 0x5c], al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a5ee9: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5eee: add esp, 4
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 5a5ef1: add eax, 2
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 5a5ef4: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 5a5ef8: push eax
        R.push((R.ecx >>> 0)); // 5a5ef9: push ecx
        R.ecx = (0xae2c90) | 0; // 5a5efa: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5a5eff: call 0x54c5b0
        R.edx = (((R.esp + 0x30) | 0)) | 0; // 5a5f04: lea edx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 5a5f08: push eax
        R.push((R.edx >>> 0)); // 5a5f09: push edx
        R.ecx = (((R.esp + 0x61) | 0)) | 0; // 5a5f0a: lea ecx, [esp + 0x61]
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x2); // 5a5f0e: mov byte ptr [esp + 0x154], 2
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5a5f16: call 0x417c10
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a5f1b: mov ecx, dword ptr [esp + 0x1c]
        R.eax = (((R.esp + 0x50) | 0)) | 0; // 5a5f1f: lea eax, [esp + 0x50]
        R.push(0x11); // 5a5f23: push 0x11
        R.push((R.eax >>> 0)); // 5a5f25: push eax
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5a5f26: mov ecx, dword ptr [ecx + 4]
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x1); // 5a5f29: mov byte ptr [esp + 0x154], 1
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5a5f31: call 0x68d0d0
        R.m.w8(((R.esp + 0x14c) | 0) >>> 0, 0x0); // 5a5f36: mov byte ptr [esp + 0x14c], 0
        pc = 0x5a6930; continue; // 5a5f3e: jmp 0x5a6930
      case 0x5a5f43:
        R.edx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5a5f43: mov edx, dword ptr [esp + 0x158]
        R.eax = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 5a5f4a: mov eax, dword ptr [esp + 0x15c]
        R.ecx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a5f51: mov ecx, dword ptr [esp + 0x1c]
        R.push(0x0); // 5a5f55: push 0
        R.push((R.edx >>> 0)); // 5a5f57: push edx
        R.push(0x0); // 5a5f58: push 0
        R.push((R.eax >>> 0)); // 5a5f5a: push eax
        R.push((R.esi >>> 0)); // 5a5f5b: push esi
        R.call(0x5a74b0, { n: 5, thisEcx: false, calleeClean: true }); // 5a5f5c: call 0x5a74b0
        R.push(0x0); // 5a5f61: push 0
        R.push(0x200); // 5a5f63: push 0x200
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5f68: mov ecx, edi
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5a5f6a: call 0x867700
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a5f6f: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5f72: test eax, eax
        if (R.zf) { pc = 0x5a6020; continue; } // 5a5f74: je 0x5a6020
        pc = 0x5a5f7a; continue;
      case 0x5a5f7a:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 5a5f7a: cmp word ptr [eax + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x5a6020; continue; } // 5a5f80: jle 0x5a6020
        pc = 0x5a5f86; continue;
      case 0x5a5f86:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xea6, 16); // 5a5f86: cmp word ptr [eax + 0xd], 0xea6
        if (R.cLE) { pc = 0x5a6020; continue; } // 5a5f8c: jle 0x5a6020
        pc = 0x5a5f92; continue;
      case 0x5a5f92:
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 5a5f92: cmp word ptr [eax + 5], 0x78
        if (R.cLE) { pc = 0x5a6020; continue; } // 5a5f97: jle 0x5a6020
        pc = 0x5a5f9d; continue;
      case 0x5a5f9d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5f9d: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 5a5fa0: cmp al, 0x13
        if (R.cLE) { pc = 0x5a6020; continue; } // 5a5fa2: jle 0x5a6020
        pc = 0x5a5fa4; continue;
      case 0x5a5fa4:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 5a5fa4: cmp al, 0x22
        if (!R.cL) { pc = 0x5a6020; continue; } // 5a5fa6: jge 0x5a6020
        pc = 0x5a5fa8; continue;
      case 0x5a5fa8:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xf, 8); // 5a5fa8: cmp byte ptr [esi + 0x57], 0xf
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a5fac: jle 0x5a6930
        pc = 0x5a5fb2; continue;
      case 0x5a5fb2:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a5fb2: mov cl, byte ptr [esi + 0x5b]
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 5a5fb5: mov al, 6
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5a5fb7: cmp cl, al
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a5fb9: jge 0x5a6930
        pc = 0x5a5fbf; continue;
      case 0x5a5fbf:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 5a5fbf: cmp byte ptr [esi + 0x59], al
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a5fc2: jge 0x5a6930
        pc = 0x5a5fc8; continue;
      case 0x5a5fc8:
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 5a5fc8: cmp byte ptr [esi + 0x5d], al
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a5fcb: jge 0x5a6930
        pc = 0x5a5fd1; continue;
      case 0x5a5fd1:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5fd1: mov ecx, edi
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5a5fd3: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5fd8: test eax, eax
        if (!R.zf) { pc = 0x5a5fe7; continue; } // 5a5fda: jne 0x5a5fe7
        pc = 0x5a5fdc; continue;
      case 0x5a5fdc:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 5a5fdc: mov eax, dword ptr [edi + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5fdf: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a5fe1: je 0x5a6930
        pc = 0x5a5fe7; continue;
      case 0x5a5fe7:
        R.sub(R.m.u8(((R.edi + 0x44) | 0) >>> 0), 0xe7, 8); // 5a5fe7: cmp byte ptr [edi + 0x44], 0xe7
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a5feb: jge 0x5a6930
        pc = 0x5a5ff1; continue;
      case 0x5a5ff1:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5ff1: mov ecx, edi
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 5a5ff3: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a5ff8: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a5ffa: je 0x5a6930
        pc = 0x5a6000; continue;
      case 0x5a6000:
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6000: movsx ecx, byte ptr [esi + 0x59]
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 5a6004: add ecx, 2
        R.push((R.ecx >>> 0)); // 5a6007: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6008: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a600d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6010: test eax, eax
        if (!R.zf) { pc = 0x5a6930; continue; } // 5a6012: jne 0x5a6930
        pc = 0x5a6018; continue;
      case 0x5a6018:
        R.push((R.eax >>> 0)); // 5a6018: push eax
        R.push(0x4); // 5a6019: push 4
        pc = 0x5a6923; continue; // 5a601b: jmp 0x5a6923
      case 0x5a6020:
        R.logic(R.m.u8(((R.edi + 0x45) | 0) >>> 0) & 0x20, 8); // 5a6020: test byte ptr [edi + 0x45], 0x20
        if (R.zf) { pc = 0x5a6930; continue; } // 5a6024: je 0x5a6930
        pc = 0x5a602a; continue;
      case 0x5a602a:
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a602a: movsx edx, byte ptr [esi + 0x5a]
        R.push((R.edx >>> 0)); // 5a602e: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a602f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6034: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6037: test eax, eax
        if (!R.zf) { pc = 0x5a6930; continue; } // 5a6039: jne 0x5a6930
        pc = 0x5a603f; continue;
      case 0x5a603f:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0x5, 8); // 5a603f: cmp byte ptr [esi + 0x59], 5
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a6043: jge 0x5a6930
        pc = 0x5a6049; continue;
      case 0x5a6049:
        R.eax = (((R.m.u8(((R.esi + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6049: movsx eax, byte ptr [esi + 0x5d]
        R.ecx = (((R.eax + 0x5) | 0)) | 0; // 5a604d: lea ecx, [eax + 5]
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.ecx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.ecx = (Number(BigInt.asIntN(32, p))) | 0; } // 5a6050: imul ecx, eax
        R.push((R.ecx >>> 0)); // 5a6053: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6054: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6059: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a605c: test eax, eax
        if (!R.zf) { pc = 0x5a6930; continue; } // 5a605e: jne 0x5a6930
        pc = 0x5a6064; continue;
      case 0x5a6064:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5a6064: mov ecx, dword ptr [0xad9c6c]
        R.push((R.eax >>> 0)); // 5a606a: push eax
        R.push((R.eax >>> 0)); // 5a606b: push eax
        R.push((R.esi >>> 0)); // 5a606c: push esi
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 5a606d: call 0x419840
        pc = 0x5a6930; continue; // 5a6072: jmp 0x5a6930
      case 0x5a6077:
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 5a6077: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a607d: test eax, eax
        if (R.zf) { pc = 0x5a6096; continue; } // 5a607f: je 0x5a6096
        pc = 0x5a6081; continue;
      case 0x5a6081:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5a6081: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6084: test eax, eax
        if (R.zf) { pc = 0x5a6096; continue; } // 5a6086: je 0x5a6096
        pc = 0x5a6088; continue;
      case 0x5a6088:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6088: mov al, byte ptr [eax + 0x1d]
        R.eax = ((R.eax & 0xffffff00) | (((R.sar(((R.eax >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 5a608b: sar al, 2
        R.eax = ((R.eax & 0xffffff00) | (((R.add(((R.eax >>> 0) & 0xff), 0x5, 8)) & 0xff) << 0)) | 0; // 5a608e: add al, 5
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a6090: mov byte ptr [esp + 0x13], al
        pc = 0x5a609b; continue; // 5a6094: jmp 0x5a609b
      case 0x5a6096:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x8); // 5a6096: mov byte ptr [esp + 0x13], 8
        pc = 0x5a609b; continue;
      case 0x5a609b:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a609b: mov edx, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 5a609f: mov eax, dword ptr [edx + 8]
        R.ecx = (((R.eax + R.ebp) | 0)) | 0; // 5a60a2: lea ecx, [eax + ebp]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a60a5: mov al, byte ptr [eax + ebp]
        R.sub(((R.eax >>> 0) & 0xff), 0x64, 8); // 5a60a8: cmp al, 0x64
        if (!R.cL) { pc = 0x5a60b0; continue; } // 5a60aa: jge 0x5a60b0
        pc = 0x5a60ac; continue;
      case 0x5a60ac:
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 5a60ac: inc al
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a60ae: mov byte ptr [ecx], al
        pc = 0x5a60b0; continue;
      case 0x5a60b0:
        R.ecx = (R.m.u32(((R.edx + 0x8) | 0) >>> 0)) | 0; // 5a60b0: mov ecx, dword ptr [edx + 8]
        R.eax = (((R.ecx + R.ebp) | 0)) | 0; // 5a60b3: lea eax, [ecx + ebp]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ecx + R.ebp) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a60b6: mov cl, byte ptr [ecx + ebp]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5a60b9: test cl, cl
        if (!R.cL) { pc = 0x5a60c0; continue; } // 5a60bb: jge 0x5a60c0
        pc = 0x5a60bd; continue;
      case 0x5a60bd:
        R.m.w8(((R.eax) | 0) >>> 0, 0x0); // 5a60bd: mov byte ptr [eax], 0
        pc = 0x5a60c0; continue;
      case 0x5a60c0:
        R.push(0x0); // 5a60c0: push 0
        R.push(0x0); // 5a60c2: push 0
        R.push(0x1); // 5a60c4: push 1
        R.push(0x0); // 5a60c6: push 0
        R.push((R.ebx >>> 0)); // 5a60c8: push ebx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 5a60c9: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5a60ce: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a60d1: test eax, eax
        if (R.zf) { pc = 0x5a6113; continue; } // 5a60d3: je 0x5a6113
        pc = 0x5a60d5; continue;
      case 0x5a60d5:
        R.push(0x3); // 5a60d5: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a60d7: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a60dc: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a60df: test eax, eax
        if (R.zf) { pc = 0x5a6113; continue; } // 5a60e1: je 0x5a6113
        pc = 0x5a60e3; continue;
      case 0x5a60e3:
        R.edx = (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a60e3: movsx edx, byte ptr [esp + 0x158]
        R.edi = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 5a60eb: mov edi, dword ptr [ebx + 0xcf]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 5a60f1: inc edx
        R.push((R.edx >>> 0)); // 5a60f2: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a60f3: call 0x90cfc0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a60f8: mov dl, byte ptr [edi + 0x59]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a60fb: add esp, 4
        R.edx = ((R.edx & 0xffffff00) | (((R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a60fe: sub dl, al
        R.m.w8(((R.edi + 0x59) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5a6100: mov byte ptr [edi + 0x59], dl
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 5a6103: mov eax, dword ptr [ebx + 0xcf]
        R.sub(R.m.u8(((R.eax + 0x59) | 0) >>> 0), 0x1, 8); // 5a6109: cmp byte ptr [eax + 0x59], 1
        if (!R.cL) { pc = 0x5a6113; continue; } // 5a610d: jge 0x5a6113
        pc = 0x5a610f; continue;
      case 0x5a610f:
        R.m.w8(((R.eax + 0x59) | 0) >>> 0, 0x1); // 5a610f: mov byte ptr [eax + 0x59], 1
        pc = 0x5a6113; continue;
      case 0x5a6113:
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 5a6113: mov ecx, dword ptr [0xb67a44]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a6119: test ecx, ecx
        if (R.zf) { pc = 0x5a6431; continue; } // 5a611b: je 0x5a6431
        pc = 0x5a6121; continue;
      case 0x5a6121:
        R.ebp = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6121: mov ebp, dword ptr [ebx]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6123: mov edx, dword ptr [ecx]
        R.eax = (((R.ebp + R.ebp * 8) | 0)) | 0; // 5a6125: lea eax, [ebp + ebp*8]
        R.edi = (((R.ebp + R.eax * 8) | 0)) | 0; // 5a6129: lea edi, [ebp + eax*8]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + R.edx + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a612d: mov ax, word ptr [edi + edx + 6]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 5a6132: cmp ax, 0x109a
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 5a6136: mov dword ptr [esp + 0x20], eax
        if (!R.cL) { pc = 0x5a6431; continue; } // 5a613a: jge 0x5a6431
        pc = 0x5a6140; continue;
      case 0x5a6140:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a6140: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5a6144: mov edx, dword ptr [eax + 8]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5a6147: mov eax, dword ptr [esp + 0x28]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a614b: mov dl, byte ptr [edx + eax]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a614e: mov al, byte ptr [esp + 0x13]
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 5a6152: cmp dl, al
        if (R.cLE) { pc = 0x5a633f; continue; } // 5a6154: jle 0x5a633f
        pc = 0x5a615a; continue;
      case 0x5a615a:
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 5a615a: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6160: test eax, eax
        if (R.zf) { pc = 0x5a622d; continue; } // 5a6162: je 0x5a622d
        pc = 0x5a6168; continue;
      case 0x5a6168:
        R.esi = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 5a6168: mov esi, dword ptr [eax + 0x69]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5a616b: test esi, esi
        if (R.zf) { pc = 0x5a622d; continue; } // 5a616d: je 0x5a622d
        pc = 0x5a6173; continue;
      case 0x5a6173:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6173: mov al, byte ptr [esp + 0x15c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a617a: test al, al
        if (!R.zf) { pc = 0x5a620e; continue; } // 5a617c: jne 0x5a620e
        pc = 0x5a6182; continue;
      case 0x5a6182:
        R.eax = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6182: movsx eax, byte ptr [esp + 0x13]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a6187: movsx edx, dl
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 5a618a: inc eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5a618b: cmp edx, eax
        if (!R.zf) { pc = 0x5a620e; continue; } // 5a618d: jne 0x5a620e
        pc = 0x5a618f; continue;
      case 0x5a618f:
        R.eax = (((R.esp + 0x38) | 0)) | 0; // 5a618f: lea eax, [esp + 0x38]
        R.m.w32(((R.esp + 0x3a) | 0) >>> 0, (R.ebp >>> 0)); // 5a6193: mov dword ptr [esp + 0x3a], ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6197: test eax, eax
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x1); // 5a6199: mov byte ptr [esp + 0x38], 1
        R.m.w8(((R.esp + 0x39) | 0) >>> 0, 0x8); // 5a619e: mov byte ptr [esp + 0x39], 8
        R.esi = ((R.ecx >>> 0)) | 0; // 5a61a3: mov esi, ecx
        if (R.zf) { pc = 0x5a61d3; continue; } // 5a61a5: je 0x5a61d3
        pc = 0x5a61a7; continue;
      case 0x5a61a7:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5a61a7: mov ecx, dword ptr [esi + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a61aa: test ecx, ecx
        if (R.zf) { pc = 0x5a61d3; continue; } // 5a61ac: je 0x5a61d3
        pc = 0x5a61ae; continue;
      case 0x5a61ae:
        R.edx = (((R.esp + 0x38) | 0)) | 0; // 5a61ae: lea edx, [esp + 0x38]
        R.push(0x6); // 5a61b2: push 6
        R.push((R.edx >>> 0)); // 5a61b4: push edx
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5a61b5: call 0x68d0d0
        R.eax = (R.m.u32(((R.esp + 0x3a) | 0) >>> 0)) | 0; // 5a61ba: mov eax, dword ptr [esp + 0x3a]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a61be: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 5a61c1: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a61c4: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.edx + R.eax + 0x2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a61c6: mov cl, byte ptr [edx + eax + 2]
        R.eax = (((R.edx + R.eax + 0x2) | 0)) | 0; // 5a61ca: lea eax, [edx + eax + 2]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) | 0x2, 8)) & 0xff) << 0)) | 0; // 5a61ce: or cl, 2
        R.m.w8(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a61d1: mov byte ptr [eax], cl
        pc = 0x5a61d3; continue;
      case 0x5a61d3:
        R.push(0x0); // 5a61d3: push 0
        R.push(0x1784); // 5a61d5: push 0x1784
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5a61da: lea ecx, [esp + 0x6c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5a61de: call 0x77bbe0
        R.push(0x0); // 5a61e3: push 0
        R.push(0x0); // 5a61e5: push 0
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5a61e7: lea ecx, [esp + 0x6c]
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x3); // 5a61eb: mov byte ptr [esp + 0x154], 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a61f3: call 0x785790
        R.ecx = (((R.esp + 0x64) | 0)) | 0; // 5a61f8: lea ecx, [esp + 0x64]
        R.push((R.ebx >>> 0)); // 5a61fc: push ebx
        R.push((R.ecx >>> 0)); // 5a61fd: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a61fe: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5a6204: call 0x7861e0
        pc = 0x5a6991; continue; // 5a6209: jmp 0x5a6991
      case 0x5a620e:
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0x14) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 5a620e: movsx dx, byte ptr [esi + 0x14]
        R.eax = ((R.edx >>> 0)) | 0; // 5a6213: mov eax, edx
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 5a6215: neg eax
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5a6217: shl eax, 2
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5a621a: sub eax, edx
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a621c: mov edx, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5a621e: lea eax, [eax + eax*4]
        R.edx = (((R.edi + R.edx + 0x6) | 0)) | 0; // 5a6221: lea edx, [edi + edx + 6]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 5a6225: shl eax, 2
        R.m.w16(((R.edx) | 0) >>> 0, R.add(R.m.u16(((R.edx) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 5a6228: add word ptr [edx], ax
        pc = 0x5a623a; continue; // 5a622b: jmp 0x5a623a
      case 0x5a622d:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a622d: mov edx, dword ptr [ecx]
        R.m.w16(((R.edi + R.edx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.edx + 0x6) | 0) >>> 0), 0xfe0c, 16)); // 5a622f: add word ptr [edi + edx + 6], 0xfe0c
        R.eax = (((R.edi + R.edx + 0x6) | 0)) | 0; // 5a6236: lea eax, [edi + edx + 6]
        pc = 0x5a623a; continue;
      case 0x5a623a:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a623a: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a623c: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a623e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a6241: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 5a6244: lea ecx, [eax + ecx + 6]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6248: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5a624b: cmp ax, 1
        if (!R.cL) { pc = 0x5a6258; continue; } // 5a624f: jge 0x5a6258
        pc = 0x5a6251; continue;
      case 0x5a6251:
        R.eax = (0x1) | 0; // 5a6251: mov eax, 1
        pc = 0x5a6268; continue; // 5a6256: jmp 0x5a6268
      case 0x5a6258:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 5a6258: cmp ax, 0x2710
        if (R.cLE) { pc = 0x5a6265; continue; } // 5a625c: jle 0x5a6265
        pc = 0x5a625e; continue;
      case 0x5a625e:
        R.eax = (0x2710) | 0; // 5a625e: mov eax, 0x2710
        pc = 0x5a6268; continue; // 5a6263: jmp 0x5a6268
      case 0x5a6265:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a6265: movsx eax, ax
        pc = 0x5a6268; continue;
      case 0x5a6268:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a6268: mov word ptr [ecx], ax
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a626b: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 5a626d: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a6273: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a6276: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6279: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0), 0xff06, 16)); // 5a627b: add word ptr [eax + edx + 0xa], 0xff06
        R.eax = (((R.eax + R.edx + 0xa) | 0)) | 0; // 5a6282: lea eax, [eax + edx + 0xa]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6286: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6288: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a628a: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a628d: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 5a6290: lea eax, [eax + ecx + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6294: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 5a6297: cmp cx, 1
        if (!R.cL) { pc = 0x5a62a4; continue; } // 5a629b: jge 0x5a62a4
        pc = 0x5a629d; continue;
      case 0x5a629d:
        R.ecx = (0x1) | 0; // 5a629d: mov ecx, 1
        pc = 0x5a62b5; continue; // 5a62a2: jmp 0x5a62b5
      case 0x5a62a4:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 5a62a4: cmp cx, 0x2710
        if (R.cLE) { pc = 0x5a62b2; continue; } // 5a62a9: jle 0x5a62b2
        pc = 0x5a62ab; continue;
      case 0x5a62ab:
        R.ecx = (0x2710) | 0; // 5a62ab: mov ecx, 0x2710
        pc = 0x5a62b5; continue; // 5a62b0: jmp 0x5a62b5
      case 0x5a62b2:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a62b2: movsx ecx, cx
        pc = 0x5a62b5; continue;
      case 0x5a62b5:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5a62b5: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a62b8: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 5a62ba: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a62c0: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a62c3: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a62c6: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0), 0xff06, 16)); // 5a62c8: add word ptr [eax + edx + 0xc], 0xff06
        R.eax = (((R.eax + R.edx + 0xc) | 0)) | 0; // 5a62cf: lea eax, [eax + edx + 0xc]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a62d3: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a62d5: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a62d7: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a62da: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 5a62dd: lea ecx, [eax + ecx + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a62e1: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5a62e4: cmp ax, 1
        if (!R.cL) { pc = 0x5a62f1; continue; } // 5a62e8: jge 0x5a62f1
        pc = 0x5a62ea; continue;
      case 0x5a62ea:
        R.eax = (0x1) | 0; // 5a62ea: mov eax, 1
        pc = 0x5a6301; continue; // 5a62ef: jmp 0x5a6301
      case 0x5a62f1:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 5a62f1: cmp ax, 0x2710
        if (R.cLE) { pc = 0x5a62fe; continue; } // 5a62f5: jle 0x5a62fe
        pc = 0x5a62f7; continue;
      case 0x5a62f7:
        R.eax = (0x2710) | 0; // 5a62f7: mov eax, 0x2710
        pc = 0x5a6301; continue; // 5a62fc: jmp 0x5a6301
      case 0x5a62fe:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a62fe: movsx eax, ax
        pc = 0x5a6301; continue;
      case 0x5a6301:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a6301: mov word ptr [ecx], ax
        R.push(0x0); // 5a6304: push 0
        R.push(0x1784); // 5a6306: push 0x1784
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5a630b: lea ecx, [esp + 0x6c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5a630f: call 0x77bbe0
        R.push(0x0); // 5a6314: push 0
        R.push(0x0); // 5a6316: push 0
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5a6318: lea ecx, [esp + 0x6c]
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x5); // 5a631c: mov byte ptr [esp + 0x154], 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a6324: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a6329: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5a632f: lea edx, [esp + 0x64]
        R.push((R.ebx >>> 0)); // 5a6333: push ebx
        R.push((R.edx >>> 0)); // 5a6334: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5a6335: call 0x7861e0
        pc = 0x5a6991; continue; // 5a633a: jmp 0x5a6991
      case 0x5a633f:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a633f: mov eax, dword ptr [esp + 0x20]
        R.sub(((R.eax >>> 0) & 0xffff), 0x109a, 16); // 5a6343: cmp ax, 0x109a
        if (!R.cL) { pc = 0x5a6431; continue; } // 5a6347: jge 0x5a6431
        pc = 0x5a634d; continue;
      case 0x5a634d:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a634d: mov eax, dword ptr [esp + 0x1c]
        R.ebp = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5a6351: mov ebp, dword ptr [esp + 0x28]
        R.edx = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 5a6355: mov edx, dword ptr [eax + 8]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6358: mov al, byte ptr [esp + 0x13]
        R.sub(R.m.u8(((R.edx + R.ebp) | 0) >>> 0), ((R.eax >>> 0) & 0xff), 8); // 5a635c: cmp byte ptr [edx + ebp], al
        if (!R.zf) { pc = 0x5a6431; continue; } // 5a635f: jne 0x5a6431
        pc = 0x5a6365; continue;
      case 0x5a6365:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6365: mov edx, dword ptr [ecx]
        R.m.w16(((R.edx + R.edi + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.edi + 0xa) | 0) >>> 0), 0xff9c, 16)); // 5a6367: add word ptr [edx + edi + 0xa], -0x64
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a636d: mov ecx, dword ptr [ecx]
        R.eax = (((R.edx + R.edi + 0xa) | 0)) | 0; // 5a636f: lea eax, [edx + edi + 0xa]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6373: mov eax, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a6375: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a6378: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 5a637b: lea eax, [eax + ecx + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a637f: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 5a6382: cmp cx, 1
        if (!R.cL) { pc = 0x5a638f; continue; } // 5a6386: jge 0x5a638f
        pc = 0x5a6388; continue;
      case 0x5a6388:
        R.ecx = (0x1) | 0; // 5a6388: mov ecx, 1
        pc = 0x5a63a0; continue; // 5a638d: jmp 0x5a63a0
      case 0x5a638f:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 5a638f: cmp cx, 0x2710
        if (R.cLE) { pc = 0x5a639d; continue; } // 5a6394: jle 0x5a639d
        pc = 0x5a6396; continue;
      case 0x5a6396:
        R.ecx = (0x2710) | 0; // 5a6396: mov ecx, 0x2710
        pc = 0x5a63a0; continue; // 5a639b: jmp 0x5a63a0
      case 0x5a639d:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a639d: movsx ecx, cx
        pc = 0x5a63a0; continue;
      case 0x5a63a0:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5a63a0: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a63a3: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 5a63a5: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a63ab: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a63ae: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a63b1: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0), 0xff9c, 16)); // 5a63b3: add word ptr [eax + edx + 0xc], -0x64
        R.eax = (((R.eax + R.edx + 0xc) | 0)) | 0; // 5a63b9: lea eax, [eax + edx + 0xc]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a63bd: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a63bf: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a63c1: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a63c4: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 5a63c7: lea ecx, [eax + ecx + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a63cb: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5a63ce: cmp ax, 1
        if (!R.cL) { pc = 0x5a63db; continue; } // 5a63d2: jge 0x5a63db
        pc = 0x5a63d4; continue;
      case 0x5a63d4:
        R.eax = (0x1) | 0; // 5a63d4: mov eax, 1
        pc = 0x5a63eb; continue; // 5a63d9: jmp 0x5a63eb
      case 0x5a63db:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 5a63db: cmp ax, 0x2710
        if (R.cLE) { pc = 0x5a63e8; continue; } // 5a63df: jle 0x5a63e8
        pc = 0x5a63e1; continue;
      case 0x5a63e1:
        R.eax = (0x2710) | 0; // 5a63e1: mov eax, 0x2710
        pc = 0x5a63eb; continue; // 5a63e6: jmp 0x5a63eb
      case 0x5a63e8:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a63e8: movsx eax, ax
        pc = 0x5a63eb; continue;
      case 0x5a63eb:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a63eb: mov word ptr [ecx], ax
        R.push(0x0); // 5a63ee: push 0
        R.push(0x1784); // 5a63f0: push 0x1784
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5a63f5: lea ecx, [esp + 0x6c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 5a63f9: call 0x77bbe0
        R.push(0x1); // 5a63fe: push 1
        R.push(0x0); // 5a6400: push 0
        R.ecx = (((R.esp + 0x6c) | 0)) | 0; // 5a6402: lea ecx, [esp + 0x6c]
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x6); // 5a6406: mov byte ptr [esp + 0x154], 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 5a640e: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 5a6413: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x64) | 0)) | 0; // 5a6419: lea edx, [esp + 0x64]
        R.push((R.ebx >>> 0)); // 5a641d: push ebx
        R.push((R.edx >>> 0)); // 5a641e: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 5a641f: call 0x7861e0
        R.m.w8(((R.esp + 0x14c) | 0) >>> 0, 0x0); // 5a6424: mov byte ptr [esp + 0x14c], 0
        pc = 0x5a64c2; continue; // 5a642c: jmp 0x5a64c2
      case 0x5a6431:
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6431: mov eax, dword ptr [ebx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a6433: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a6436: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6439: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xa) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xa) | 0) >>> 0), 0xffce, 16)); // 5a643b: add word ptr [eax + edx + 0xa], -0x32
        R.eax = (((R.eax + R.edx + 0xa) | 0)) | 0; // 5a6441: lea eax, [eax + edx + 0xa]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6445: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6447: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a6449: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a644c: lea eax, [eax + edx*8]
        R.eax = (((R.eax + R.ecx + 0xa) | 0)) | 0; // 5a644f: lea eax, [eax + ecx + 0xa]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a6453: mov cx, word ptr [eax]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 5a6456: cmp cx, 1
        if (!R.cL) { pc = 0x5a6463; continue; } // 5a645a: jge 0x5a6463
        pc = 0x5a645c; continue;
      case 0x5a645c:
        R.ecx = (0x1) | 0; // 5a645c: mov ecx, 1
        pc = 0x5a6474; continue; // 5a6461: jmp 0x5a6474
      case 0x5a6463:
        R.sub(((R.ecx >>> 0) & 0xffff), 0x2710, 16); // 5a6463: cmp cx, 0x2710
        if (R.cLE) { pc = 0x5a6471; continue; } // 5a6468: jle 0x5a6471
        pc = 0x5a646a; continue;
      case 0x5a646a:
        R.ecx = (0x2710) | 0; // 5a646a: mov ecx, 0x2710
        pc = 0x5a6474; continue; // 5a646f: jmp 0x5a6474
      case 0x5a6471:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a6471: movsx ecx, cx
        pc = 0x5a6474; continue;
      case 0x5a6474:
        R.m.w16(((R.eax) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 5a6474: mov word ptr [eax], cx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6477: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 5a6479: mov ecx, dword ptr [0xb67a44]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a647f: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a6482: lea eax, [eax + edx*8]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6485: mov edx, dword ptr [ecx]
        R.m.w16(((R.eax + R.edx + 0xc) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.edx + 0xc) | 0) >>> 0), 0xffce, 16)); // 5a6487: add word ptr [eax + edx + 0xc], -0x32
        R.eax = (((R.eax + R.edx + 0xc) | 0)) | 0; // 5a648d: lea eax, [eax + edx + 0xc]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 5a6491: mov eax, dword ptr [ebx]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5a6493: mov ecx, dword ptr [ecx]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 5a6495: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 5a6498: lea eax, [eax + edx*8]
        R.ecx = (((R.eax + R.ecx + 0xc) | 0)) | 0; // 5a649b: lea ecx, [eax + ecx + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ecx) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a649f: mov ax, word ptr [ecx]
        R.sub(((R.eax >>> 0) & 0xffff), 0x1, 16); // 5a64a2: cmp ax, 1
        if (!R.cL) { pc = 0x5a64af; continue; } // 5a64a6: jge 0x5a64af
        pc = 0x5a64a8; continue;
      case 0x5a64a8:
        R.eax = (0x1) | 0; // 5a64a8: mov eax, 1
        pc = 0x5a64bf; continue; // 5a64ad: jmp 0x5a64bf
      case 0x5a64af:
        R.sub(((R.eax >>> 0) & 0xffff), 0x2710, 16); // 5a64af: cmp ax, 0x2710
        if (R.cLE) { pc = 0x5a64bc; continue; } // 5a64b3: jle 0x5a64bc
        pc = 0x5a64b5; continue;
      case 0x5a64b5:
        R.eax = (0x2710) | 0; // 5a64b5: mov eax, 0x2710
        pc = 0x5a64bf; continue; // 5a64ba: jmp 0x5a64bf
      case 0x5a64bc:
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a64bc: movsx eax, ax
        pc = 0x5a64bf; continue;
      case 0x5a64bf:
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 5a64bf: mov word ptr [ecx], ax
        pc = 0x5a64c2; continue;
      case 0x5a64c2:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a64c2: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 5a64c8: push ebx
        R.push((R.esi >>> 0)); // 5a64c9: push esi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5a64ca: call 0x4cf5f0
        R.ebp = ((R.eax >>> 0)) | 0; // 5a64cf: mov ebp, eax
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5a64d1: test ebp, ebp
        if (R.zf) { pc = 0x5a6930; continue; } // 5a64d3: je 0x5a6930
        pc = 0x5a64d9; continue;
      case 0x5a64d9:
        R.eax = (R.m.u32(((R.ebp + 0x45) | 0) >>> 0)) | 0; // 5a64d9: mov eax, dword ptr [ebp + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a64dc: test eax, eax
        if (!R.zf) { pc = 0x5a6595; continue; } // 5a64de: jne 0x5a6595
        pc = 0x5a64e4; continue;
      case 0x5a64e4:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a64e4: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a64e7: test eax, eax
        if (R.zf) { pc = 0x5a64ff; continue; } // 5a64e9: je 0x5a64ff
        pc = 0x5a64eb; continue;
      case 0x5a64eb:
        R.edx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 5a64eb: mov edx, dword ptr [esi + 0x39]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a64ee: mov ax, word ptr [eax + 0xb]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.edx + 0x80) | 0) >>> 0), 16); // 5a64f2: cmp ax, word ptr [edx + 0x80]
        if (!R.cLE) { pc = 0x5a6595; continue; } // 5a64f9: jg 0x5a6595
        pc = 0x5a64ff; continue;
      case 0x5a64ff:
        R.ecx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5a64ff: mov ecx, dword ptr [esp + 0x158]
        R.edx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 5a6506: mov edx, dword ptr [esp + 0x15c]
        R.push(0x0); // 5a650d: push 0
        R.push((R.ecx >>> 0)); // 5a650f: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5a6510: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 5a6514: push 0
        R.push((R.edx >>> 0)); // 5a6516: push edx
        R.push((R.esi >>> 0)); // 5a6517: push esi
        R.call(0x5a74b0, { n: 5, thisEcx: false, calleeClean: true }); // 5a6518: call 0x5a74b0
        R.push(0x0); // 5a651d: push 0
        R.push(0x200); // 5a651f: push 0x200
        R.ecx = ((R.ebp >>> 0)) | 0; // 5a6524: mov ecx, ebp
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5a6526: call 0x867700
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a652b: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 5a652f: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6530: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6535: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6538: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a653a: mov al, byte ptr [esp + 0x158]
        if (!R.zf) { pc = 0x5a6578; continue; } // 5a6541: jne 0x5a6578
        pc = 0x5a6543; continue;
      case 0x5a6543:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf1) & 0xff) << 0)) | 0; // 5a6543: mov cl, 0xf1
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 5a6545: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6547: mov cl, byte ptr [ebp + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a654a: movsx edx, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a654d: movsx edi, al
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5a6550: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5a6552: cmp edx, 0x64
        if (R.cLE) { pc = 0x5a6560; continue; } // 5a6555: jle 0x5a6560
        pc = 0x5a6557; continue;
      case 0x5a6557:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x64); // 5a6557: mov byte ptr [ebp + 0x44], 0x64
        pc = 0x5a6897; continue; // 5a655b: jmp 0x5a6897
      case 0x5a6560:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5a6560: cmp edx, -0x64
        if (!R.cL) { pc = 0x5a656e; continue; } // 5a6563: jge 0x5a656e
        pc = 0x5a6565; continue;
      case 0x5a6565:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x9c); // 5a6565: mov byte ptr [ebp + 0x44], 0x9c
        pc = 0x5a6897; continue; // 5a6569: jmp 0x5a6897
      case 0x5a656e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a656e: add cl, al
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a6570: mov byte ptr [ebp + 0x44], cl
        pc = 0x5a6897; continue; // 5a6573: jmp 0x5a6897
      case 0x5a6578:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 5a6578: mov cl, 0xfb
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 5a657a: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a657c: mov cl, byte ptr [ebp + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a657f: movsx edx, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a6582: movsx edi, al
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5a6585: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5a6587: cmp edx, 0x64
        if (R.cLE) { pc = 0x5a6560; continue; } // 5a658a: jle 0x5a6560
        pc = 0x5a658c; continue;
      case 0x5a658c:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x64); // 5a658c: mov byte ptr [ebp + 0x44], 0x64
        pc = 0x5a6897; continue; // 5a6590: jmp 0x5a6897
      case 0x5a6595:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6595: mov al, byte ptr [esp + 0x158]
        R.ecx = ((R.ecx & 0xffffff00) | (((0xec) & 0xff) << 0)) | 0; // 5a659c: mov cl, 0xec
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 5a659e: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a65a0: mov cl, byte ptr [ebp + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a65a3: movsx edx, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a65a6: movsx edi, al
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5a65a9: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5a65ab: cmp edx, 0x64
        if (R.cLE) { pc = 0x5a65b6; continue; } // 5a65ae: jle 0x5a65b6
        pc = 0x5a65b0; continue;
      case 0x5a65b0:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x64); // 5a65b0: mov byte ptr [ebp + 0x44], 0x64
        pc = 0x5a65c6; continue; // 5a65b4: jmp 0x5a65c6
      case 0x5a65b6:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5a65b6: cmp edx, -0x64
        if (!R.cL) { pc = 0x5a65c1; continue; } // 5a65b9: jge 0x5a65c1
        pc = 0x5a65bb; continue;
      case 0x5a65bb:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x9c); // 5a65bb: mov byte ptr [ebp + 0x44], 0x9c
        pc = 0x5a65c6; continue; // 5a65bf: jmp 0x5a65c6
      case 0x5a65c1:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a65c1: add cl, al
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a65c3: mov byte ptr [ebp + 0x44], cl
        pc = 0x5a65c6; continue;
      case 0x5a65c6:
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a65c6: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 5a65ca: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a65cb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a65d0: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a65d3: test eax, eax
        R.push(0x0); // 5a65d5: push 0
        if (!R.zf) { pc = 0x5a67d9; continue; } // 5a65d7: jne 0x5a67d9
        pc = 0x5a65dd; continue;
      case 0x5a65dd:
        R.push(0x200); // 5a65dd: push 0x200
        R.ecx = ((R.ebp >>> 0)) | 0; // 5a65e2: mov ecx, ebp
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5a65e4: call 0x867700
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a65e9: movsx eax, byte ptr [esi + 0x5b]
        R.edx = R.eax < 0 ? -1 : 0; // 5a65ed: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5a65ee: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5a65f0: sar eax, 1
        R.push((R.eax >>> 0)); // 5a65f2: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a65f3: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a65f8: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a65fb: test eax, eax
        if (!R.zf) { pc = 0x5a660b; continue; } // 5a65fd: jne 0x5a660b
        pc = 0x5a65ff; continue;
      case 0x5a65ff:
        R.push(0x1); // 5a65ff: push 1
        R.push((R.ebx >>> 0)); // 5a6601: push ebx
        R.push((R.esi >>> 0)); // 5a6602: push esi
        R.call(0x547e70, { n: 3, thisEcx: false, calleeClean: false }); // 5a6603: call 0x547e70
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a6608: add esp, 0xc
        pc = 0x5a660b; continue;
      case 0x5a660b:
        R.eax = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a660b: movsx eax, byte ptr [esi + 0x5b]
        R.edx = R.eax < 0 ? -1 : 0; // 5a660f: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5a6610: sub eax, edx
        R.eax = (R.sar((R.eax >>> 0), 0x1, 32)) | 0; // 5a6612: sar eax, 1
        R.push((R.eax >>> 0)); // 5a6614: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6615: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a661a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a661d: test eax, eax
        if (!R.zf) { pc = 0x5a6633; continue; } // 5a661f: jne 0x5a6633
        pc = 0x5a6621; continue;
      case 0x5a6621:
        R.ecx = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 5a6621: mov ecx, dword ptr [ebx + 0xcf]
        R.push(0x1); // 5a6627: push 1
        R.push((R.ecx >>> 0)); // 5a6629: push ecx
        R.push((R.esi >>> 0)); // 5a662a: push esi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 5a662b: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a6630: add esp, 0xc
        pc = 0x5a6633; continue;
      case 0x5a6633:
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 5a6633: mov eax, dword ptr [ebx + 0xbf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6639: test eax, eax
        if (R.zf) { pc = 0x5a6660; continue; } // 5a663b: je 0x5a6660
        pc = 0x5a663d; continue;
      case 0x5a663d:
        R.edx = (((R.m.u8(((R.eax + 0x5d) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a663d: movsx edx, byte ptr [eax + 0x5d]
        R.push((R.edx >>> 0)); // 5a6641: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6642: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6647: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a664a: test eax, eax
        if (!R.zf) { pc = 0x5a6660; continue; } // 5a664c: jne 0x5a6660
        pc = 0x5a664e; continue;
      case 0x5a664e:
        R.eax = (R.m.u32(((R.ebx + 0xbf) | 0) >>> 0)) | 0; // 5a664e: mov eax, dword ptr [ebx + 0xbf]
        R.push(0x1); // 5a6654: push 1
        R.push((R.esi >>> 0)); // 5a6656: push esi
        R.push((R.eax >>> 0)); // 5a6657: push eax
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 5a6658: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a665d: add esp, 0xc
        pc = 0x5a6660; continue;
      case 0x5a6660:
        R.sub(R.m.u8(((R.esp + 0x158) | 0) >>> 0), 0x1, 8); // 5a6660: cmp byte ptr [esp + 0x158], 1
        if (!R.zf) { pc = 0x5a6691; continue; } // 5a6668: jne 0x5a6691
        pc = 0x5a666a; continue;
      case 0x5a666a:
        R.ecx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a666a: movsx ecx, byte ptr [esi + 0x5b]
        R.push((R.ecx >>> 0)); // 5a666e: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a666f: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6674: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6677: test eax, eax
        if (!R.zf) { pc = 0x5a6991; continue; } // 5a6679: jne 0x5a6991
        pc = 0x5a667f; continue;
      case 0x5a667f:
        R.push(0x2); // 5a667f: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6681: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6686: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6689: test eax, eax
        if (!R.zf) { pc = 0x5a6991; continue; } // 5a668b: jne 0x5a6991
        pc = 0x5a6691; continue;
      case 0x5a6691:
        R.ebx = (R.add((R.ebx >>> 0), 0xd7, 32)) | 0; // 5a6691: add ebx, 0xd7
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0x32); // 5a6697: mov dword ptr [esp + 0x28], 0x32
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 5a669f: mov dword ptr [esp + 0x20], ebx
        pc = 0x5a66a3; continue;
      case 0x5a66a3:
        R.edx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a66a3: mov edx, dword ptr [esp + 0x20]
        R.edi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 5a66a7: mov edi, dword ptr [edx]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a66a9: test edi, edi
        if (R.zf) { pc = 0x5a67b6; continue; } // 5a66ab: je 0x5a67b6
        pc = 0x5a66b1; continue;
      case 0x5a66b1:
        R.ecx = (R.m.u32(((R.edi + 0x61) | 0) >>> 0)) | 0; // 5a66b1: mov ecx, dword ptr [edi + 0x61]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5a66b4: test ecx, ecx
        if (R.zf) { pc = 0x5a67b6; continue; } // 5a66b6: je 0x5a67b6
        pc = 0x5a66bc; continue;
      case 0x5a66bc:
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 5a66bc: cmp edi, esi
        if (R.zf) { pc = 0x5a67b6; continue; } // 5a66be: je 0x5a67b6
        pc = 0x5a66c4; continue;
      case 0x5a66c4:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a66c4: mov eax, dword ptr [esi + 0x61]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0x59) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a66c7: mov bl, byte ptr [edi + 0x59]
        R.ecx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 5a66ca: movsx ecx, word ptr [ecx + 0xb]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax + 0xb) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5a66ce: mov ax, word ptr [eax + 0xb]
        R.ecx = (R.add((R.ecx >>> 0), 0x4e2, 32)) | 0; // 5a66d2: add ecx, 0x4e2
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5a66d8: movsx edx, ax
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 5a66db: cmp ecx, edx
        if (!R.cL) { pc = 0x5a66eb; continue; } // 5a66dd: jge 0x5a66eb
        pc = 0x5a66df; continue;
      case 0x5a66df:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 5a66df: cmp bl, 5
        if (R.cLE) { pc = 0x5a66e9; continue; } // 5a66e2: jle 0x5a66e9
        pc = 0x5a66e4; continue;
      case 0x5a66e4:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5a66e4: add bl, 0xfe
        pc = 0x5a66eb; continue; // 5a66e7: jmp 0x5a66eb
      case 0x5a66e9:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5a66e9: dec bl
        pc = 0x5a66eb; continue;
      case 0x5a66eb:
        R.sub(((R.eax >>> 0) & 0xffff), 0xcb2, 16); // 5a66eb: cmp ax, 0xcb2
        if (R.cLE) { pc = 0x5a670e; continue; } // 5a66ef: jle 0x5a670e
        pc = 0x5a66f1; continue;
      case 0x5a66f1:
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a66f1: mov ecx, dword ptr [esp + 0x30]
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.ecx + 0x80) | 0) >>> 0), 16); // 5a66f5: cmp ax, word ptr [ecx + 0x80]
        if (R.cLE) { pc = 0x5a670e; continue; } // 5a66fc: jle 0x5a670e
        pc = 0x5a66fe; continue;
      case 0x5a66fe:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 5a66fe: cmp bl, 5
        if (R.cLE) { pc = 0x5a6708; continue; } // 5a6701: jle 0x5a6708
        pc = 0x5a6703; continue;
      case 0x5a6703:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5a6703: add bl, 0xfe
        pc = 0x5a670e; continue; // 5a6706: jmp 0x5a670e
      case 0x5a6708:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5a6708: test bl, bl
        if (R.zf) { pc = 0x5a670e; continue; } // 5a670a: je 0x5a670e
        pc = 0x5a670c; continue;
      case 0x5a670c:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5a670c: dec bl
        pc = 0x5a670e; continue;
      case 0x5a670e:
        R.push((R.edi >>> 0)); // 5a670e: push edi
        R.push((R.esi >>> 0)); // 5a670f: push esi
        R.call(0x547810, { n: 2, thisEcx: false, calleeClean: false }); // 5a6710: call 0x547810
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a6715: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6718: test eax, eax
        if (R.zf) { pc = 0x5a6731; continue; } // 5a671a: je 0x5a6731
        pc = 0x5a671c; continue;
      case 0x5a671c:
        R.sub(((R.ebx >>> 0) & 0xff), 0xf, 8); // 5a671c: cmp bl, 0xf
        if (!R.cLE) { pc = 0x5a6745; continue; } // 5a671f: jg 0x5a6745
        pc = 0x5a6721; continue;
      case 0x5a6721:
        R.sub(((R.ebx >>> 0) & 0xff), 0x5, 8); // 5a6721: cmp bl, 5
        if (R.cLE) { pc = 0x5a672b; continue; } // 5a6724: jle 0x5a672b
        pc = 0x5a6726; continue;
      case 0x5a6726:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0xfe, 8)) & 0xff) << 0)) | 0; // 5a6726: add bl, 0xfe
        pc = 0x5a6731; continue; // 5a6729: jmp 0x5a6731
      case 0x5a672b:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5a672b: test bl, bl
        if (R.zf) { pc = 0x5a6745; continue; } // 5a672d: je 0x5a6745
        pc = 0x5a672f; continue;
      case 0x5a672f:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 5a672f: dec bl
        pc = 0x5a6731; continue;
      case 0x5a6731:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 5a6731: test bl, bl
        if (R.zf) { pc = 0x5a6745; continue; } // 5a6733: je 0x5a6745
        pc = 0x5a6735; continue;
      case 0x5a6735:
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a6735: movsx edx, bl
        R.push((R.edx >>> 0)); // 5a6738: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6739: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a673e: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6741: test eax, eax
        if (!R.zf) { pc = 0x5a67b6; continue; } // 5a6743: jne 0x5a67b6
        pc = 0x5a6745; continue;
      case 0x5a6745:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a6745: mov ebx, dword ptr [esp + 0x30]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 5a6749: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 5a674f: push ebx
        R.push((R.edi >>> 0)); // 5a6750: push edi
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 5a6751: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6756: test eax, eax
        if (R.zf) { pc = 0x5a6768; continue; } // 5a6758: je 0x5a6768
        pc = 0x5a675a; continue;
      case 0x5a675a:
        R.push(0x0); // 5a675a: push 0
        R.push(0x400); // 5a675c: push 0x400
        R.ecx = ((R.eax >>> 0)) | 0; // 5a6761: mov ecx, eax
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5a6763: call 0x867700
        pc = 0x5a6768; continue;
      case 0x5a6768:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x1b) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6768: mov al, byte ptr [esp + 0x1b]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a676c: test al, al
        if (R.zf) { pc = 0x5a6793; continue; } // 5a676e: je 0x5a6793
        pc = 0x5a6770; continue;
      case 0x5a6770:
        R.eax = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5a6770: mov eax, dword ptr [esp + 0x158]
        R.ecx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 5a6777: mov ecx, dword ptr [esp + 0x15c]
        R.push(0x0); // 5a677e: push 0
        R.push((R.eax >>> 0)); // 5a6780: push eax
        R.push(0x1); // 5a6781: push 1
        R.push((R.ecx >>> 0)); // 5a6783: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 5a6784: mov ecx, dword ptr [esp + 0x2c]
        R.push((R.esi >>> 0)); // 5a6788: push esi
        R.call(0x5a74b0, { n: 5, thisEcx: false, calleeClean: true }); // 5a6789: call 0x5a74b0
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x0); // 5a678e: mov byte ptr [esp + 0x1b], 0
        pc = 0x5a6793; continue;
      case 0x5a6793:
        R.edx = (((R.m.u8(((R.edi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6793: movsx edx, byte ptr [edi + 0x5b]
        R.push((R.edx >>> 0)); // 5a6797: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6798: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a679d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a67a0: test eax, eax
        if (!R.zf) { pc = 0x5a67b6; continue; } // 5a67a2: jne 0x5a67b6
        pc = 0x5a67a4; continue;
      case 0x5a67a4:
        R.eax = (R.m.u32(((R.ebx + 0xcf) | 0) >>> 0)) | 0; // 5a67a4: mov eax, dword ptr [ebx + 0xcf]
        R.push(0x1); // 5a67aa: push 1
        R.push((R.eax >>> 0)); // 5a67ac: push eax
        R.push((R.edi >>> 0)); // 5a67ad: push edi
        R.call(0x547af0, { n: 3, thisEcx: false, calleeClean: false }); // 5a67ae: call 0x547af0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a67b3: add esp, 0xc
        pc = 0x5a67b6; continue;
      case 0x5a67b6:
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 5a67b6: mov ecx, dword ptr [esp + 0x20]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5a67ba: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.add((R.ecx >>> 0), 0x4, 32)) | 0; // 5a67be: add ecx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5a67c1: dec eax
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 5a67c2: mov dword ptr [esp + 0x20], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 5a67c6: mov dword ptr [esp + 0x28], eax
        if (!R.zf) { pc = 0x5a66a3; continue; } // 5a67ca: jne 0x5a66a3
        pc = 0x5a67d0; continue;
      case 0x5a67d0:
        R.ebx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5a67d0: mov ebx, dword ptr [esp + 0x30]
        pc = 0x5a686a; continue; // 5a67d4: jmp 0x5a686a
      case 0x5a67d9:
        R.ecx = (R.m.u32(((R.esp + 0x15c) | 0) >>> 0)) | 0; // 5a67d9: mov ecx, dword ptr [esp + 0x15c]
        R.edx = (R.m.u32(((R.esp + 0x160) | 0) >>> 0)) | 0; // 5a67e0: mov edx, dword ptr [esp + 0x160]
        R.push((R.ecx >>> 0)); // 5a67e7: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 5a67e8: mov ecx, dword ptr [esp + 0x24]
        R.push(0x0); // 5a67ec: push 0
        R.push((R.edx >>> 0)); // 5a67ee: push edx
        R.push((R.esi >>> 0)); // 5a67ef: push esi
        R.call(0x5a74b0, { n: 5, thisEcx: false, calleeClean: true }); // 5a67f0: call 0x5a74b0
        R.push(0x0); // 5a67f5: push 0
        R.push(0x200); // 5a67f7: push 0x200
        R.ecx = ((R.ebp >>> 0)) | 0; // 5a67fc: mov ecx, ebp
        R.call(0x867700, { n: 2, thisEcx: true, calleeClean: true }); // 5a67fe: call 0x867700
        R.eax = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6803: movsx eax, byte ptr [esi + 0x59]
        R.push((R.eax >>> 0)); // 5a6807: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6808: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a680d: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a6810: test eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x158) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6812: mov al, byte ptr [esp + 0x158]
        if (!R.zf) { pc = 0x5a6840; continue; } // 5a6819: jne 0x5a6840
        pc = 0x5a681b; continue;
      case 0x5a681b:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xf1) & 0xff) << 0)) | 0; // 5a681b: mov cl, 0xf1
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 5a681d: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a681f: mov cl, byte ptr [ebp + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a6822: movsx edx, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a6825: movsx edi, al
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5a6828: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5a682a: cmp edx, 0x64
        if (R.cLE) { pc = 0x5a6835; continue; } // 5a682d: jle 0x5a6835
        pc = 0x5a682f; continue;
      case 0x5a682f:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x64); // 5a682f: mov byte ptr [ebp + 0x44], 0x64
        pc = 0x5a686a; continue; // 5a6833: jmp 0x5a686a
      case 0x5a6835:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5a6835: cmp edx, -0x64
        if (!R.cL) { pc = 0x5a6865; continue; } // 5a6838: jge 0x5a6865
        pc = 0x5a683a; continue;
      case 0x5a683a:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x9c); // 5a683a: mov byte ptr [ebp + 0x44], 0x9c
        pc = 0x5a686a; continue; // 5a683e: jmp 0x5a686a
      case 0x5a6840:
        R.ecx = ((R.ecx & 0xffffff00) | (((0xfb) & 0xff) << 0)) | 0; // 5a6840: mov cl, 0xfb
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 5a6842: imul cl
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.ebp + 0x44) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6844: mov cl, byte ptr [ebp + 0x44]
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a6847: movsx edx, cl
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5a684a: movsx edi, al
        R.edx = (R.add((R.edx >>> 0), (R.edi >>> 0), 32)) | 0; // 5a684d: add edx, edi
        R.sub((R.edx >>> 0), 0x64, 32); // 5a684f: cmp edx, 0x64
        if (R.cLE) { pc = 0x5a685a; continue; } // 5a6852: jle 0x5a685a
        pc = 0x5a6854; continue;
      case 0x5a6854:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x64); // 5a6854: mov byte ptr [ebp + 0x44], 0x64
        pc = 0x5a686a; continue; // 5a6858: jmp 0x5a686a
      case 0x5a685a:
        R.sub((R.edx >>> 0), 0xffffff9c, 32); // 5a685a: cmp edx, -0x64
        if (!R.cL) { pc = 0x5a6865; continue; } // 5a685d: jge 0x5a6865
        pc = 0x5a685f; continue;
      case 0x5a685f:
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, 0x9c); // 5a685f: mov byte ptr [ebp + 0x44], 0x9c
        pc = 0x5a686a; continue; // 5a6863: jmp 0x5a686a
      case 0x5a6865:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.add(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5a6865: add cl, al
        R.m.w8(((R.ebp + 0x44) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 5a6867: mov byte ptr [ebp + 0x44], cl
        pc = 0x5a686a; continue;
      case 0x5a686a:
        R.logic(R.m.u8(((R.ebp + 0x45) | 0) >>> 0) & 0x20, 8); // 5a686a: test byte ptr [ebp + 0x45], 0x20
        if (R.zf) { pc = 0x5a6897; continue; } // 5a686e: je 0x5a6897
        pc = 0x5a6870; continue;
      case 0x5a6870:
        R.eax = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a6870: movsx eax, byte ptr [esi + 0x5a]
        R.push((R.eax >>> 0)); // 5a6874: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6875: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a687a: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a687d: test eax, eax
        if (!R.zf) { pc = 0x5a6897; continue; } // 5a687f: jne 0x5a6897
        pc = 0x5a6881; continue;
      case 0x5a6881:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xa, 8); // 5a6881: cmp byte ptr [esi + 0x59], 0xa
        if (!R.cL) { pc = 0x5a6897; continue; } // 5a6885: jge 0x5a6897
        pc = 0x5a6887; continue;
      case 0x5a6887:
        R.ecx = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 5a6887: mov ecx, dword ptr [0xad9c6c]
        R.push(0x0); // 5a688d: push 0
        R.push(0x0); // 5a688f: push 0
        R.push((R.esi >>> 0)); // 5a6891: push esi
        R.call(0x419840, { n: 3, thisEcx: true, calleeClean: true }); // 5a6892: call 0x419840
        pc = 0x5a6897; continue;
      case 0x5a6897:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 5a6897: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a689a: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a689c: je 0x5a6930
        pc = 0x5a68a2; continue;
      case 0x5a68a2:
        R.sub(R.m.u16(((R.eax + 0xb) | 0) >>> 0), 0x1a5e, 16); // 5a68a2: cmp word ptr [eax + 0xb], 0x1a5e
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a68a8: jle 0x5a6930
        pc = 0x5a68ae; continue;
      case 0x5a68ae:
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0xcb2, 16); // 5a68ae: cmp word ptr [eax + 0xd], 0xcb2
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a68b4: jle 0x5a6930
        pc = 0x5a68b6; continue;
      case 0x5a68b6:
        R.sub(R.m.u16(((R.eax + 0x5) | 0) >>> 0), 0x78, 16); // 5a68b6: cmp word ptr [eax + 5], 0x78
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a68bb: jle 0x5a6930
        pc = 0x5a68bd; continue;
      case 0x5a68bd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a68bd: mov al, byte ptr [esi + 0x18]
        R.sub(((R.eax >>> 0) & 0xff), 0x13, 8); // 5a68c0: cmp al, 0x13
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a68c2: jle 0x5a6930
        pc = 0x5a68c4; continue;
      case 0x5a68c4:
        R.sub(((R.eax >>> 0) & 0xff), 0x22, 8); // 5a68c4: cmp al, 0x22
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a68c6: jge 0x5a6930
        pc = 0x5a68c8; continue;
      case 0x5a68c8:
        R.sub(R.m.u8(((R.esi + 0x57) | 0) >>> 0), 0xa, 8); // 5a68c8: cmp byte ptr [esi + 0x57], 0xa
        if (R.cLE) { pc = 0x5a6930; continue; } // 5a68cc: jle 0x5a6930
        pc = 0x5a68ce; continue;
      case 0x5a68ce:
        R.sub(R.m.u8(((R.esi + 0x5b) | 0) >>> 0), 0xa, 8); // 5a68ce: cmp byte ptr [esi + 0x5b], 0xa
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a68d2: jge 0x5a6930
        pc = 0x5a68d4; continue;
      case 0x5a68d4:
        R.sub(R.m.u8(((R.esi + 0x59) | 0) >>> 0), 0xa, 8); // 5a68d4: cmp byte ptr [esi + 0x59], 0xa
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a68d8: jge 0x5a6930
        pc = 0x5a68da; continue;
      case 0x5a68da:
        R.sub(R.m.u8(((R.esi + 0x5d) | 0) >>> 0), 0xa, 8); // 5a68da: cmp byte ptr [esi + 0x5d], 0xa
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a68de: jge 0x5a6930
        pc = 0x5a68e0; continue;
      case 0x5a68e0:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5a68e0: mov ecx, ebp
        R.call(0x8676f0, { n: 0, thisEcx: true, calleeClean: false }); // 5a68e2: call 0x8676f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a68e7: test eax, eax
        if (!R.zf) { pc = 0x5a68f2; continue; } // 5a68e9: jne 0x5a68f2
        pc = 0x5a68eb; continue;
      case 0x5a68eb:
        R.eax = (R.m.u32(((R.ebp + 0x45) | 0) >>> 0)) | 0; // 5a68eb: mov eax, dword ptr [ebp + 0x45]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a68ee: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a68f0: je 0x5a6930
        pc = 0x5a68f2; continue;
      case 0x5a68f2:
        R.sub(R.m.u8(((R.ebp + 0x44) | 0) >>> 0), 0xe7, 8); // 5a68f2: cmp byte ptr [ebp + 0x44], 0xe7
        if (!R.cL) { pc = 0x5a6930; continue; } // 5a68f6: jge 0x5a6930
        pc = 0x5a68f8; continue;
      case 0x5a68f8:
        R.ecx = ((R.ebp >>> 0)) | 0; // 5a68f8: mov ecx, ebp
        R.call(0x866f60, { n: 0, thisEcx: true, calleeClean: false }); // 5a68fa: call 0x866f60
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a68ff: test eax, eax
        if (R.zf) { pc = 0x5a6930; continue; } // 5a6901: je 0x5a6930
        pc = 0x5a6903; continue;
      case 0x5a6903:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6903: mov al, byte ptr [esp + 0x15c]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a690a: test al, al
        if (R.zf) { pc = 0x5a691f; continue; } // 5a690c: je 0x5a691f
        pc = 0x5a690e; continue;
      case 0x5a690e:
        R.ecx = (((R.m.u8(((R.esi + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 5a690e: movsx ecx, byte ptr [esi + 0x59]
        R.push((R.ecx >>> 0)); // 5a6912: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 5a6913: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a6918: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a691b: test eax, eax
        if (!R.zf) { pc = 0x5a6930; continue; } // 5a691d: jne 0x5a6930
        pc = 0x5a691f; continue;
      case 0x5a691f:
        R.push(0x1); // 5a691f: push 1
        R.push(0x3); // 5a6921: push 3
        pc = 0x5a6923; continue;
      case 0x5a6923:
        R.ecx = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 5a6923: mov ecx, dword ptr [0xae2a30]
        R.push((R.ebx >>> 0)); // 5a6929: push ebx
        R.push((R.esi >>> 0)); // 5a692a: push esi
        R.call(0x56a100, { n: 4, thisEcx: true, calleeClean: true }); // 5a692b: call 0x56a100
        pc = 0x5a6930; continue;
      case 0x5a6930:
        R.edx = (R.m.u32(((R.esp + 0x158) | 0) >>> 0)) | 0; // 5a6930: mov edx, dword ptr [esp + 0x158]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 5a6937: lea eax, [esp + 0x28]
        R.push((R.edx >>> 0)); // 5a693b: push edx
        R.push((R.eax >>> 0)); // 5a693c: push eax
        R.ecx = (0xae2c90) | 0; // 5a693d: mov ecx, 0xae2c90
        R.call(0x54c770, { n: 2, thisEcx: true, calleeClean: true }); // 5a6942: call 0x54c770
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 5a6947: lea ecx, [esp + 0x30]
        R.push((R.eax >>> 0)); // 5a694b: push eax
        R.push((R.ecx >>> 0)); // 5a694c: push ecx
        R.ecx = (((R.esp + 0x4e) | 0)) | 0; // 5a694d: lea ecx, [esp + 0x4e]
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x7); // 5a6951: mov byte ptr [esp + 0x154], 7
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 5a6959: call 0x417c10
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x15c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a695e: mov al, byte ptr [esp + 0x15c]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x27) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5a6965: mov dl, byte ptr [esp + 0x27]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a6969: mov ecx, dword ptr [esi]
        R.m.w8(((R.esp + 0x44) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 5a696b: mov byte ptr [esp + 0x44], al
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5a696f: mov eax, dword ptr [esp + 0x1c]
        R.m.w8(((R.esp + 0x45) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 5a6973: mov byte ptr [esp + 0x45], dl
        R.edx = (((R.esp + 0x40) | 0)) | 0; // 5a6977: lea edx, [esp + 0x40]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.ecx >>> 0)); // 5a697b: mov dword ptr [esp + 0x40], ecx
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5a697f: mov ecx, dword ptr [eax]
        R.push(0xe); // 5a6981: push 0xe
        R.push((R.edx >>> 0)); // 5a6983: push edx
        R.m.w8(((R.esp + 0x154) | 0) >>> 0, 0x0); // 5a6984: mov byte ptr [esp + 0x154], 0
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 5a698c: call 0x68d0d0
        pc = 0x5a6991; continue;
      case 0x5a6991:
        R.ecx = (R.m.u32(((R.esp + 0x144) | 0) >>> 0)) | 0; // 5a6991: mov ecx, dword ptr [esp + 0x144]
        R.edi = (R.pop()) | 0; // 5a6998: pop edi
        R.esi = (R.pop()) | 0; // 5a6999: pop esi
        R.ebp = (R.pop()) | 0; // 5a699a: pop ebp
        R.ebx = (R.pop()) | 0; // 5a699b: pop ebx
        /* fs */ // 5a699c: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x140, 32)) | 0; // 5a69a3: add esp, 0x140
        return R.ret(3); // 5a69a9: ret 0xc
      default: throw new Error(`f_5a5980: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
