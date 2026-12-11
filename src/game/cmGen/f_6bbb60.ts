// 0x6bbb60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf5f0=2tc, 5b5a60=1c, 6ebd70=0t, 6eecb0=1tc, 717410=0t, 897590=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6bbb60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6bbb60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6bbb60:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 6bbb60: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 6bbb63: push ebx
        R.push((R.ebp >>> 0)); // 6bbb64: push ebp
        R.push((R.esi >>> 0)); // 6bbb65: push esi
        R.push((R.edi >>> 0)); // 6bbb66: push edi
        R.esi = (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bbb67: movsx esi, byte ptr [esp + 0x28]
        R.edi = ((R.ecx >>> 0)) | 0; // 6bbb6c: mov edi, ecx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x14); // 6bbb6e: mov dword ptr [esp + 0x18], 0x14
        R.eax = (((R.esi * 8) | 0)) | 0; // 6bbb76: lea eax, [esi*8]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 6bbb7d: xor ecx, ecx
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6bbb7f: sub eax, esi
        R.m.w16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 6bbb81: mov word ptr [edi + esi*2 + 0x1ce], cx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 6bbb89: shl eax, 5
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 6bbb8c: sub eax, esi
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 6bbb8e: mov dword ptr [esp + 0x10], ecx
        R.m.w8(((R.esi + R.edi + 0xaf) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 6bbb92: mov byte ptr [esi + edi + 0xaf], cl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 6bbb99: lea eax, [eax + eax*4]
        R.ebp = (((R.edi + R.eax * 8 + 0x4796) | 0)) | 0; // 6bbb9c: lea ebp, [edi + eax*8 + 0x4796]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebp >>> 0)); // 6bbba3: mov dword ptr [esp + 0x20], ebp
        pc = 0x6bbba7; continue;
      case 0x6bbba7:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ebp + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbba7: mov al, byte ptr [ebp + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbbaa: test al, al
        if (R.cL) { pc = 0x6bbdf2; continue; } // 6bbbac: jl 0x6bbdf2
        pc = 0x6bbbb2; continue;
      case 0x6bbbb2:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bbbb2: mov ecx, ebp
        R.call(0x717410, { n: 0, thisEcx: true, calleeClean: false }); // 6bbbb4: call 0x717410
        R.ecx = (((R.esi + R.esi * 4) | 0)) | 0; // 6bbbb9: lea ecx, [esi + esi*4]
        R.push((R.eax >>> 0)); // 6bbbbc: push eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bbbbd: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.esi >>> 0), 32)) | 0; // 6bbbc0: sub ecx, esi
        R.eax = (((R.esi + R.ecx * 4) | 0)) | 0; // 6bbbc2: lea eax, [esi + ecx*4]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6bbbc5: lea edx, [eax + eax*4]
        R.eax = (((R.edi + R.esi) | 0)) | 0; // 6bbbc8: lea eax, [edi + esi]
        R.ecx = (((R.eax + R.edx * 2 + 0x91e2) | 0)) | 0; // 6bbbcb: lea ecx, [eax + edx*2 + 0x91e2]
        R.call(0x5b5a60, { n: 1, thisEcx: false, calleeClean: true }); // 6bbbd2: call 0x5b5a60
        R.logic(R.m.u32(((R.esp + 0x10) | 0) >>> 0) & (R.eax >>> 0), 32); // 6bbbd7: test dword ptr [esp + 0x10], eax
        if (R.zf) { pc = 0x6bbbe7; continue; } // 6bbbdb: je 0x6bbbe7
        pc = 0x6bbbdd; continue;
      case 0x6bbbdd:
        R.m.w16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0), 0xfe0c, 16)); // 6bbbdd: add word ptr [edi + esi*2 + 0x1ce], 0xfe0c
        pc = 0x6bbbe7; continue;
      case 0x6bbbe7:
        R.ebx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6bbbe7: mov ebx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6bbbeb: mov ecx, dword ptr [0xae1050]
        R.ebx = (R.add((R.ebx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbbf1: add ebx, eax
        R.eax = (R.m.u32(((R.ebp + 0x69) | 0) >>> 0)) | 0; // 6bbbf3: mov eax, dword ptr [ebp + 0x69]
        R.push((R.eax >>> 0)); // 6bbbf6: push eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 6bbbf7: mov dword ptr [esp + 0x14], ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6bbbfb: mov dword ptr [esp + 0x18], eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 6bbbff: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bbc04: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 6bbc06: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x6bbc25; continue; } // 6bbc0b: je 0x6bbc25
        pc = 0x6bbc0d; continue;
      case 0x6bbc0d:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 6bbc0d: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 6bbc10: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 6bbc16: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 6bbc19: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbc1c: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbc1e: add edx, eax
        R.ebx = (((R.edx + R.ecx * 4) | 0)) | 0; // 6bbc20: lea ebx, [edx + ecx*4]
        pc = 0x6bbc27; continue; // 6bbc23: jmp 0x6bbc27
      case 0x6bbc25:
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6bbc25: xor ebx, ebx
        pc = 0x6bbc27; continue;
      case 0x6bbc27:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6bbc27: mov eax, dword ptr [esp + 0x14]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 6bbc2b: mov ecx, dword ptr [0xae1050]
        R.push((R.ebx >>> 0)); // 6bbc31: push ebx
        R.push((R.eax >>> 0)); // 6bbc32: push eax
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 6bbc33: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bbc38: test eax, eax
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 6bbc3a: mov dword ptr [esp + 0x1c], eax
        if (R.zf) { pc = 0x6bbd81; continue; } // 6bbc3e: je 0x6bbd81
        pc = 0x6bbc44; continue;
      case 0x6bbc44:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 6bbc44: test ebx, ebx
        if (R.zf) { pc = 0x6bbd81; continue; } // 6bbc46: je 0x6bbd81
        pc = 0x6bbc4c; continue;
      case 0x6bbc4c:
        R.push(0x14); // 6bbc4c: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbc4e: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6bbc53: mov ecx, dword ptr [ebp + 0x6d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bbc56: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x2f) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bbc59: movsx edx, byte ptr [ecx + 0x2f]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bbc5d: cmp edx, eax
        if (R.cLE) { pc = 0x6bbd81; continue; } // 6bbc5f: jle 0x6bbd81
        pc = 0x6bbc65; continue;
      case 0x6bbc65:
        R.push(0x1b58); // 6bbc65: push 0x1b58
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbc6a: call 0x90cfc0
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6bbc6f: mov ecx, dword ptr [ebp + 0x6d]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bbc72: add esp, 4
        R.edx = (((R.m.u16(((R.ecx + 0xb) | 0) >>> 0)) << 16 >> 16)) | 0; // 6bbc75: movsx edx, word ptr [ecx + 0xb]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bbc79: cmp edx, eax
        if (R.cLE) { pc = 0x6bbd81; continue; } // 6bbc7b: jle 0x6bbd81
        pc = 0x6bbc81; continue;
      case 0x6bbc81:
        R.push(0x6); // 6bbc81: push 6
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbc83: call 0x90cfc0
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bbc88: mov ecx, dword ptr [esp + 0x18]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bbc8c: add esp, 4
        R.edx = (((R.m.u8(((R.ecx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bbc8f: movsx edx, byte ptr [ecx + 0x5b]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 6bbc93: cmp edx, eax
        if (!R.cL) { pc = 0x6bbd81; continue; } // 6bbc95: jge 0x6bbd81
        pc = 0x6bbc9b; continue;
      case 0x6bbc9b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.ebx + 0x80) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6bbc9b: mov ax, word ptr [ebx + 0x80]
        R.ecx = (R.m.u32(((R.ebp + 0x6d) | 0) >>> 0)) | 0; // 6bbca2: mov ecx, dword ptr [ebp + 0x6d]
        R.eax = ((R.eax & 0xffff0000) | (((R.sub(((R.eax >>> 0) & 0xffff), 0x2ee, 16)) & 0xffff) << 0)) | 0; // 6bbca5: sub ax, 0x2ee
        R.sub(R.m.u16(((R.ecx + 0xb) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16); // 6bbca9: cmp word ptr [ecx + 0xb], ax
        if (R.cLE) { pc = 0x6bbd81; continue; } // 6bbcad: jle 0x6bbd81
        pc = 0x6bbcb3; continue;
      case 0x6bbcb3:
        R.edx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 6bbcb3: mov edx, dword ptr [esp + 0x1c]
        R.logic(R.m.u32(((R.edx + 0x45) | 0) >>> 0) & 0x17a0b, 32); // 6bbcb7: test dword ptr [edx + 0x45], 0x17a0b
        if (R.zf) { pc = 0x6bbd81; continue; } // 6bbcbe: je 0x6bbd81
        pc = 0x6bbcc4; continue;
      case 0x6bbcc4:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbcc4: mov al, byte ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6bbcc8: mov ecx, dword ptr [edi + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbcce: test al, al
        if (R.zf) { pc = 0x6bbce1; continue; } // 6bbcd0: je 0x6bbce1
        pc = 0x6bbcd2; continue;
      case 0x6bbcd2:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbcd2: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6bbcd5: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bbcd8: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bbcda: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bbcdc: sete al
        pc = 0x6bbcee; continue; // 6bbcdf: jmp 0x6bbcee
      case 0x6bbce1:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbce1: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6bbce4: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bbce7: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bbce9: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bbceb: sete al
        pc = 0x6bbcee; continue;
      case 0x6bbcee:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bbcee: movsx eax, al
        R.push(0x0); // 6bbcf1: push 0
        R.push((R.eax >>> 0)); // 6bbcf3: push eax
        R.push((R.ecx >>> 0)); // 6bbcf4: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6bbcf5: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6bbcfb: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bbd00: movsx ecx, al
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6bbd03: lea edx, [esi + esi*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6bbd06: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bbd09: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbd10: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bbd12: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbd15: sub ecx, eax
        R.edx = (((R.edi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6bbd17: lea edx, [edi + ecx*2 + 0x4796]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 6bbd1e: cmp ebp, edx
        if (!R.zf) { pc = 0x6bbd42; continue; } // 6bbd20: jne 0x6bbd42
        pc = 0x6bbd22; continue;
      case 0x6bbd22:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bbd22: mov ecx, ebp
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6bbd24: call 0x6ebd70
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bbd29: movsx ax, al
        R.ecx = (((R.eax * 4) | 0)) | 0; // 6bbd2d: lea ecx, [eax*4]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbd34: sub ecx, eax
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6bbd36: neg ecx
        R.m.w16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6bbd38: add word ptr [edi + esi*2 + 0x1ce], cx
        pc = 0x6bbd81; continue; // 6bbd40: jmp 0x6bbd81
      case 0x6bbd42:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6bbd42: mov edx, dword ptr [esp + 0x14]
        R.eax = (((R.m.u8(((R.edx + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 6bbd46: movsx eax, byte ptr [edx + 0x5b]
        R.push((R.eax >>> 0)); // 6bbd4a: push eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 6bbd4b: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6bbd50: add esp, 4
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bbd53: mov ecx, ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6bbd55: test eax, eax
        if (!R.zf) { pc = 0x6bbd70; continue; } // 6bbd57: jne 0x6bbd70
        pc = 0x6bbd59; continue;
      case 0x6bbd59:
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6bbd59: call 0x6ebd70
        R.ecx = ((R.ecx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bbd5e: movsx cx, al
        R.ecx = (R.neg((R.ecx >>> 0), 32)) | 0; // 6bbd62: neg ecx
        R.ecx = (R.shl((R.ecx >>> 0), 0x1, 32)) | 0; // 6bbd64: shl ecx, 1
        R.m.w16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0), ((R.ecx >>> 0) & 0xffff), 16)); // 6bbd66: add word ptr [edi + esi*2 + 0x1ce], cx
        pc = 0x6bbd81; continue; // 6bbd6e: jmp 0x6bbd81
      case 0x6bbd70:
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6bbd70: call 0x6ebd70
        R.edx = ((R.edx & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bbd75: movsx dx, al
        R.m.w16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0, R.sub(R.m.u16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0), ((R.edx >>> 0) & 0xffff), 16)); // 6bbd79: sub word ptr [edi + esi*2 + 0x1ce], dx
        pc = 0x6bbd81; continue;
      case 0x6bbd81:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x28) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbd81: mov al, byte ptr [esp + 0x28]
        R.ecx = (R.m.u32(((R.edi + 0x4792) | 0) >>> 0)) | 0; // 6bbd85: mov ecx, dword ptr [edi + 0x4792]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbd8b: test al, al
        if (R.zf) { pc = 0x6bbd9e; continue; } // 6bbd8d: je 0x6bbd9e
        pc = 0x6bbd8f; continue;
      case 0x6bbd8f:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x41) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbd8f: mov dl, byte ptr [ecx + 0x41]
        R.ecx = (R.m.u32(((R.ecx + 0x20) | 0) >>> 0)) | 0; // 6bbd92: mov ecx, dword ptr [ecx + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bbd95: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bbd97: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bbd99: sete al
        pc = 0x6bbdab; continue; // 6bbd9c: jmp 0x6bbdab
      case 0x6bbd9e:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx + 0x40) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbd9e: mov dl, byte ptr [ecx + 0x40]
        R.ecx = (R.m.u32(((R.ecx + 0x1c) | 0) >>> 0)) | 0; // 6bbda1: mov ecx, dword ptr [ecx + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 6bbda4: xor eax, eax
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 6bbda6: test dl, dl
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 6bbda8: sete al
        pc = 0x6bbdab; continue;
      case 0x6bbdab:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bbdab: movsx eax, al
        R.push(0x0); // 6bbdae: push 0
        R.push((R.eax >>> 0)); // 6bbdb0: push eax
        R.push((R.ecx >>> 0)); // 6bbdb1: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 6bbdb2: mov ecx, dword ptr [0xde1d08]
        R.call(0x897590, { n: 3, thisEcx: true, calleeClean: true }); // 6bbdb8: call 0x897590
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 6bbdbd: movsx ecx, al
        R.edx = (((R.esi + R.esi * 4) | 0)) | 0; // 6bbdc0: lea edx, [esi + esi*4]
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 6bbdc3: lea eax, [ecx + edx*4]
        R.ecx = (((R.eax * 8) | 0)) | 0; // 6bbdc6: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbdcd: sub ecx, eax
        R.ecx = (R.shl((R.ecx >>> 0), 0x5, 32)) | 0; // 6bbdcf: shl ecx, 5
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 6bbdd2: sub ecx, eax
        R.edx = (((R.edi + R.ecx * 2 + 0x4796) | 0)) | 0; // 6bbdd4: lea edx, [edi + ecx*2 + 0x4796]
        R.sub((R.ebp >>> 0), (R.edx >>> 0), 32); // 6bbddb: cmp ebp, edx
        if (R.zf) { pc = 0x6bbdf2; continue; } // 6bbddd: je 0x6bbdf2
        pc = 0x6bbddf; continue;
      case 0x6bbddf:
        R.ecx = ((R.ebp >>> 0)) | 0; // 6bbddf: mov ecx, ebp
        R.call(0x6ebd70, { n: 0, thisEcx: true, calleeClean: false }); // 6bbde1: call 0x6ebd70
        R.eax = ((R.eax & 0xffff0000) | (((((((R.eax >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 6bbde6: movsx ax, al
        R.m.w16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0, R.add(R.m.u16(((R.edi + R.esi * 2 + 0x1ce) | 0) >>> 0), ((R.eax >>> 0) & 0xffff), 16)); // 6bbdea: add word ptr [edi + esi*2 + 0x1ce], ax
        pc = 0x6bbdf2; continue;
      case 0x6bbdf2:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 6bbdf2: mov eax, dword ptr [esp + 0x18]
        R.ebp = (R.add((R.ebp >>> 0), 0x1be, 32)) | 0; // 6bbdf6: add ebp, 0x1be
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 6bbdfc: dec eax
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 6bbdfd: mov dword ptr [esp + 0x18], eax
        if (!R.zf) { pc = 0x6bbba7; continue; } // 6bbe01: jne 0x6bbba7
        pc = 0x6bbe07; continue;
      case 0x6bbe07:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 6bbe07: mov esi, dword ptr [esp + 0x20]
        R.edi = (0x14) | 0; // 6bbe0b: mov edi, 0x14
        pc = 0x6bbe10; continue;
      case 0x6bbe10:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6bbe10: mov al, byte ptr [esi + 0x19]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6bbe13: test al, al
        if (R.cL) { pc = 0x6bbe20; continue; } // 6bbe15: jl 0x6bbe20
        pc = 0x6bbe17; continue;
      case 0x6bbe17:
        R.push(0x1); // 6bbe17: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 6bbe19: mov ecx, esi
        R.call(0x6eecb0, { n: 1, thisEcx: true, calleeClean: true }); // 6bbe1b: call 0x6eecb0
        pc = 0x6bbe20; continue;
      case 0x6bbe20:
        R.esi = (R.add((R.esi >>> 0), 0x1be, 32)) | 0; // 6bbe20: add esi, 0x1be
        R.edi = (R.incdec((R.edi >>> 0), -1, 32)) | 0; // 6bbe26: dec edi
        if (!R.zf) { pc = 0x6bbe10; continue; } // 6bbe27: jne 0x6bbe10
        pc = 0x6bbe29; continue;
      case 0x6bbe29:
        R.edi = (R.pop()) | 0; // 6bbe29: pop edi
        R.esi = (R.pop()) | 0; // 6bbe2a: pop esi
        R.ebp = (R.pop()) | 0; // 6bbe2b: pop ebp
        R.ebx = (R.pop()) | 0; // 6bbe2c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6bbe2d: add esp, 0x14
        return R.ret(1); // 6bbe30: ret 4
      default: throw new Error(`f_6bbb60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
