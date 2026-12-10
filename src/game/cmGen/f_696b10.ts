// 0x696b10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4d0c60=5c, 4d1600=6tc, 53c590=3, 544410=2, 5986b0=0t, 598800=5tc, 5a0590=1tc, 600a50=5, 62ece0=1tc, 62ed70=1tc, 7a7ed0=2tc, 945e40=4c, 945e80=4c, 945ff0=0f, 9469fa=2, 946ebb=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_696b10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x696b10;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x696b10:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 696b10: sub esp, 0x14
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x24) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696b13: mov al, byte ptr [esp + 0x24]
        R.push((R.ebx >>> 0)); // 696b17: push ebx
        R.push((R.ebp >>> 0)); // 696b18: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 696b19: mov ebp, dword ptr [esp + 0x20]
        R.push((R.esi >>> 0)); // 696b1d: push esi
        R.esi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 696b1e: mov esi, dword ptr [esp + 0x28]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 696b22: xor ebx, ebx
        R.push((R.edi >>> 0)); // 696b24: push edi
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696b25: test al, al
        R.edi = ((R.ecx >>> 0)) | 0; // 696b27: mov edi, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 696b29: mov dword ptr [esp + 0x1c], ebx
        if (R.zf) { pc = 0x696d59; continue; } // 696b2d: je 0x696d59
        pc = 0x696b33; continue;
      case 0x696b33:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 696b33: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 696b39: push ebp
        R.call(0x62ed70, { n: 1, thisEcx: true, calleeClean: true }); // 696b3a: call 0x62ed70
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 696b3f: cmp eax, ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 696b41: mov dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 0x696d59; continue; } // 696b45: je 0x696d59
        pc = 0x696b4b; continue;
      case 0x696b4b:
        R.sub(R.m.u16(((R.eax + 0x28) | 0) >>> 0), 0x14, 16); // 696b4b: cmp word ptr [eax + 0x28], 0x14
        if (R.cLE) { pc = 0x696d59; continue; } // 696b50: jle 0x696d59
        pc = 0x696b56; continue;
      case 0x696b56:
        R.eax = (((R.esi + 0x1cf) | 0)) | 0; // 696b56: lea eax, [esi + 0x1cf]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 696b5c: mov dword ptr [esp + 0x18], ebx
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 696b60: mov dword ptr [esp + 0x2c], eax
        pc = 0x696b64; continue;
      case 0x696b64:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 696b64: mov ecx, dword ptr [esp + 0x2c]
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 696b68: mov ebx, dword ptr [ecx]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 696b6a: test ebx, ebx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 696b6c: mov dword ptr [esp + 0x10], ebx
        if (R.zf) { pc = 0x696d21; continue; } // 696b70: je 0x696d21
        pc = 0x696b76; continue;
      case 0x696b76:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 696b76: mov eax, dword ptr [ebx + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696b79: test eax, eax
        if (R.zf) { pc = 0x696d21; continue; } // 696b7b: je 0x696d21
        pc = 0x696b81; continue;
      case 0x696b81:
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 696b81: mov edx, dword ptr [ebp]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 696b84: mov eax, dword ptr [ebx]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 696b86: inc edx
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 696b87: inc eax
        { const p = BigInt((((R.eax >>> 0)) | 0)) * BigInt((((R.edx >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.edx = (Number(BigInt.asIntN(32, p))) | 0; } // 696b88: imul edx, eax
        R.push((R.edx >>> 0)); // 696b8b: push edx
        R.call(0x9469fa, { n: 1, thisEcx: false, calleeClean: false }); // 696b8c: call 0x9469fa
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 696b91: mov ecx, dword ptr [0xb7434c]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 696b97: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0x1); // 696b9a: mov dword ptr [esp + 0x1c], 1
        R.push(0x1); // 696ba2: push 1
        R.push((R.ebp >>> 0)); // 696ba4: push ebp
        R.call(0x7a7ed0, { n: 2, thisEcx: true, calleeClean: true }); // 696ba5: call 0x7a7ed0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696baa: test eax, eax
        if (R.zf) { pc = 0x696be4; continue; } // 696bac: je 0x696be4
        pc = 0x696bae; continue;
      case 0x696bae:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 696bae: mov eax, dword ptr [ebx + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696bb1: mov cl, byte ptr [eax + 0x1e]
        R.push((R.ecx >>> 0)); // 696bb4: push ecx
        R.push((R.eax >>> 0)); // 696bb5: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 696bb6: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 696bbb: movsx edx, al
        R.push((R.edx >>> 0)); // 696bbe: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696bbf: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 696bc4: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696bc7: test eax, eax
        if (!R.zf) { pc = 0x696ddf; continue; } // 696bc9: jne 0x696ddf
        pc = 0x696bcf; continue;
      case 0x696bcf:
        R.ecx = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 696bcf: mov ecx, dword ptr [0xb7434c]
        R.push((R.eax >>> 0)); // 696bd5: push eax
        R.push((R.ebp >>> 0)); // 696bd6: push ebp
        R.call(0x7a7ed0, { n: 2, thisEcx: true, calleeClean: true }); // 696bd7: call 0x7a7ed0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696bdc: test eax, eax
        if (!R.zf) { pc = 0x696ddf; continue; } // 696bde: jne 0x696ddf
        pc = 0x696be4; continue;
      case 0x696be4:
        R.push(0xc8); // 696be4: push 0xc8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696be9: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 696bee: mov ecx, dword ptr [esp + 0x2c]
        R.eax = (R.add((R.eax >>> 0), 0x19, 32)) | 0; // 696bf2: add eax, 0x19
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 696bf5: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 696bf8: movsx edx, word ptr [ecx + 0x28]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 696bfc: cmp edx, eax
        if (R.cLE) { pc = 0x696c3f; continue; } // 696bfe: jle 0x696c3f
        pc = 0x696c00; continue;
      case 0x696c00:
        R.ebx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 696c00: mov ebx, dword ptr [ebx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696c03: mov al, byte ptr [ebx + 0x1e]
        R.push((R.eax >>> 0)); // 696c06: push eax
        R.push((R.ebx >>> 0)); // 696c07: push ebx
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 696c08: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 696c0d: movsx ecx, al
        R.eax = (0x29) | 0; // 696c10: mov eax, 0x29
        R.eax = (R.sub((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 696c15: sub eax, ecx
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 696c17: lea edx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 696c1a: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696c1b: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 696c20: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x34) | 0) >>> 0)) | 0; // 696c22: mov eax, dword ptr [esp + 0x34]
        R.ecx = (((R.m.u16(((R.eax + 0x28) | 0) >>> 0)) << 16 >> 16)) | 0; // 696c26: movsx ecx, word ptr [eax + 0x28]
        R.push((R.ecx >>> 0)); // 696c2a: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696c2b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 696c30: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 696c33: cmp ebx, eax
        if (R.cL) { pc = 0x696ddf; continue; } // 696c35: jl 0x696ddf
        pc = 0x696c3b; continue;
      case 0x696c3b:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 696c3b: mov ebx, dword ptr [esp + 0x10]
        pc = 0x696c3f; continue;
      case 0x696c3f:
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 696c3f: mov ecx, dword ptr [0xb63d28]
        R.push((R.ebp >>> 0)); // 696c45: push ebp
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 696c46: call 0x62ece0
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696c4b: test al, al
        if (R.zf) { pc = 0x696c91; continue; } // 696c4d: je 0x696c91
        pc = 0x696c4f; continue;
      case 0x696c4f:
        R.ebx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 696c4f: mov ebx, dword ptr [ebx + 0x69]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696c52: mov dl, byte ptr [ebx + 0x1e]
        R.push((R.edx >>> 0)); // 696c55: push edx
        R.push((R.ebx >>> 0)); // 696c56: push ebx
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 696c57: call 0x544410
        R.ecx = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 696c5c: mov ecx, dword ptr [0xb63d28]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696c62: add esp, 8
        R.ebx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 696c65: movsx ebx, al
        R.push((R.ebp >>> 0)); // 696c68: push ebp
        R.call(0x62ece0, { n: 1, thisEcx: true, calleeClean: true }); // 696c69: call 0x62ece0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 696c6e: movsx eax, al
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 696c71: add ebx, eax
        R.push((R.ebx >>> 0)); // 696c73: push ebx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696c74: call 0x90cfc0
        R.push(0xa); // 696c79: push 0xa
        R.ebx = ((R.eax >>> 0)) | 0; // 696c7b: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696c7d: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696c82: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 696c85: cmp ebx, eax
        if (!R.cLE) { pc = 0x696ddf; continue; } // 696c87: jg 0x696ddf
        pc = 0x696c8d; continue;
      case 0x696c8d:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 696c8d: mov ebx, dword ptr [esp + 0x10]
        pc = 0x696c91; continue;
      case 0x696c91:
        R.eax = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 696c91: mov eax, dword ptr [ebx + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696c94: mov cl, byte ptr [eax + 0x1e]
        R.push((R.ecx >>> 0)); // 696c97: push ecx
        R.push((R.eax >>> 0)); // 696c98: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 696c99: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 696c9e: movsx edx, al
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edx >>> 0)); // 696ca1: mov dword ptr [esp + 0x18], edx
        R.fpush(R.m.s32(((R.esp + 0x18) | 0) >>> 0)); // 696ca5: fild dword ptr [esp + 0x18]
        R.m.wf64(((R.esp + 0x18) | 0) >>> 0, R.st[0]); // 696ca9: fst qword ptr [esp + 0x18]
        R.fpush(3.0); // 696cad: fld qword ptr [0x968930]
        R.call(0x945ff0, { n: 0, thisEcx: false, calleeClean: false, float: true }); // 696cb3: call 0x945ff0
        R.st[0] = R.st[0] + 100.0; // 696cb8: fadd qword ptr [0x9688a8]
        R.ftol(); // 696cbe: call 0x945640
        R.push((R.eax >>> 0)); // 696cc3: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696cc4: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 696cc9: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696ccc: test eax, eax
        if (R.zf) { pc = 0x696ddf; continue; } // 696cce: je 0x696ddf
        pc = 0x696cd4; continue;
      case 0x696cd4:
        R.ebx = (R.m.u32(((R.ebx + 0x69) | 0) >>> 0)) | 0; // 696cd4: mov ebx, dword ptr [ebx + 0x69]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebx + 0x1e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696cd7: mov al, byte ptr [ebx + 0x1e]
        R.push((R.eax >>> 0)); // 696cda: push eax
        R.push((R.ebx >>> 0)); // 696cdb: push ebx
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 696cdc: call 0x544410
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 696ce1: movsx ecx, al
        R.push((R.ecx >>> 0)); // 696ce4: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696ce5: call 0x90cfc0
        R.push(0xc8); // 696cea: push 0xc8
        R.ebx = ((R.eax >>> 0)) | 0; // 696cef: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696cf1: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 696cf6: add esp, 0x10
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 696cf9: cmp ebx, eax
        if (R.cLE) { pc = 0x696d21; continue; } // 696cfb: jle 0x696d21
        pc = 0x696cfd; continue;
      case 0x696cfd:
        R.edx = (R.m.u32(((R.ebp + 0x61) | 0) >>> 0)) | 0; // 696cfd: mov edx, dword ptr [ebp + 0x61]
        R.eax = (((R.m.u8(((R.edx + 0x2d) | 0) >>> 0)) << 24 >> 24)) | 0; // 696d00: movsx eax, byte ptr [edx + 0x2d]
        R.push((R.eax >>> 0)); // 696d04: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696d05: call 0x90cfc0
        R.push(0xc8); // 696d0a: push 0xc8
        R.ebx = ((R.eax >>> 0)) | 0; // 696d0f: mov ebx, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 696d11: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696d16: add esp, 8
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 696d19: cmp ebx, eax
        if (!R.cLE) { pc = 0x696ddf; continue; } // 696d1b: jg 0x696ddf
        pc = 0x696d21; continue;
      case 0x696d21:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 696d21: mov eax, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 696d25: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 696d29: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x4, 32)) | 0; // 696d2a: add edx, 4
        R.sub((R.eax >>> 0), 0x3, 32); // 696d2d: cmp eax, 3
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 696d30: mov dword ptr [esp + 0x18], eax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 696d34: mov dword ptr [esp + 0x2c], edx
        if (R.cL) { pc = 0x696b64; continue; } // 696d38: jl 0x696b64
        pc = 0x696d3e; continue;
      case 0x696d3e:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 696d3e: mov eax, dword ptr [esp + 0x1c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696d42: test eax, eax
        if (R.zf) { pc = 0x696d59; continue; } // 696d44: je 0x696d59
        pc = 0x696d46; continue;
      case 0x696d46:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 696d46: lea ecx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 696d4a: push ecx
        R.call(0x946ebb, { n: 0, thisEcx: false, calleeClean: false }); // 696d4b: call 0x946ebb
        R.push((R.eax >>> 0)); // 696d50: push eax
        R.call(0x9469fa, { n: 2, thisEcx: false, calleeClean: false }); // 696d51: call 0x9469fa
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 696d56: add esp, 8
        pc = 0x696d59; continue;
      case 0x696d59:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 696d59: mov ecx, dword ptr [0xae1050]
        R.push((R.ebp >>> 0)); // 696d5f: push ebp
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 696d60: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696d65: test eax, eax
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.eax >>> 0)); // 696d67: mov dword ptr [esp + 0x28], eax
        if (R.zf) { pc = 0x69722c; continue; } // 696d6b: je 0x69722c
        pc = 0x696d71; continue;
      case 0x696d71:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696d71: mov al, byte ptr [eax + 0x35]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 696d74: and al, 0x3f
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 696d76: cmp al, 1
        if (R.zf) { pc = 0x69722c; continue; } // 696d78: je 0x69722c
        pc = 0x696d7e; continue;
      case 0x696d7e:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 696d7e: cmp al, 3
        if (R.zf) { pc = 0x69722c; continue; } // 696d80: je 0x69722c
        pc = 0x696d86; continue;
      case 0x696d86:
        R.eax = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 696d86: mov eax, dword ptr [ebp + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696d89: test eax, eax
        if (R.zf) { pc = 0x69722c; continue; } // 696d8b: je 0x69722c
        pc = 0x696d91; continue;
      case 0x696d91:
        R.push(0x0); // 696d91: push 0
        R.push(0x0); // 696d93: push 0
        R.push(0x1); // 696d95: push 1
        R.push(0x1); // 696d97: push 1
        R.push((R.esi >>> 0)); // 696d99: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 696d9a: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 696d9f: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696da2: test eax, eax
        if (R.zf) { pc = 0x69722c; continue; } // 696da4: je 0x69722c
        pc = 0x696daa; continue;
      case 0x696daa:
        R.edx = (((R.m.u16(((R.esi + 0x80) | 0) >>> 0)) << 16 >> 16)) | 0; // 696daa: movsx edx, word ptr [esi + 0x80]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.edx >>> 0)); // 696db1: mov dword ptr [esp + 0x2c], edx
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 696db5: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.2; // 696db9: fmul qword ptr [0x968918]
        R.fpush(R.st[0]); // 696dbf: fld st(0)
        R.st[0] = R.st[0] * R.st[1]; // 696dc1: fmul st(1)
        R.ftol(); // 696dc3: call 0x945640
        R.sub((R.eax >>> 0), 0x249f0, 32); // 696dc8: cmp eax, 0x249f0
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.eax >>> 0)); // 696dcd: mov dword ptr [esp + 0x2c], eax
        R.fpop(); // 696dd1: fstp st(0)
        if (!R.cL) { pc = 0x696dee; continue; } // 696dd3: jge 0x696dee
        pc = 0x696dd5; continue;
      case 0x696dd5:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x249f0); // 696dd5: mov dword ptr [esp + 0x2c], 0x249f0
        pc = 0x696dfd; continue; // 696ddd: jmp 0x696dfd
      case 0x696ddf:
        R.edi = (R.pop()) | 0; // 696ddf: pop edi
        R.esi = (R.pop()) | 0; // 696de0: pop esi
        R.ebp = (R.pop()) | 0; // 696de1: pop ebp
        R.eax = (0x2000) | 0; // 696de2: mov eax, 0x2000
        R.ebx = (R.pop()) | 0; // 696de7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 696de8: add esp, 0x14
        return R.ret(4); // 696deb: ret 0x10
      case 0x696dee:
        R.sub((R.eax >>> 0), 0x1e8480, 32); // 696dee: cmp eax, 0x1e8480
        if (R.cLE) { pc = 0x696dfd; continue; } // 696df3: jle 0x696dfd
        pc = 0x696df5; continue;
      case 0x696df5:
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x1e8480); // 696df5: mov dword ptr [esp + 0x2c], 0x1e8480
        pc = 0x696dfd; continue;
      case 0x696dfd:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x34) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696dfd: mov al, byte ptr [esp + 0x34]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696e01: test al, al
        if (!R.zf) { pc = 0x697087; continue; } // 696e03: jne 0x697087
        pc = 0x696e09; continue;
      case 0x696e09:
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 696e09: mov eax, dword ptr [esi + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696e0c: test eax, eax
        if (R.zf) { pc = 0x696eb3; continue; } // 696e0e: je 0x696eb3
        pc = 0x696e14; continue;
      case 0x696e14:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x11c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696e14: mov cl, byte ptr [eax + 0x11c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 696e1a: test cl, cl
        if (R.zf) { pc = 0x696eb3; continue; } // 696e1c: je 0x696eb3
        pc = 0x696e22; continue;
      case 0x696e22:
        R.eax = (R.m.u32(((R.esi + 0x57) | 0) >>> 0)) | 0; // 696e22: mov eax, dword ptr [esi + 0x57]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696e25: test eax, eax
        if (R.zf) { pc = 0x696eb3; continue; } // 696e27: je 0x696eb3
        pc = 0x696e2d; continue;
      case 0x696e2d:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 696e2d: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf764) | 0) >>> 0)) | 0; // 696e2f: mov ecx, dword ptr [0x9cf764]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 696e35: cmp eax, ecx
        if (R.zf) { pc = 0x696eb3; continue; } // 696e37: je 0x696eb3
        pc = 0x696e39; continue;
      case 0x696e39:
        R.push(0x0); // 696e39: push 0
        R.push(0x0); // 696e3b: push 0
        R.push((R.esi >>> 0)); // 696e3d: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 696e3e: call 0x53c590
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 696e43: add esp, 0xc
        R.sub(((R.eax >>> 0) & 0xff), 0xf, 8); // 696e46: cmp al, 0xf
        if (!R.cL) { pc = 0x696eb3; continue; } // 696e48: jge 0x696eb3
        pc = 0x696e4a; continue;
      case 0x696e4a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696e4a: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696e4c: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696e4f: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696e52: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xfb1e, 16)); // 696e54: add word ptr [edx + eax + 6], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696e5b: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696e5f: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696e61: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696e64: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696e67: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xfb1e, 16)); // 696e69: add word ptr [edx + eax + 0x14], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 696e70: lea eax, [edx + eax + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696e74: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696e76: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696e79: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696e7c: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xfe0c, 16)); // 696e7e: add word ptr [edx + eax + 0x16], 0xfe0c
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696e85: mov esi, dword ptr [esi]
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 696e87: lea eax, [edx + eax + 0x16]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696e8b: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 696e8d: lea ecx, [esi + esi*8]
        R.edx = (((R.esi + R.ecx * 8) | 0)) | 0; // 696e90: lea edx, [esi + ecx*8]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1, 16); // 696e93: cmp word ptr [edx + eax + 6], 1
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696e99: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x696ea4; continue; } // 696e9d: jge 0x696ea4
        pc = 0x696e9f; continue;
      case 0x696e9f:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 696e9f: mov word ptr [eax], 1
        pc = 0x696ea4; continue;
      case 0x696ea4:
        R.edi = (R.pop()) | 0; // 696ea4: pop edi
        R.esi = (R.pop()) | 0; // 696ea5: pop esi
        R.ebp = (R.pop()) | 0; // 696ea6: pop ebp
        R.eax = (0x200) | 0; // 696ea7: mov eax, 0x200
        R.ebx = (R.pop()) | 0; // 696eac: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 696ead: add esp, 0x14
        return R.ret(4); // 696eb0: ret 0x10
      case 0x696eb3:
        R.ecx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 696eb3: mov ecx, dword ptr [ebp + 0x39]
        R.push(0x1); // 696eb6: push 1
        R.push(0x0); // 696eb8: push 0
        R.push(0x0); // 696eba: push 0
        R.push((R.ebp >>> 0)); // 696ebc: push ebp
        R.push((R.esi >>> 0)); // 696ebd: push esi
        R.push((R.ecx >>> 0)); // 696ebe: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 696ebf: mov ecx, dword ptr [0xae1050]
        R.call(0x4d1600, { n: 6, thisEcx: true, calleeClean: true }); // 696ec5: call 0x4d1600
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 696eca: mov ecx, dword ptr [0xae1050]
        R.ebx = ((R.eax >>> 0)) | 0; // 696ed0: mov ebx, eax
        R.push((R.ebp >>> 0)); // 696ed2: push ebp
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 696ed3: mov dword ptr [esp + 0x38], ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 696ed7: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 696edc: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 696ede: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x696efd; continue; } // 696ee3: je 0x696efd
        pc = 0x696ee5; continue;
      case 0x696ee5:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 696ee5: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 696ee8: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696eee: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 696ef1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 696ef4: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 696ef6: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 696ef8: lea eax, [ecx + edx*4]
        pc = 0x696eff; continue; // 696efb: jmp 0x696eff
      case 0x696efd:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 696efd: xor eax, eax
        pc = 0x696eff; continue;
      case 0x696eff:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 696eff: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 696f05: push 1
        R.push(0xffffffff); // 696f07: push -1
        R.push(0x0); // 696f09: push 0
        R.push((R.eax >>> 0)); // 696f0b: push eax
        R.push((R.ebp >>> 0)); // 696f0c: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 696f0d: call 0x4d0c60
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 696f12: cmp ebx, eax
        if (R.cLE) { pc = 0x696f1c; continue; } // 696f14: jle 0x696f1c
        pc = 0x696f16; continue;
      case 0x696f16:
        R.ebx = ((R.eax >>> 0)) | 0; // 696f16: mov ebx, eax
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ebx >>> 0)); // 696f18: mov dword ptr [esp + 0x34], ebx
        pc = 0x696f1c; continue;
      case 0x696f1c:
        R.edx = (R.m.u32(((R.ebp + 0x39) | 0) >>> 0)) | 0; // 696f1c: mov edx, dword ptr [ebp + 0x39]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 696f1f: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 696f25: push 0
        R.push(0xffffffff); // 696f27: push -1
        R.push(0x0); // 696f29: push 0
        R.push((R.edx >>> 0)); // 696f2b: push edx
        R.push((R.ebp >>> 0)); // 696f2c: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 696f2d: call 0x4d0c60
        R.sub((R.ebx >>> 0), R.m.u32(((R.esp + 0x2c) | 0) >>> 0), 32); // 696f32: cmp ebx, dword ptr [esp + 0x2c]
        if (R.cLE) { pc = 0x69722c; continue; } // 696f36: jle 0x69722c
        pc = 0x696f3c; continue;
      case 0x696f3c:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x30) | 0) >>> 0), 32); // 696f3c: cmp eax, dword ptr [esp + 0x30]
        if (R.cL) { pc = 0x69722c; continue; } // 696f40: jl 0x69722c
        pc = 0x696f46; continue;
      case 0x696f46:
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 696f46: fild dword ptr [esp + 0x34]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 696f4a: fild dword ptr [esp + 0x30]
        R.fpush(R.st[0]); // 696f4e: fld st(0)
        R.st[0] = R.st[0] + R.st[0]; // 696f50: fadd st(0), st(0)
        R.fpush(R.st[2]); // 696f52: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 696f54: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 696f56: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 696f58: test ah, 0x41
        if (!R.zf) { pc = 0x696f9a; continue; } // 696f5b: jne 0x696f9a
        pc = 0x696f5d; continue;
      case 0x696f5d:
        R.eax = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 696f5d: mov eax, dword ptr [esp + 0x28]
        R.sub(R.m.u8(((R.eax + 0x3d) | 0) >>> 0), 0x19, 8); // 696f61: cmp byte ptr [eax + 0x3d], 0x19
        if (R.cLE) { pc = 0x696f9a; continue; } // 696f65: jle 0x696f9a
        pc = 0x696f67; continue;
      case 0x696f67:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696f67: mov eax, dword ptr [esi]
        R.fpop(); // 696f69: fstp st(0)
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696f6b: lea ecx, [eax + eax*8]
        R.fpop(); // 696f6e: fstp st(0)
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696f70: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696f73: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xfb1e, 16)); // 696f75: add word ptr [edx + eax + 6], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 696f7c: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696f80: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 696f82: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 696f85: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696f88: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xfb1e, 16)); // 696f8a: add word ptr [edx + eax + 0x14], 0xfb1e
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 696f91: lea eax, [edx + eax + 0x14]
        pc = 0x6971ed; continue; // 696f95: jmp 0x6971ed
      case 0x696f9a:
        R.sub((R.ebx >>> 0), 0x4c4b40, 32); // 696f9a: cmp ebx, 0x4c4b40
        if (R.cLE) { pc = 0x697005; continue; } // 696fa0: jle 0x697005
        pc = 0x696fa2; continue;
      case 0x696fa2:
        R.ecx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 696fa2: mov ecx, dword ptr [esp + 0x28]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x3d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 696fa6: mov al, byte ptr [ecx + 0x3d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 696fa9: test al, al
        if (R.cLE) { pc = 0x697005; continue; } // 696fab: jle 0x697005
        pc = 0x696fad; continue;
      case 0x696fad:
        R.fpush(R.st[0]); // 696fad: fld st(0)
        R.st[0] = R.st[0] * 2.5; // 696faf: fmul qword ptr [0x968e18]
        R.fpush(R.st[2]); // 696fb5: fld st(2)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 696fb7: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 696fb9: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 696fbb: test ah, 0x41
        if (!R.zf) { pc = 0x697005; continue; } // 696fbe: jne 0x697005
        pc = 0x696fc0; continue;
      case 0x696fc0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696fc0: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696fc2: mov ecx, dword ptr [edi]
        R.fpop(); // 696fc4: fstp st(0)
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696fc6: lea edx, [eax + eax*8]
        R.fpop(); // 696fc9: fstp st(0)
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696fcb: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xfb1e, 16)); // 696fce: add word ptr [eax + ecx + 6], 0xfb1e
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 696fd5: lea eax, [eax + ecx + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696fd9: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696fdb: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696fdd: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696fe0: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xfb1e, 16)); // 696fe3: add word ptr [eax + ecx + 0x14], 0xfb1e
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 696fea: lea eax, [eax + ecx + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 696fee: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 696ff0: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 696ff2: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 696ff5: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xfe0c, 16)); // 696ff8: add word ptr [eax + ecx + 0x16], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 696fff: lea eax, [eax + ecx + 0x16]
        pc = 0x697059; continue; // 697003: jmp 0x697059
      case 0x697005:
        R.st[0] = R.st[0] * 6.0; // 697005: fmul qword ptr [0x969000]
        { const t = R.st[0]; R.st[0] = R.st[1]; R.st[1] = t; } // 69700b: fxch st(1)
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 69700d: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 69700f: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 697011: test ah, 0x41
        if (!R.zf) { pc = 0x69722c; continue; } // 697014: jne 0x69722c
        pc = 0x69701a; continue;
      case 0x69701a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69701a: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69701c: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 69701e: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 697021: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0xfe0c, 16)); // 697024: add word ptr [eax + ecx + 6], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 69702b: lea eax, [eax + ecx + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 69702f: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697031: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697033: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 697036: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x14) | 0) >>> 0), 0xfe0c, 16)); // 697039: add word ptr [eax + ecx + 0x14], 0xfe0c
        R.eax = (((R.eax + R.ecx + 0x14) | 0)) | 0; // 697040: lea eax, [eax + ecx + 0x14]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697044: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697046: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 697048: lea edx, [eax + eax*8]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 69704b: lea eax, [eax + edx*8]
        R.m.w16(((R.eax + R.ecx + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.eax + R.ecx + 0x16) | 0) >>> 0), 0xff06, 16)); // 69704e: add word ptr [eax + ecx + 0x16], 0xff06
        R.eax = (((R.eax + R.ecx + 0x16) | 0)) | 0; // 697055: lea eax, [eax + ecx + 0x16]
        pc = 0x697059; continue;
      case 0x697059:
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 697059: mov esi, dword ptr [esi]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 69705b: mov ecx, dword ptr [edi]
        R.edx = (((R.esi + R.esi * 8) | 0)) | 0; // 69705d: lea edx, [esi + esi*8]
        R.eax = (((R.esi + R.edx * 8) | 0)) | 0; // 697060: lea eax, [esi + edx*8]
        R.sub(R.m.u16(((R.eax + R.ecx + 0x6) | 0) >>> 0), 0x1, 16); // 697063: cmp word ptr [eax + ecx + 6], 1
        R.eax = (((R.eax + R.ecx + 0x6) | 0)) | 0; // 697069: lea eax, [eax + ecx + 6]
        if (!R.cL) { pc = 0x69721d; continue; } // 69706d: jge 0x69721d
        pc = 0x697073; continue;
      case 0x697073:
        R.edi = (R.pop()) | 0; // 697073: pop edi
        R.esi = (R.pop()) | 0; // 697074: pop esi
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 697075: mov word ptr [eax], 1
        R.ebp = (R.pop()) | 0; // 69707a: pop ebp
        R.eax = (0x800) | 0; // 69707b: mov eax, 0x800
        R.ebx = (R.pop()) | 0; // 697080: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 697081: add esp, 0x14
        return R.ret(4); // 697084: ret 0x10
      case 0x697087:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 697087: mov ecx, dword ptr [0xae2a38]
        R.push(0x0); // 69708d: push 0
        R.push(0x1); // 69708f: push 1
        R.push(0x0); // 697091: push 0
        R.push(0x0); // 697093: push 0
        R.push((R.ebp >>> 0)); // 697095: push ebp
        R.push((R.esi >>> 0)); // 697096: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 697097: call 0x5a0590
        R.ecx = ((R.eax >>> 0)) | 0; // 69709c: mov ecx, eax
        R.call(0x598800, { n: 5, thisEcx: true, calleeClean: true }); // 69709e: call 0x598800
        R.push(0x0); // 6970a3: push 0
        R.push(0xc); // 6970a5: push 0xc
        R.push((R.edx >>> 0)); // 6970a7: push edx
        R.push((R.eax >>> 0)); // 6970a8: push eax
        R.call(0x945e40, { n: 4, thisEcx: false, calleeClean: true }); // 6970a9: call 0x945e40
        R.push(0x0); // 6970ae: push 0
        R.push(0xa); // 6970b0: push 0xa
        R.push((R.edx >>> 0)); // 6970b2: push edx
        R.push((R.eax >>> 0)); // 6970b3: push eax
        R.call(0x945e80, { n: 4, thisEcx: false, calleeClean: true }); // 6970b4: call 0x945e80
        R.ebx = ((R.eax >>> 0)) | 0; // 6970b9: mov ebx, eax
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6970bb: mov eax, dword ptr [esp + 0x30]
        R.ecx = ((R.edx >>> 0)) | 0; // 6970bf: mov ecx, edx
        R.edx = R.eax < 0 ? -1 : 0; // 6970c1: cdq 
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 6970c2: cmp edx, ecx
        if (R.cL) { pc = 0x6970db; continue; } // 6970c4: jl 0x6970db
        pc = 0x6970c6; continue;
      case 0x6970c6:
        if (!R.cLE) { pc = 0x6970cc; continue; } // 6970c6: jg 0x6970cc
        pc = 0x6970c8; continue;
      case 0x6970c8:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 6970c8: cmp eax, ebx
        if (R.cBE) { pc = 0x6970db; continue; } // 6970ca: jbe 0x6970db
        pc = 0x6970cc; continue;
      case 0x6970cc:
        R.edi = (R.pop()) | 0; // 6970cc: pop edi
        R.esi = (R.pop()) | 0; // 6970cd: pop esi
        R.ebp = (R.pop()) | 0; // 6970ce: pop ebp
        R.eax = (0x800) | 0; // 6970cf: mov eax, 0x800
        R.ebx = (R.pop()) | 0; // 6970d4: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6970d5: add esp, 0x14
        return R.ret(4); // 6970d8: ret 0x10
      case 0x6970db:
        R.edx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 6970db: mov edx, dword ptr [esp + 0x2c]
        R.eax = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 6970df: mov eax, dword ptr [esp + 0x30]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6970e3: cmp eax, edx
        if (R.cLE) { pc = 0x69722c; continue; } // 6970e5: jle 0x69722c
        pc = 0x6970eb; continue;
      case 0x6970eb:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6970eb: mov ecx, dword ptr [0xae1050]
        R.push(0x0); // 6970f1: push 0
        R.push(0xffffffff); // 6970f3: push -1
        R.push(0x0); // 6970f5: push 0
        R.push((R.esi >>> 0)); // 6970f7: push esi
        R.push((R.ebp >>> 0)); // 6970f8: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 6970f9: call 0x4d0c60
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6970fe: mov ecx, dword ptr [0xae1050]
        R.ebx = ((R.eax >>> 0)) | 0; // 697104: mov ebx, eax
        R.push((R.ebp >>> 0)); // 697106: push ebp
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.ebx >>> 0)); // 697107: mov dword ptr [esp + 0x38], ebx
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 69710b: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 697110: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 697112: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x697131; continue; } // 697117: je 0x697131
        pc = 0x697119; continue;
      case 0x697119:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 697119: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 69711c: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 697122: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 697125: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 697128: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 69712a: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 69712c: lea eax, [edx + ecx*4]
        pc = 0x697133; continue; // 69712f: jmp 0x697133
      case 0x697131:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 697131: xor eax, eax
        pc = 0x697133; continue;
      case 0x697133:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 697133: mov ecx, dword ptr [0xae1050]
        R.push(0x1); // 697139: push 1
        R.push(0xffffffff); // 69713b: push -1
        R.push(0x0); // 69713d: push 0
        R.push((R.eax >>> 0)); // 69713f: push eax
        R.push((R.ebp >>> 0)); // 697140: push ebp
        R.call(0x4d0c60, { n: 5, thisEcx: false, calleeClean: true }); // 697141: call 0x4d0c60
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 697146: cmp ebx, eax
        if (R.cLE) { pc = 0x69714e; continue; } // 697148: jle 0x69714e
        pc = 0x69714a; continue;
      case 0x69714a:
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 69714a: mov dword ptr [esp + 0x34], eax
        pc = 0x69714e; continue;
      case 0x69714e:
        R.ecx = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 69714e: mov ecx, dword ptr [0xae2a38]
        R.push((R.esi >>> 0)); // 697154: push esi
        R.call(0x5a0590, { n: 1, thisEcx: true, calleeClean: true }); // 697155: call 0x5a0590
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 69715a: test eax, eax
        if (R.zf) { pc = 0x69722c; continue; } // 69715c: je 0x69722c
        pc = 0x697162; continue;
      case 0x697162:
        R.ecx = ((R.eax >>> 0)) | 0; // 697162: mov ecx, eax
        R.call(0x5986b0, { n: 0, thisEcx: true, calleeClean: false }); // 697164: call 0x5986b0
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 697169: cmp al, 2
        if (!R.zf) { pc = 0x697183; continue; } // 69716b: jne 0x697183
        pc = 0x69716d; continue;
      case 0x69716d:
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 69716d: fild dword ptr [esp + 0x2c]
        R.st[0] = R.st[0] * 0.65; // 697171: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 697177: fiadd dword ptr [esp + 0x34]
        R.st[0] = R.st[0] + 1250000.0; // 69717b: fadd qword ptr [0x96d1f8]
        pc = 0x6971a3; continue; // 697181: jmp 0x6971a3
      case 0x697183:
        R.fpush(R.m.s32(((R.esp + 0x2c) | 0) >>> 0)); // 697183: fild dword ptr [esp + 0x2c]
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 697187: cmp al, 1
        R.st[0] = R.st[0] * 0.65; // 697189: fmul qword ptr [0x96a5d0]
        R.st[0] = R.st[0] + R.m.s32(((R.esp + 0x34) | 0) >>> 0); // 69718f: fiadd dword ptr [esp + 0x34]
        if (!R.zf) { pc = 0x69719d; continue; } // 697193: jne 0x69719d
        pc = 0x697195; continue;
      case 0x697195:
        R.st[0] = R.st[0] + 650000.0; // 697195: fadd qword ptr [0x96d1f0]
        pc = 0x6971a3; continue; // 69719b: jmp 0x6971a3
      case 0x69719d:
        R.st[0] = R.st[0] + 65000.0; // 69719d: fadd qword ptr [0x968ea0]
        pc = 0x6971a3; continue;
      case 0x6971a3:
        R.ftol(); // 6971a3: call 0x945640
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.eax >>> 0)); // 6971a8: mov dword ptr [esp + 0x34], eax
        R.fpush(R.m.s32(((R.esp + 0x34) | 0) >>> 0)); // 6971ac: fild dword ptr [esp + 0x34]
        R.fpush(R.m.s32(((R.esp + 0x30) | 0) >>> 0)); // 6971b0: fild dword ptr [esp + 0x30]
        R.st[0] = R.st[0] * 0.275; // 6971b4: fmul qword ptr [0x96d1e8]
        R.fcom(R.st[0], R.st[1]); R.fpop(); R.fpop(); // 6971ba: fcompp 
        R.eax = ((R.eax & 0xffff0000) | R.sw()) | 0; // 6971bc: fnstsw ax
        R.logic(((R.eax >>> 8) & 0xff) & 0x41, 8); // 6971be: test ah, 0x41
        if (!R.zf) { pc = 0x69722c; continue; } // 6971c1: jne 0x69722c
        pc = 0x6971c3; continue;
      case 0x6971c3:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6971c3: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6971c5: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6971c8: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6971cb: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x6) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0xff06, 16)); // 6971cd: add word ptr [edx + eax + 6], 0xff06
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 6971d4: lea eax, [edx + eax + 6]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6971d8: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6971da: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6971dd: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6971e0: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x14) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x14) | 0) >>> 0), 0xfe0c, 16)); // 6971e2: add word ptr [edx + eax + 0x14], 0xfe0c
        R.eax = (((R.edx + R.eax + 0x14) | 0)) | 0; // 6971e9: lea eax, [edx + eax + 0x14]
        pc = 0x6971ed; continue;
      case 0x6971ed:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6971ed: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6971ef: lea ecx, [eax + eax*8]
        R.edx = (((R.eax + R.ecx * 8) | 0)) | 0; // 6971f2: lea edx, [eax + ecx*8]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 6971f5: mov eax, dword ptr [edi]
        R.m.w16(((R.edx + R.eax + 0x16) | 0) >>> 0, R.add(R.m.u16(((R.edx + R.eax + 0x16) | 0) >>> 0), 0xfe0c, 16)); // 6971f7: add word ptr [edx + eax + 0x16], 0xfe0c
        R.esi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6971fe: mov esi, dword ptr [esi]
        R.eax = (((R.edx + R.eax + 0x16) | 0)) | 0; // 697200: lea eax, [edx + eax + 0x16]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 697204: mov eax, dword ptr [edi]
        R.ecx = (((R.esi + R.esi * 8) | 0)) | 0; // 697206: lea ecx, [esi + esi*8]
        R.edx = (((R.esi + R.ecx * 8) | 0)) | 0; // 697209: lea edx, [esi + ecx*8]
        R.sub(R.m.u16(((R.edx + R.eax + 0x6) | 0) >>> 0), 0x1, 16); // 69720c: cmp word ptr [edx + eax + 6], 1
        R.eax = (((R.edx + R.eax + 0x6) | 0)) | 0; // 697212: lea eax, [edx + eax + 6]
        if (!R.cL) { pc = 0x69721d; continue; } // 697216: jge 0x69721d
        pc = 0x697218; continue;
      case 0x697218:
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 697218: mov word ptr [eax], 1
        pc = 0x69721d; continue;
      case 0x69721d:
        R.edi = (R.pop()) | 0; // 69721d: pop edi
        R.esi = (R.pop()) | 0; // 69721e: pop esi
        R.ebp = (R.pop()) | 0; // 69721f: pop ebp
        R.eax = (0x800) | 0; // 697220: mov eax, 0x800
        R.ebx = (R.pop()) | 0; // 697225: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 697226: add esp, 0x14
        return R.ret(4); // 697229: ret 0x10
      case 0x69722c:
        R.edi = (R.pop()) | 0; // 69722c: pop edi
        R.esi = (R.pop()) | 0; // 69722d: pop esi
        R.ebp = (R.pop()) | 0; // 69722e: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 69722f: xor eax, eax
        R.ebx = (R.pop()) | 0; // 697231: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 697232: add esp, 0x14
        return R.ret(4); // 697235: ret 0x10
      default: throw new Error(`f_696b10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
