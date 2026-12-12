// 0x754a30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 544520=2, 546ab0=2, 54c5b0=2tc, 587600=4, 5b7d20=1, 600a50=5, 735870=3tc, 741020=4tc, 755340=5c, 758010=4c, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 8ce990=4tc, 8d1da0=4tc, 945333=4
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_754a30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x754a30;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x754a30:
        R.push(0xffffffff); // 754a30: push -1
        R.push(0x95d8bb); // 754a32: push 0x95d8bb
        R.eax = (0) | 0; // 754a37: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 754a3d: push eax
        /* fs */ // 754a3e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x1bc, 32)) | 0; // 754a45: sub esp, 0x1bc
        R.push((R.ebp >>> 0)); // 754a4b: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 754a4c: mov ebp, ecx
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 754a4e: xor ecx, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 754a50: mov dword ptr [esp + 0x20], ebp
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 754a54: mov eax, dword ptr [ebp + 0x14]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 754a57: mov dword ptr [esp + 0x2c], ecx
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 754a5b: cmp eax, ecx
        if (R.zf) { pc = 0x755320; continue; } // 754a5d: je 0x755320
        pc = 0x754a63; continue;
      case 0x754a63:
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 754a63: mov dword ptr [esp + 0x1c], ecx
        if (R.cLE) { pc = 0x755305; continue; } // 754a67: jle 0x755305
        pc = 0x754a6d; continue;
      case 0x754a6d:
        R.push((R.ebx >>> 0)); // 754a6d: push ebx
        R.push((R.esi >>> 0)); // 754a6e: push esi
        R.push((R.edi >>> 0)); // 754a6f: push edi
        pc = 0x754a70; continue;
      case 0x754a70:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 754a70: mov eax, dword ptr [esp + 0x28]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 754a74: lea eax, [eax + eax*4]
        R.edi = (((R.eax + R.eax * 4) | 0)) | 0; // 754a77: lea edi, [eax + eax*4]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754a7a: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (((R.edi + R.eax) | 0)) | 0; // 754a7d: lea ecx, [edi + eax]
        R.eax = (R.m.u32(((R.edi + R.eax) | 0) >>> 0)) | 0; // 754a80: mov eax, dword ptr [edi + eax]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 754a83: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 754a86: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 754a89: mov edx, dword ptr [0xae23bc]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 754a8f: lea eax, [eax + eax*4]
        R.ebx = (((R.edx + R.eax * 2) | 0)) | 0; // 754a92: lea ebx, [edx + eax*2]
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 754a95: mov eax, dword ptr [ecx + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 754a98: mov edx, dword ptr [0xae23b4]
        R.push((R.ebx >>> 0)); // 754a9e: push ebx
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 754a9f: lea ecx, [eax + eax*8]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 754aa2: add edx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 754aa4: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 754aa7: add ecx, eax
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 754aa9: mov dword ptr [esp + 0x38], ebx
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 754aad: lea eax, [edx + ecx*4]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 754ab0: mov ecx, dword ptr [0xae1050]
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, (R.eax >>> 0)); // 754ab6: mov dword ptr [esp + 0x40], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 754aba: call 0x4cf5a0
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 754abf: xor ecx, ecx
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 754ac1: mov dword ptr [0xae1080], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 754ac6: cmp eax, ecx
        if (R.zf) { pc = 0x754b05; continue; } // 754ac8: je 0x754b05
        pc = 0x754aca; continue;
      case 0x754aca:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 754aca: mov eax, dword ptr [eax + 4]
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 754acd: mov esi, dword ptr [0xae23b4]
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 754ad3: add esi, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 754ad5: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 754ad8: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 754adb: add edx, eax
        R.esi = (((R.esi + R.edx * 4) | 0)) | 0; // 754add: lea esi, [esi + edx*4]
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 754ae0: cmp esi, ecx
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.esi >>> 0)); // 754ae2: mov dword ptr [esp + 0x20], esi
        if (R.zf) { pc = 0x754b09; continue; } // 754ae6: je 0x754b09
        pc = 0x754ae8; continue;
      case 0x754ae8:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 754ae8: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 754aee: push esi
        R.push((R.ebx >>> 0)); // 754aef: push ebx
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 754af0: call 0x4cf5f0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 754af5: mov dword ptr [esp + 0x14], eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 754af9: mov eax, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.eax >>> 0)); // 754aff: mov dword ptr [esp + 0x38], eax
        pc = 0x754b0d; continue; // 754b03: jmp 0x754b0d
      case 0x754b05:
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ecx >>> 0)); // 754b05: mov dword ptr [esp + 0x20], ecx
        pc = 0x754b09; continue;
      case 0x754b09:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 754b09: mov dword ptr [esp + 0x14], ecx
        pc = 0x754b0d; continue;
      case 0x754b0d:
        R.ecx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 754b0d: mov ecx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754b13: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 754b16: mov esi, dword ptr [0xae2c90]
        R.edx = (((R.esp + 0x6c) | 0)) | 0; // 754b1c: lea edx, [esp + 0x6c]
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.ecx >>> 0)); // 754b20: mov dword ptr [esp + 0x60], ecx
        R.push(0x1f); // 754b24: push 0x1f
        R.push((R.edx >>> 0)); // 754b26: push edx
        R.ecx = (((R.edi + R.eax + 0x8) | 0)) | 0; // 754b27: lea ecx, [edi + eax + 8]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.esi >>> 0)); // 754b2b: mov dword ptr [esp + 0x64], esi
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 754b2f: call 0x54c5b0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 754b34: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x5e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 754b38: mov dx, word ptr [esp + 0x5e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 754b3d: cmp dx, cx
        if (!R.cBE) { pc = 0x754b6b; continue; } // 754b40: ja 0x754b6b
        pc = 0x754b42; continue;
      case 0x754b42:
        if (R.cf) { pc = 0x754b52; continue; } // 754b42: jb 0x754b52
        pc = 0x754b44; continue;
      case 0x754b44:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 754b44: xor ecx, ecx
        R.sub(((R.esi >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 754b46: cmp si, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 754b49: setg cl
        R.eax = ((R.ecx >>> 0)) | 0; // 754b4c: mov eax, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754b4e: test eax, eax
        if (!R.zf) { pc = 0x754b6b; continue; } // 754b50: jne 0x754b6b
        pc = 0x754b52; continue;
      case 0x754b52:
        R.edx = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 754b52: mov edx, dword ptr [esp + 0x38]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 754b56: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 754b58: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 754b5b: test al, al
        if (!R.zf) { pc = 0x754b6b; continue; } // 754b5d: jne 0x754b6b
        pc = 0x754b5f; continue;
      case 0x754b5f:
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 754b5f: mov edx, dword ptr [ebx + 0x61]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 754b62: test edx, edx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 754b64: sete al
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 754b67: test al, al
        if (R.zf) { pc = 0x754b9a; continue; } // 754b69: je 0x754b9a
        pc = 0x754b6b; continue;
      case 0x754b6b:
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 754b6b: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754b6e: mov eax, dword ptr [ebp + 0xc]
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 754b71: add edi, eax
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 754b73: lea ecx, [ecx + ecx*4]
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 754b76: lea edx, [eax + ecx*4]
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 754b79: mov eax, dword ptr [esp + 0x28]
        R.esi = (((R.ecx + R.edx + -0x19) | 0)) | 0; // 754b7d: lea esi, [ecx + edx - 0x19]
        R.ecx = (0x6) | 0; // 754b81: mov ecx, 6
        R.str('rep movsd'); // 754b86: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.str('movsb'); // 754b88: movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 754b89: mov ecx, dword ptr [ebp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 754b8c: dec ecx
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 754b8d: dec eax
        R.m.w32(((R.ebp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 754b8e: mov dword ptr [ebp + 0x14], ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 754b91: mov dword ptr [esp + 0x28], eax
        pc = 0x7552ee; continue; // 754b95: jmp 0x7552ee
      case 0x754b9a:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 754b9a: mov eax, dword ptr [esp + 0x3c]
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 754b9e: mov ecx, dword ptr [0xde1f54]
        R.push(0x0); // 754ba4: push 0
        R.push(0x0); // 754ba6: push 0
        R.push((R.eax >>> 0)); // 754ba8: push eax
        R.push((R.ebx >>> 0)); // 754ba9: push ebx
        R.call(0x8ce990, { n: 4, thisEcx: true, calleeClean: true }); // 754baa: call 0x8ce990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754baf: test eax, eax
        if (R.zf) { pc = 0x7552ee; continue; } // 754bb1: je 0x7552ee
        pc = 0x754bb7; continue;
      case 0x754bb7:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754bb7: mov ecx, dword ptr [ebp + 0xc]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi + R.ecx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 754bba: mov al, byte ptr [edi + ecx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 754bbe: test al, al
        if (!R.zf) { pc = 0x7551f2; continue; } // 754bc0: jne 0x7551f2
        pc = 0x754bc6; continue;
      case 0x754bc6:
        R.push(0x19); // 754bc6: push 0x19
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 754bc8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 754bcd: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754bd0: test eax, eax
        if (!R.zf) { pc = 0x7551f2; continue; } // 754bd2: jne 0x7551f2
        pc = 0x754bd8; continue;
      case 0x754bd8:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754bd8: mov eax, dword ptr [ebp + 0xc]
        R.edx = (R.logic((R.edx >>> 0) | 0xffffffff, 32)) | 0; // 754bdb: or edx, 0xffffffff
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.edx >>> 0)); // 754bde: mov dword ptr [esp + 0x44], edx
        R.eax = (R.add((R.eax >>> 0), (R.edi >>> 0), 32)) | 0; // 754be2: add eax, edi
        R.m.w32(((R.esp + 0x48) | 0) >>> 0, (R.edx >>> 0)); // 754be4: mov dword ptr [esp + 0x48], edx
        R.m.w32(((R.esp + 0x4c) | 0) >>> 0, (R.edx >>> 0)); // 754be8: mov dword ptr [esp + 0x4c], edx
        R.m.w32(((R.esp + 0x50) | 0) >>> 0, (R.edx >>> 0)); // 754bec: mov dword ptr [esp + 0x50], edx
        R.m.w32(((R.esp + 0x54) | 0) >>> 0, (R.edx >>> 0)); // 754bf0: mov dword ptr [esp + 0x54], edx
        R.ecx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 754bf4: mov ecx, dword ptr [eax + 4]
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 754bf7: mov dl, 1
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ecx >>> 0)); // 754bf9: mov dword ptr [esp + 0x44], ecx
        R.m.w8(((R.eax + 0x10) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 754bfd: mov byte ptr [eax + 0x10], dl
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 754c00: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 754c03: xor eax, eax
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 754c05: mov byte ptr [esp + 0x24], dl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 754c09: test ecx, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 754c0b: mov dword ptr [esp + 0x1c], eax
        if (R.cLE) { pc = 0x754c63; continue; } // 754c0f: jle 0x754c63
        pc = 0x754c11; continue;
      case 0x754c11:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 754c11: xor ecx, ecx
        pc = 0x754c13; continue;
      case 0x754c13:
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 754c13: cmp dl, 5
        if (!R.cL) { pc = 0x754c63; continue; } // 754c16: jge 0x754c63
        pc = 0x754c18; continue;
      case 0x754c18:
        R.sub(R.m.u32(((R.esp + 0x28) | 0) >>> 0), (R.eax >>> 0), 32); // 754c18: cmp dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 0x754c50; continue; } // 754c1c: je 0x754c50
        pc = 0x754c1e; continue;
      case 0x754c1e:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754c1e: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 754c21: mov esi, dword ptr [eax + ecx]
        R.sub((R.esi >>> 0), R.m.u32(((R.eax + R.edi) | 0) >>> 0), 32); // 754c24: cmp esi, dword ptr [eax + edi]
        if (!R.zf) { pc = 0x754c50; continue; } // 754c27: jne 0x754c50
        pc = 0x754c29; continue;
      case 0x754c29:
        R.sub(R.m.u8(((R.eax + R.ecx + 0x10) | 0) >>> 0), 0x0, 8); // 754c29: cmp byte ptr [eax + ecx + 0x10], 0
        R.esi = (((R.eax + R.ecx + 0x10) | 0)) | 0; // 754c2e: lea esi, [eax + ecx + 0x10]
        if (!R.zf) { pc = 0x7552ee; continue; } // 754c32: jne 0x7552ee
        pc = 0x754c38; continue;
      case 0x754c38:
        R.eax = (R.m.u32(((R.eax + R.ecx + 0x4) | 0) >>> 0)) | 0; // 754c38: mov eax, dword ptr [eax + ecx + 4]
        R.edx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 754c3c: movsx edx, dl
        R.m.w32(((R.esp + R.edx * 4 + 0x44) | 0) >>> 0, (R.eax >>> 0)); // 754c3f: mov dword ptr [esp + edx*4 + 0x44], eax
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 754c43: mov dl, byte ptr [esp + 0x24]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 754c47: inc dl
        R.m.w8(((R.esi) | 0) >>> 0, 0x1); // 754c49: mov byte ptr [esi], 1
        R.m.w8(((R.esp + 0x24) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 754c4c: mov byte ptr [esp + 0x24], dl
        pc = 0x754c50; continue;
      case 0x754c50:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 754c50: mov eax, dword ptr [esp + 0x1c]
        R.esi = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 754c54: mov esi, dword ptr [ebp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 754c57: inc eax
        R.ecx = (R.add((R.ecx >>> 0), 0x19, 32)) | 0; // 754c58: add ecx, 0x19
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 754c5b: cmp eax, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 754c5d: mov dword ptr [esp + 0x1c], eax
        if (R.cL) { pc = 0x754c13; continue; } // 754c61: jl 0x754c13
        pc = 0x754c63; continue;
      case 0x754c63:
        R.push(0x0); // 754c63: push 0
        R.push(0xfbc); // 754c65: push 0xfbc
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754c6a: lea ecx, [esp + 0x7c]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 754c6e: call 0x77bbe0
        R.ecx = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 754c73: mov ecx, dword ptr [ebx]
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0x0); // 754c75: mov dword ptr [esp + 0x1d4], 0
        R.push((R.ecx >>> 0)); // 754c80: push ecx
        R.push(0x0); // 754c81: push 0
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754c83: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754c87: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 754c8c: mov edx, dword ptr [ebx + 4]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754c8f: lea ecx, [esp + 0x74]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 754c93: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 754c96: push eax
        R.push(0x1); // 754c97: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754c99: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 754c9e: mov ecx, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 754ca1: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754ca4: lea ecx, [esp + 0x74]
        R.push((R.edx >>> 0)); // 754ca8: push edx
        R.push(0x2); // 754ca9: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754cab: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 754cb0: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 754cb3: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 754cb6: push ecx
        R.push(0x3); // 754cb7: push 3
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754cb9: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754cbd: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 754cc2: mov esi, dword ptr [esp + 0x20]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 754cc6: test esi, esi
        if (R.zf) { pc = 0x754ccf; continue; } // 754cc8: je 0x754ccf
        pc = 0x754cca; continue;
      case 0x754cca:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 754cca: mov edx, dword ptr [esi]
        R.push((R.edx >>> 0)); // 754ccc: push edx
        pc = 0x754cd1; continue; // 754ccd: jmp 0x754cd1
      case 0x754ccf:
        R.push(0xffffffff); // 754ccf: push -1
        pc = 0x754cd1; continue;
      case 0x754cd1:
        R.push(0x4); // 754cd1: push 4
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754cd3: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754cd7: call 0x785790
        R.sub(R.m.u8(((R.ebx + 0x5b) | 0) >>> 0), 0xf, 8); // 754cdc: cmp byte ptr [ebx + 0x5b], 0xf
        if (!R.cL) { pc = 0x754d3f; continue; } // 754ce0: jge 0x754d3f
        pc = 0x754ce2; continue;
      case 0x754ce2:
        R.sub(R.m.u8(((R.ebx + 0x59) | 0) >>> 0), 0xf, 8); // 754ce2: cmp byte ptr [ebx + 0x59], 0xf
        if (!R.cL) { pc = 0x754d3f; continue; } // 754ce6: jge 0x754d3f
        pc = 0x754ce8; continue;
      case 0x754ce8:
        R.push(0x30d4); // 754ce8: push 0x30d4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 754ced: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 754cf2: mov ecx, dword ptr [ebx + 0x61]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 754cf5: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0xd) | 0) >>> 0)) << 16 >> 16)) | 0; // 754cf8: movsx edx, word ptr [ecx + 0xd]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 754cfc: cmp edx, eax
        if (R.cLE) { pc = 0x754d3f; continue; } // 754cfe: jle 0x754d3f
        pc = 0x754d00; continue;
      case 0x754d00:
        R.ecx = (((R.m.u8(((R.ebx + 0x59) | 0) >>> 0)) << 24 >> 24)) | 0; // 754d00: movsx ecx, byte ptr [ebx + 0x59]
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754d04: mov eax, dword ptr [ebp + 0xc]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.ecx >>> 0)); // 754d07: mov dword ptr [esp + 0x30], ecx
        R.fpush(R.m.s32(((R.edi + R.eax + 0x15) | 0) >>> 0)); // 754d0b: fild dword ptr [edi + eax + 0x15]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 754d0f: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 12.5; // 754d13: fmul qword ptr [0x96afc8]
        R.st[0] = R.st[0] + 500.0; // 754d19: fadd qword ptr [0x968878]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 754d1f: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 754d21: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x1, 8); // 754d23: test ah, 1
        if (R.zf) { pc = 0x754d3f; continue; } // 754d26: je 0x754d3f
        pc = 0x754d28; continue;
      case 0x754d28:
        R.push(0x24); // 754d28: push 0x24
        R.push(0x5); // 754d2a: push 5
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754d2c: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754d30: call 0x785790
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x1); // 754d35: mov dword ptr [esp + 0x40], 1
        pc = 0x754d5d; continue; // 754d3d: jmp 0x754d5d
      case 0x754d3f:
        R.push(0x3); // 754d3f: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 754d41: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 754d46: add esp, 4
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754d49: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 754d4d: push eax
        R.push(0x5); // 754d4e: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754d50: call 0x785790
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 754d55: mov dword ptr [esp + 0x40], 0
        pc = 0x754d5d; continue;
      case 0x754d5d:
        R.edx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 754d5d: mov edx, dword ptr [ebp + 0xc]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754d60: lea ecx, [esp + 0x74]
        R.eax = (R.m.u32(((R.edi + R.edx + 0x11) | 0) >>> 0)) | 0; // 754d64: mov eax, dword ptr [edi + edx + 0x11]
        R.push((R.eax >>> 0)); // 754d68: push eax
        R.push(0x6); // 754d69: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754d6b: call 0x785790
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 754d70: test esi, esi
        if (R.zf) { pc = 0x754da1; continue; } // 754d72: je 0x754da1
        pc = 0x754d74; continue;
      case 0x754d74:
        R.push(0x0); // 754d74: push 0
        R.push(0x0); // 754d76: push 0
        R.push(0x1); // 754d78: push 1
        R.push(0x0); // 754d7a: push 0
        R.push((R.esi >>> 0)); // 754d7c: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 754d7d: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 754d82: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754d85: test eax, eax
        if (!R.zf) { pc = 0x754da1; continue; } // 754d87: jne 0x754da1
        pc = 0x754d89; continue;
      case 0x754d89:
        R.ecx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 754d89: mov ecx, dword ptr [esi + 0xcf]
        R.push(0x1f); // 754d8f: push 0x1f
        R.push((R.ebx >>> 0)); // 754d91: push ebx
        R.push((R.ecx >>> 0)); // 754d92: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 754d93: mov ecx, ebp
        R.call(0x735870, { n: 3, thisEcx: true, calleeClean: true }); // 754d95: call 0x735870
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 754d9a: mov dword ptr [esp + 0x30], eax
        R.push((R.eax >>> 0)); // 754d9e: push eax
        pc = 0x754dab; continue; // 754d9f: jmp 0x754dab
      case 0x754da1:
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, 0x0); // 754da1: mov dword ptr [esp + 0x30], 0
        R.push(0x0); // 754da9: push 0
        pc = 0x754dab; continue;
      case 0x754dab:
        R.push(0x7); // 754dab: push 7
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754dad: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754db1: call 0x785790
        R.push((R.esi >>> 0)); // 754db6: push esi
        R.push((R.ebx >>> 0)); // 754db7: push ebx
        R.call(0x546ab0, { n: 2, thisEcx: false, calleeClean: false }); // 754db8: call 0x546ab0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 754dbd: add esp, 8
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754dc0: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 754dc4: push eax
        R.push(0x8); // 754dc5: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754dc7: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0x61) | 0) >>> 0)) | 0; // 754dcc: mov edx, dword ptr [ebx + 0x61]
        R.push((R.edx >>> 0)); // 754dcf: push edx
        R.call(0x5b7d20, { n: 1, thisEcx: false, calleeClean: false }); // 754dd0: call 0x5b7d20
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 754dd5: movsx eax, ax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 754dd8: add esp, 4
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754ddb: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 754ddf: push eax
        R.push(0x9); // 754de0: push 9
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754de2: call 0x785790
        R.esi = (R.m.u32(((R.esp + 0x38) | 0) >>> 0)) | 0; // 754de7: mov esi, dword ptr [esp + 0x38]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 754deb: test esi, esi
        if (R.zf) { pc = 0x754e2a; continue; } // 754ded: je 0x754e2a
        pc = 0x754def; continue;
      case 0x754def:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 754def: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 754df1: push ecx
        R.push(0xa); // 754df2: push 0xa
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754df4: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754df8: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 754dfd: mov edx, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754e00: lea ecx, [esp + 0x74]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 754e04: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 754e07: push eax
        R.push(0xb); // 754e08: push 0xb
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e0a: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 754e0f: mov ecx, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 754e12: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 754e15: lea ecx, [esp + 0x74]
        R.push((R.edx >>> 0)); // 754e19: push edx
        R.push(0xc); // 754e1a: push 0xc
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e1c: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 754e21: mov eax, dword ptr [esi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 754e24: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 754e27: push ecx
        pc = 0x754e53; continue; // 754e28: jmp 0x754e53
      case 0x754e2a:
        R.push(0xffffffff); // 754e2a: push -1
        R.push(0xa); // 754e2c: push 0xa
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754e2e: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e32: call 0x785790
        R.push(0xffffffff); // 754e37: push -1
        R.push(0xb); // 754e39: push 0xb
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754e3b: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e3f: call 0x785790
        R.push(0xffffffff); // 754e44: push -1
        R.push(0xc); // 754e46: push 0xc
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754e48: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e4c: call 0x785790
        R.push(0xffffffff); // 754e51: push -1
        pc = 0x754e53; continue;
      case 0x754e53:
        R.push(0xd); // 754e53: push 0xd
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754e55: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e59: call 0x785790
        R.push(0x0); // 754e5e: push 0
        R.push((R.ebx >>> 0)); // 754e60: push ebx
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 754e61: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 754e66: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754e69: test eax, eax
        if (R.zf) { pc = 0x754e71; continue; } // 754e6b: je 0x754e71
        pc = 0x754e6d; continue;
      case 0x754e6d:
        R.push(0x1); // 754e6d: push 1
        pc = 0x754e73; continue; // 754e6f: jmp 0x754e73
      case 0x754e71:
        R.push(0x0); // 754e71: push 0
        pc = 0x754e73; continue;
      case 0x754e73:
        R.push(0xe); // 754e73: push 0xe
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754e75: lea ecx, [esp + 0x7c]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e79: call 0x785790
        R.edi = (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) << 24 >> 24)) | 0; // 754e7e: movsx edi, byte ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((0x10) & 0xff) << 0)) | 0; // 754e83: mov bl, 0x10
        R.push((R.edi >>> 0)); // 754e85: push edi
        R.push(0xf); // 754e86: push 0xf
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754e88: lea ecx, [esp + 0x7c]
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 754e8c: mov byte ptr [esp + 0x1b], bl
        R.m.w32(((R.esp + 0x60) | 0) >>> 0, (R.edi >>> 0)); // 754e90: mov dword ptr [esp + 0x60], edi
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754e94: call 0x785790
        R.eax = (((R.edi + -0x1) | 0)) | 0; // 754e99: lea eax, [edi - 1]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 754e9c: test eax, eax
        if (R.cLE) { pc = 0x754f37; continue; } // 754e9e: jle 0x754f37
        pc = 0x754ea4; continue;
      case 0x754ea4:
        R.eax = (0x1) | 0; // 754ea4: mov eax, 1
        R.esi = (((R.esp + 0x44) | 0)) | 0; // 754ea9: lea esi, [esp + 0x44]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 754ead: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 754eb1: mov dword ptr [esp + 0x14], esi
        pc = 0x754eb5; continue;
      case 0x754eb5:
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 754eb5: cmp eax, edi
        if (!R.cL) { pc = 0x754f1d; continue; } // 754eb7: jge 0x754f1d
        pc = 0x754eb9; continue;
      case 0x754eb9:
        R.ecx = ((R.edi >>> 0)) | 0; // 754eb9: mov ecx, edi
        R.edx = (((R.esi + 0x4) | 0)) | 0; // 754ebb: lea edx, [esi + 4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 754ebe: sub ecx, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 754ec0: mov dword ptr [esp + 0x1c], ecx
        pc = 0x754ec4; continue;
      case 0x754ec4:
        R.eax = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 754ec4: mov eax, dword ptr [edx]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 754ec6: mov ecx, dword ptr [esi]
        R.edi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 754ec8: mov edi, dword ptr [0xae23b4]
        R.ebp = (((R.eax + R.eax * 8) | 0)) | 0; // 754ece: lea ebp, [eax + eax*8]
        R.esi = (((R.ecx + R.ecx * 8) | 0)) | 0; // 754ed1: lea esi, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 754ed4: shl ebp, 4
        R.ebx = (((R.edi + R.ecx) | 0)) | 0; // 754ed7: lea ebx, [edi + ecx]
        R.ebp = (R.add((R.ebp >>> 0), (R.eax >>> 0), 32)) | 0; // 754eda: add ebp, eax
        R.esi = (R.shl((R.esi >>> 0), 0x4, 32)) | 0; // 754edc: shl esi, 4
        R.edi = (R.add((R.edi >>> 0), (R.eax >>> 0), 32)) | 0; // 754edf: add edi, eax
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 754ee1: add esi, ecx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.edi + R.ebp * 4 + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 754ee3: mov di, word ptr [edi + ebp*4 + 0x80]
        R.sub(((R.edi >>> 0) & 0xffff), R.m.u16(((R.ebx + R.esi * 4 + 0x80) | 0) >>> 0), 16); // 754eeb: cmp di, word ptr [ebx + esi*4 + 0x80]
        if (R.cLE) { pc = 0x754eff; continue; } // 754ef3: jle 0x754eff
        pc = 0x754ef5; continue;
      case 0x754ef5:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 754ef5: mov esi, dword ptr [esp + 0x14]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 754ef9: mov dword ptr [edx], ecx
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 754efb: mov dword ptr [esi], eax
        pc = 0x754f03; continue; // 754efd: jmp 0x754f03
      case 0x754eff:
        R.esi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 754eff: mov esi, dword ptr [esp + 0x14]
        pc = 0x754f03; continue;
      case 0x754f03:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 754f03: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 754f07: add edx, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 754f0a: dec eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 754f0b: mov dword ptr [esp + 0x1c], eax
        if (!R.zf) { pc = 0x754ec4; continue; } // 754f0f: jne 0x754ec4
        pc = 0x754f11; continue;
      case 0x754f11:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 754f11: mov bl, byte ptr [esp + 0x13]
        R.edi = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 754f15: mov edi, dword ptr [esp + 0x58]
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 754f19: mov eax, dword ptr [esp + 0x18]
        pc = 0x754f1d; continue;
      case 0x754f1d:
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 754f1d: inc eax
        R.ecx = (((R.edi + -0x1) | 0)) | 0; // 754f1e: lea ecx, [edi - 1]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 754f21: add esi, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 754f24: mov dword ptr [esp + 0x18], eax
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 754f28: lea edx, [eax - 1]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 754f2b: mov dword ptr [esp + 0x14], esi
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 754f2f: cmp edx, ecx
        if (R.cL) { pc = 0x754eb5; continue; } // 754f31: jl 0x754eb5
        pc = 0x754f33; continue;
      case 0x754f33:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 754f33: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x754f37; continue;
      case 0x754f37:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 754f37: test edi, edi
        if (R.cLE) { pc = 0x754f62; continue; } // 754f39: jle 0x754f62
        pc = 0x754f3b; continue;
      case 0x754f3b:
        R.esi = (((R.esp + 0x44) | 0)) | 0; // 754f3b: lea esi, [esp + 0x44]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 754f3f: mov dword ptr [esp + 0x18], edi
        pc = 0x754f43; continue;
      case 0x754f43:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 754f43: mov ecx, dword ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 754f45: mov al, bl
        R.push((R.ecx >>> 0)); // 754f47: push ecx
        R.push((R.eax >>> 0)); // 754f48: push eax
        R.ecx = (((R.esp + 0x7c) | 0)) | 0; // 754f49: lea ecx, [esp + 0x7c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 754f4d: inc bl
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 754f4f: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 754f54: mov eax, dword ptr [esp + 0x18]
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 754f58: add esi, 4
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 754f5b: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 754f5c: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x754f43; continue; } // 754f60: jne 0x754f43
        pc = 0x754f62; continue;
      case 0x754f62:
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 754f62: mov ecx, dword ptr [0xde1f54]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 754f68: test ecx, ecx
        if (R.zf) { pc = 0x754f8b; continue; } // 754f6a: je 0x754f8b
        pc = 0x754f6c; continue;
      case 0x754f6c:
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 754f6c: mov eax, dword ptr [esp + 0x34]
        R.edx = (((R.esp + 0x154) | 0)) | 0; // 754f70: lea edx, [esp + 0x154]
        R.push(0x1e); // 754f77: push 0x1e
        R.push((R.edx >>> 0)); // 754f79: push edx
        R.push(0xda); // 754f7a: push 0xda
        R.push((R.eax >>> 0)); // 754f7f: push eax
        R.call(0x8d1da0, { n: 4, thisEcx: true, calleeClean: true }); // 754f80: call 0x8d1da0
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 754f85: mov byte ptr [esp + 0x13], al
        pc = 0x754f90; continue; // 754f89: jmp 0x754f90
      case 0x754f8b:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 754f8b: mov byte ptr [esp + 0x13], 0
        pc = 0x754f90; continue;
      case 0x754f90:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 754f90: test edi, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x0); // 754f92: mov dword ptr [esp + 0x1c], 0
        if (R.cLE) { pc = 0x75504d; continue; } // 754f9a: jle 0x75504d
        pc = 0x754fa0; continue;
      case 0x754fa0:
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 754fa0: lea ecx, [esp + 0x44]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 754fa4: mov dword ptr [esp + 0x14], ecx
        pc = 0x754fa8; continue;
      case 0x754fa8:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 754fa8: mov al, byte ptr [esp + 0x13]
        R.sub(((R.eax >>> 0) & 0xff), 0x1e, 8); // 754fac: cmp al, 0x1e
        if (!R.cL) { pc = 0x75504d; continue; } // 754fae: jge 0x75504d
        pc = 0x754fb4; continue;
      case 0x754fb4:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 754fb4: xor esi, esi
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 754fb6: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 754fb8: test al, al
        if (R.cLE) { pc = 0x755004; continue; } // 754fba: jle 0x755004
        pc = 0x754fbc; continue;
      case 0x754fbc:
        R.ebx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 754fbc: mov ebx, dword ptr [0xae23b4]
        pc = 0x754fc8; continue; // 754fc2: jmp 0x754fc8
      case 0x754fc4:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 754fc4: mov ebp, dword ptr [esp + 0x2c]
        pc = 0x754fc8; continue;
      case 0x754fc8:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 754fc8: test esi, esi
        if (!R.zf) { pc = 0x755031; continue; } // 754fca: jne 0x755031
        pc = 0x754fcc; continue;
      case 0x754fcc:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 754fcc: mov ecx, dword ptr [esp + 0x14]
        R.eax = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 754fd0: movsx eax, dl
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 754fd3: mov ecx, dword ptr [ecx]
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 754fd5: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 754fd8: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 754fdb: add ebp, ecx
        R.ecx = (R.add((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 754fdd: add ecx, ebx
        R.ecx = (((R.ecx + R.ebp * 4) | 0)) | 0; // 754fdf: lea ecx, [ecx + ebp*4]
        R.ebp = (R.m.u32(((R.esp + R.eax * 4 + 0x154) | 0) >>> 0)) | 0; // 754fe2: mov ebp, dword ptr [esp + eax*4 + 0x154]
        R.sub((R.ebp >>> 0), (R.ecx >>> 0), 32); // 754fe9: cmp ebp, ecx
        if (!R.zf) { pc = 0x754ff2; continue; } // 754feb: jne 0x754ff2
        pc = 0x754fed; continue;
      case 0x754fed:
        R.esi = (0x1) | 0; // 754fed: mov esi, 1
        pc = 0x754ff2; continue;
      case 0x754ff2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 754ff2: mov al, byte ptr [esp + 0x13]
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 754ff6: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 754ff8: cmp dl, al
        if (R.cL) { pc = 0x754fc4; continue; } // 754ffa: jl 0x754fc4
        pc = 0x754ffc; continue;
      case 0x754ffc:
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 754ffc: mov ebp, dword ptr [esp + 0x2c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 755000: test esi, esi
        if (!R.zf) { pc = 0x755031; continue; } // 755002: jne 0x755031
        pc = 0x755004; continue;
      case 0x755004:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 755004: mov edx, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 755008: mov ecx, dword ptr [edx]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 75500a: mov edx, dword ptr [0xae23b4]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 755010: add edx, ecx
        R.eax = (((R.ecx + R.ecx * 8) | 0)) | 0; // 755012: lea eax, [ecx + ecx*8]
        R.eax = (R.shl((R.eax >>> 0), 0x4, 32)) | 0; // 755015: shl eax, 4
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 755018: add eax, ecx
        R.ecx = (((R.edx + R.eax * 4) | 0)) | 0; // 75501a: lea ecx, [edx + eax*4]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75501d: mov al, byte ptr [esp + 0x13]
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 755021: movsx edx, al
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 755024: inc al
        R.m.w32(((R.esp + R.edx * 4 + 0x154) | 0) >>> 0, (R.ecx >>> 0)); // 755026: mov dword ptr [esp + edx*4 + 0x154], ecx
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 75502d: mov byte ptr [esp + 0x13], al
        pc = 0x755031; continue;
      case 0x755031:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 755031: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 755035: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 755039: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 75503a: add edx, 4
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 75503d: cmp eax, edi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 75503f: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 755043: mov dword ptr [esp + 0x14], edx
        if (R.cL) { pc = 0x754fa8; continue; } // 755047: jl 0x754fa8
        pc = 0x75504d; continue;
      case 0x75504d:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 75504d: mov ecx, dword ptr [0xae2364]
        R.edx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 755053: mov edx, dword ptr [0xae23bc]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x10); // 755059: mov dword ptr [esp + 0x18], 0x10
        R.eax = (((R.ecx + R.ecx * 4) | 0)) | 0; // 755061: lea eax, [ecx + ecx*4]
        R.ecx = (((R.ecx + R.eax * 2) | 0)) | 0; // 755064: lea ecx, [ecx + eax*2]
        R.ecx = (((R.ecx + R.ecx * 4) | 0)) | 0; // 755067: lea ecx, [ecx + ecx*4]
        R.ecx = (((R.edx + R.ecx * 2 + -0x6e) | 0)) | 0; // 75506a: lea ecx, [edx + ecx*2 - 0x6e]
        R.eax = (((R.ecx + 0x39) | 0)) | 0; // 75506e: lea eax, [ecx + 0x39]
        pc = 0x755071; continue;
      case 0x755071:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x26) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755071: mov cl, byte ptr [eax + 0x26]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 755074: test cl, cl
        if (R.zf) { pc = 0x755136; continue; } // 755076: je 0x755136
        pc = 0x75507c; continue;
      case 0x75507c:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), 0x0, 32); // 75507c: cmp dword ptr [eax], 0
        if (R.zf) { pc = 0x755136; continue; } // 75507f: je 0x755136
        pc = 0x755085; continue;
      case 0x755085:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755085: mov cl, byte ptr [esp + 0x24]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 755089: xor bl, bl
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 75508b: test cl, cl
        if (R.cLE) { pc = 0x755136; continue; } // 75508d: jle 0x755136
        pc = 0x755093; continue;
      case 0x755093:
        R.sub(R.m.u8(((R.esp + 0x13) | 0) >>> 0), 0x1e, 8); // 755093: cmp byte ptr [esp + 0x13], 0x1e
        if (!R.cL) { pc = 0x755136; continue; } // 755098: jge 0x755136
        pc = 0x75509e; continue;
      case 0x75509e:
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 75509e: movsx ecx, bl
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7550a1: mov esi, dword ptr [0xae23b4]
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0x44) | 0) >>> 0)) | 0; // 7550a7: mov ecx, dword ptr [esp + ecx*4 + 0x44]
        R.esi = (R.add((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7550ab: add esi, ecx
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 7550ad: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 7550b0: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 7550b3: add edx, ecx
        R.ecx = (((R.esi + R.edx * 4) | 0)) | 0; // 7550b5: lea ecx, [esi + edx*4]
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7550b8: mov esi, dword ptr [eax]
        R.edx = (R.m.u32(((R.ecx + 0x57) | 0) >>> 0)) | 0; // 7550ba: mov edx, dword ptr [ecx + 0x57]
        R.edi = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 7550bd: mov edi, dword ptr [esi + 0x57]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 7550c0: cmp edx, edi
        if (R.zf) { pc = 0x7550e6; continue; } // 7550c2: je 0x7550e6
        pc = 0x7550c4; continue;
      case 0x7550c4:
        R.edx = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 7550c4: mov edx, dword ptr [ecx + 0x53]
        R.edi = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 7550c7: mov edi, dword ptr [esi + 0x53]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 7550ca: cmp edx, edi
        if (!R.zf) { pc = 0x755124; continue; } // 7550cc: jne 0x755124
        pc = 0x7550ce; continue;
      case 0x7550ce:
        R.ecx = (((R.m.u16(((R.ecx + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7550ce: movsx ecx, word ptr [ecx + 0x80]
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 7550d5: movsx edx, word ptr [esi + 0x80]
        R.ecx = (R.sub((R.ecx >>> 0), 0xbb8, 32)) | 0; // 7550dc: sub ecx, 0xbb8
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 7550e2: cmp ecx, edx
        if (R.cLE) { pc = 0x755124; continue; } // 7550e4: jle 0x755124
        pc = 0x7550e6; continue;
      case 0x7550e6:
        R.edx = (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) << 24 >> 24)) | 0; // 7550e6: movsx edx, byte ptr [esp + 0x13]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7550eb: xor ebp, ebp
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7550ed: xor ecx, ecx
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7550ef: test edx, edx
        if (R.cLE) { pc = 0x755113; continue; } // 7550f1: jle 0x755113
        pc = 0x7550f3; continue;
      case 0x7550f3:
        R.edi = (((R.esp + 0x154) | 0)) | 0; // 7550f3: lea edi, [esp + 0x154]
        pc = 0x7550fa; continue;
      case 0x7550fa:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 7550fa: test ebp, ebp
        if (!R.zf) { pc = 0x755124; continue; } // 7550fc: jne 0x755124
        pc = 0x7550fe; continue;
      case 0x7550fe:
        R.sub(R.m.u32(((R.edi) | 0) >>> 0), (R.esi >>> 0), 32); // 7550fe: cmp dword ptr [edi], esi
        if (!R.zf) { pc = 0x755107; continue; } // 755100: jne 0x755107
        pc = 0x755102; continue;
      case 0x755102:
        R.ebp = (0x1) | 0; // 755102: mov ebp, 1
        pc = 0x755107; continue;
      case 0x755107:
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 755107: inc ecx
        R.edi = (R.add((R.edi >>> 0), 0x4, 32)) | 0; // 755108: add edi, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 75510b: cmp ecx, edx
        if (R.cL) { pc = 0x7550fa; continue; } // 75510d: jl 0x7550fa
        pc = 0x75510f; continue;
      case 0x75510f:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 75510f: test ebp, ebp
        if (!R.zf) { pc = 0x755124; continue; } // 755111: jne 0x755124
        pc = 0x755113; continue;
      case 0x755113:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755113: mov cl, byte ptr [esp + 0x13]
        R.m.w32(((R.esp + R.edx * 4 + 0x154) | 0) >>> 0, (R.esi >>> 0)); // 755117: mov dword ptr [esp + edx*4 + 0x154], esi
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75511e: inc cl
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 755120: mov byte ptr [esp + 0x13], cl
        pc = 0x755124; continue;
      case 0x755124:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755124: mov cl, byte ptr [esp + 0x24]
        R.ebp = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 755128: mov ebp, dword ptr [esp + 0x2c]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 75512c: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 75512e: cmp bl, cl
        if (R.cL) { pc = 0x755093; continue; } // 755130: jl 0x755093
        pc = 0x755136; continue;
      case 0x755136:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 755136: mov ecx, dword ptr [esp + 0x18]
        R.eax = (R.sub((R.eax >>> 0), 0x6e, 32)) | 0; // 75513a: sub eax, 0x6e
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 75513d: dec ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ecx >>> 0)); // 75513e: mov dword ptr [esp + 0x18], ecx
        if (!R.zf) { pc = 0x755071; continue; } // 755142: jne 0x755071
        pc = 0x755148; continue;
      case 0x755148:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755148: mov al, byte ptr [esp + 0x13]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 75514c: test al, al
        if (R.cLE) { pc = 0x755173; continue; } // 75514e: jle 0x755173
        pc = 0x755150; continue;
      case 0x755150:
        R.esi = (((R.esp + 0x154) | 0)) | 0; // 755150: lea esi, [esp + 0x154]
        R.edi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 755157: movsx edi, al
        pc = 0x75515a; continue;
      case 0x75515a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 75515a: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x74) | 0)) | 0; // 75515c: lea ecx, [esp + 0x74]
        R.push((R.eax >>> 0)); // 755160: push eax
        R.push((R.ecx >>> 0)); // 755161: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 755162: mov ecx, dword ptr [0xb7431c]
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 755168: call 0x7861e0
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 75516d: add esi, 4
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 755170: dec edi
        if (!R.zf) { pc = 0x75515a; continue; } // 755171: jne 0x75515a
        pc = 0x755173; continue;
      case 0x755173:
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 755173: mov eax, dword ptr [esp + 0x40]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755177: test eax, eax
        if (R.zf) { pc = 0x75519a; continue; } // 755179: je 0x75519a
        pc = 0x75517b; continue;
      case 0x75517b:
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 75517b: mov edx, dword ptr [esp + 0x24]
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75517f: mov esi, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 755183: mov ebx, dword ptr [esp + 0x34]
        R.eax = (((R.esp + 0x44) | 0)) | 0; // 755187: lea eax, [esp + 0x44]
        R.push((R.edx >>> 0)); // 75518b: push edx
        R.push((R.eax >>> 0)); // 75518c: push eax
        R.push((R.esi >>> 0)); // 75518d: push esi
        R.push((R.ebx >>> 0)); // 75518e: push ebx
        R.push(0x1f); // 75518f: push 0x1f
        R.ecx = ((R.ebp >>> 0)) | 0; // 755191: mov ecx, ebp
        R.call(0x755340, { n: 5, thisEcx: false, calleeClean: true }); // 755193: call 0x755340
        pc = 0x7551a2; continue; // 755198: jmp 0x7551a2
      case 0x75519a:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 75519a: mov esi, dword ptr [esp + 0x20]
        R.ebx = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 75519e: mov ebx, dword ptr [esp + 0x34]
        pc = 0x7551a2; continue;
      case 0x7551a2:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7551a2: test esi, esi
        if (R.zf) { pc = 0x7551e2; continue; } // 7551a4: je 0x7551e2
        pc = 0x7551a6; continue;
      case 0x7551a6:
        R.push(0x0); // 7551a6: push 0
        R.push(0x0); // 7551a8: push 0
        R.push(0x1); // 7551aa: push 1
        R.push(0x0); // 7551ac: push 0
        R.push((R.esi >>> 0)); // 7551ae: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 7551af: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7551b4: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7551b7: test eax, eax
        if (!R.zf) { pc = 0x7551e2; continue; } // 7551b9: jne 0x7551e2
        pc = 0x7551bb; continue;
      case 0x7551bb:
        R.edi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 7551bb: mov edi, dword ptr [esp + 0x30]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7551bf: test edi, edi
        if (R.zf) { pc = 0x7551e2; continue; } // 7551c1: je 0x7551e2
        pc = 0x7551c3; continue;
      case 0x7551c3:
        R.eax = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 7551c3: mov eax, dword ptr [esp + 0x3c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7551c7: test eax, eax
        if (R.zf) { pc = 0x7551d6; continue; } // 7551c9: je 0x7551d6
        pc = 0x7551cb; continue;
      case 0x7551cb:
        R.push((R.edi >>> 0)); // 7551cb: push edi
        R.push((R.esi >>> 0)); // 7551cc: push esi
        R.push((R.eax >>> 0)); // 7551cd: push eax
        R.push((R.ebx >>> 0)); // 7551ce: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7551cf: mov ecx, ebp
        R.call(0x758010, { n: 4, thisEcx: false, calleeClean: true }); // 7551d1: call 0x758010
        pc = 0x7551d6; continue;
      case 0x7551d6:
        R.push((R.edi >>> 0)); // 7551d6: push edi
        R.push(0x1f); // 7551d7: push 0x1f
        R.push((R.esi >>> 0)); // 7551d9: push esi
        R.push((R.ebx >>> 0)); // 7551da: push ebx
        R.ecx = ((R.ebp >>> 0)) | 0; // 7551db: mov ecx, ebp
        R.call(0x741020, { n: 4, thisEcx: true, calleeClean: true }); // 7551dd: call 0x741020
        pc = 0x7551e2; continue;
      case 0x7551e2:
        R.m.w32(((R.esp + 0x1d4) | 0) >>> 0, 0xffffffff); // 7551e2: mov dword ptr [esp + 0x1d4], 0xffffffff
        pc = 0x7552ee; continue; // 7551ed: jmp 0x7552ee
      case 0x7551f2:
        R.ecx = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7551f2: mov ecx, dword ptr [ebp + 0xc]
        R.sub(R.m.u8(((R.edi + R.ecx + 0x10) | 0) >>> 0), 0x1, 8); // 7551f5: cmp byte ptr [edi + ecx + 0x10], 1
        if (!R.zf) { pc = 0x7552ee; continue; } // 7551fa: jne 0x7552ee
        pc = 0x755200; continue;
      case 0x755200:
        R.eax = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 755200: mov eax, dword ptr [esp + 0x20]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755204: test eax, eax
        if (R.zf) { pc = 0x7552ee; continue; } // 755206: je 0x7552ee
        pc = 0x75520c; continue;
      case 0x75520c:
        R.push(0x0); // 75520c: push 0
        R.push(0x0); // 75520e: push 0
        R.push(0x1); // 755210: push 1
        R.edx = ((R.eax >>> 0)) | 0; // 755212: mov edx, eax
        R.push(0x1); // 755214: push 1
        R.push((R.edx >>> 0)); // 755216: push edx
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 755217: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 75521c: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75521f: test eax, eax
        if (!R.zf) { pc = 0x7552ee; continue; } // 755221: jne 0x7552ee
        pc = 0x755227; continue;
      case 0x755227:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 755227: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.m.u32(((R.edi + R.eax + 0x8) | 0) >>> 0)) | 0; // 75522a: mov ecx, dword ptr [edi + eax + 8]
        R.m.w32(((R.esp + 0x64) | 0) >>> 0, (R.ecx >>> 0)); // 75522e: mov dword ptr [esp + 0x64], ecx
        R.edx = (R.m.u32(((R.edi + R.eax + 0xc) | 0) >>> 0)) | 0; // 755232: mov edx, dword ptr [edi + eax + 0xc]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 755236: mov ax, word ptr [ebx + 0x40]
        R.m.w32(((R.esp + 0x68) | 0) >>> 0, (R.edx >>> 0)); // 75523a: mov dword ptr [esp + 0x68], edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x66) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 75523e: mov dx, word ptr [esp + 0x66]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 755243: cmp dx, ax
        if (!R.cBE) { pc = 0x75525f; continue; } // 755246: ja 0x75525f
        pc = 0x755248; continue;
      case 0x755248:
        if (R.cf) { pc = 0x7552ee; continue; } // 755248: jb 0x7552ee
        pc = 0x75524e; continue;
      case 0x75524e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 75524e: xor eax, eax
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.ebx + 0x3e) | 0) >>> 0), 16); // 755250: cmp cx, word ptr [ebx + 0x3e]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 755254: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755257: test eax, eax
        if (R.zf) { pc = 0x7552ee; continue; } // 755259: je 0x7552ee
        pc = 0x75525f; continue;
      case 0x75525f:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 75525f: mov eax, dword ptr [esp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755263: test eax, eax
        if (R.zf) { pc = 0x7552ee; continue; } // 755265: je 0x7552ee
        pc = 0x75526b; continue;
      case 0x75526b:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x49) | 0) >>> 0)) & 0xff) << 0)) | 0; // 75526b: mov cl, byte ptr [eax + 0x49]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 75526e: test cl, cl
        if (!R.zf) { pc = 0x7552ee; continue; } // 755270: jne 0x7552ee
        pc = 0x755272; continue;
      case 0x755272:
        R.push(0x0); // 755272: push 0
        R.push((R.ebx >>> 0)); // 755274: push ebx
        R.call(0x544520, { n: 2, thisEcx: false, calleeClean: false }); // 755275: call 0x544520
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 75527a: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 75527d: test eax, eax
        if (!R.zf) { pc = 0x7552ee; continue; } // 75527f: jne 0x7552ee
        pc = 0x755281; continue;
      case 0x755281:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 755281: mov ecx, dword ptr [esp + 0x14]
        R.push(0x32); // 755285: push 0x32
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 755287: mov dl, byte ptr [ecx + 0x3d]
        R.m.w8(((R.esp + 0x17) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 75528a: mov byte ptr [esp + 0x17], dl
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 75528e: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esp + 0x17) | 0) >>> 0)) << 24 >> 24)) | 0; // 755293: movsx ecx, byte ptr [esp + 0x17]
        R.eax = (R.add((R.eax >>> 0), 0x28, 32)) | 0; // 755298: add eax, 0x28
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 75529b: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 75529e: cmp ecx, eax
        if (R.cLE) { pc = 0x7552ee; continue; } // 7552a0: jle 0x7552ee
        pc = 0x7552a2; continue;
      case 0x7552a2:
        R.push(0x1e); // 7552a2: push 0x1e
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 7552a4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7552a9: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7552ac: test eax, eax
        if (!R.zf) { pc = 0x7552ee; continue; } // 7552ae: jne 0x7552ee
        pc = 0x7552b0; continue;
      case 0x7552b0:
        R.push((R.eax >>> 0)); // 7552b0: push eax
        R.eax = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 7552b1: mov eax, dword ptr [esp + 0x24]
        R.edx = (R.m.u32(((R.eax + 0xbf) | 0) >>> 0)) | 0; // 7552b5: mov edx, dword ptr [eax + 0xbf]
        R.push((R.edx >>> 0)); // 7552bb: push edx
        R.push((R.eax >>> 0)); // 7552bc: push eax
        R.push((R.ebx >>> 0)); // 7552bd: push ebx
        R.call(0x587600, { n: 4, thisEcx: false, calleeClean: false }); // 7552be: call 0x587600
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7552c3: mov eax, dword ptr [ebp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 7552c6: add esp, 0x10
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 7552c9: xor edx, edx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7552cb: test eax, eax
        if (R.cLE) { pc = 0x7552ee; continue; } // 7552cd: jle 0x7552ee
        pc = 0x7552cf; continue;
      case 0x7552cf:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 7552cf: xor ecx, ecx
        pc = 0x7552d1; continue;
      case 0x7552d1:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 7552d1: mov eax, dword ptr [ebp + 0xc]
        R.esi = (R.m.u32(((R.eax + R.ecx) | 0) >>> 0)) | 0; // 7552d4: mov esi, dword ptr [eax + ecx]
        R.ebx = (R.m.u32(((R.eax + R.edi) | 0) >>> 0)) | 0; // 7552d7: mov ebx, dword ptr [eax + edi]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 7552da: cmp esi, ebx
        if (!R.zf) { pc = 0x7552e3; continue; } // 7552dc: jne 0x7552e3
        pc = 0x7552de; continue;
      case 0x7552de:
        R.m.w8(((R.eax + R.ecx + 0x10) | 0) >>> 0, 0x2); // 7552de: mov byte ptr [eax + ecx + 0x10], 2
        pc = 0x7552e3; continue;
      case 0x7552e3:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7552e3: mov eax, dword ptr [ebp + 0x14]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 7552e6: inc edx
        R.ecx = (R.add((R.ecx >>> 0), 0x19, 32)) | 0; // 7552e7: add ecx, 0x19
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 7552ea: cmp edx, eax
        if (R.cL) { pc = 0x7552d1; continue; } // 7552ec: jl 0x7552d1
        pc = 0x7552ee; continue;
      case 0x7552ee:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7552ee: mov eax, dword ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 7552f2: mov ecx, dword ptr [ebp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7552f5: inc eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7552f6: cmp eax, ecx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 7552f8: mov dword ptr [esp + 0x28], eax
        if (R.cL) { pc = 0x754a70; continue; } // 7552fc: jl 0x754a70
        pc = 0x755302; continue;
      case 0x755302:
        R.edi = (R.pop()) | 0; // 755302: pop edi
        R.esi = (R.pop()) | 0; // 755303: pop esi
        R.ebx = (R.pop()) | 0; // 755304: pop ebx
        pc = 0x755305; continue;
      case 0x755305:
        R.eax = (R.m.u32(((R.ebp + 0x14) | 0) >>> 0)) | 0; // 755305: mov eax, dword ptr [ebp + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 755308: test eax, eax
        if (R.zf) { pc = 0x755320; continue; } // 75530a: je 0x755320
        pc = 0x75530c; continue;
      case 0x75530c:
        R.push(0x757ea0); // 75530c: push 0x757ea0
        R.push(0x19); // 755311: push 0x19
        R.push((R.eax >>> 0)); // 755313: push eax
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 755314: mov eax, dword ptr [ebp + 0xc]
        R.push((R.eax >>> 0)); // 755317: push eax
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 755318: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 75531d: add esp, 0x10
        pc = 0x755320; continue;
      case 0x755320:
        R.ecx = (R.m.u32(((R.esp + 0x1c0) | 0) >>> 0)) | 0; // 755320: mov ecx, dword ptr [esp + 0x1c0]
        R.ebp = (R.pop()) | 0; // 755327: pop ebp
        /* fs */ // 755328: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x1c8, 32)) | 0; // 75532f: add esp, 0x1c8
        return R.ret(0); // 755335: ret 
      default: throw new Error(`f_754a30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
