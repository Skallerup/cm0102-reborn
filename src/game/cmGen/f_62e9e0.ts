// 0x62e9e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 54c8e0=2tc, 62d250=8tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_62e9e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x62e9e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x62e9e0:
        R.push(0xffffffff); // 62e9e0: push -1
        R.push(0x95b188); // 62e9e2: push 0x95b188
        R.eax = (0) | 0; // 62e9e7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 62e9ed: push eax
        /* fs */ // 62e9ee: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x2c, 32)) | 0; // 62e9f5: sub esp, 0x2c
        R.push((R.ebx >>> 0)); // 62e9f8: push ebx
        R.push((R.ebp >>> 0)); // 62e9f9: push ebp
        R.push((R.esi >>> 0)); // 62e9fa: push esi
        R.push((R.edi >>> 0)); // 62e9fb: push edi
        R.ebp = ((R.ecx >>> 0)) | 0; // 62e9fc: mov ebp, ecx
        R.eax = (((R.esp + 0x2c) | 0)) | 0; // 62e9fe: lea eax, [esp + 0x2c]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 62ea02: xor ebx, ebx
        R.push(0x5); // 62ea04: push 5
        R.push((R.eax >>> 0)); // 62ea06: push eax
        R.ecx = (0xae2c90) | 0; // 62ea07: mov ecx, 0xae2c90
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.ebx >>> 0)); // 62ea0c: mov dword ptr [esp + 0x20], ebx
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 62ea10: call 0x54c8e0
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 62ea15: mov eax, dword ptr [ebp + 0x24]
        R.m.w32(((R.esp + 0x44) | 0) >>> 0, (R.ebx >>> 0)); // 62ea18: mov dword ptr [esp + 0x44], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 62ea1c: cmp eax, ebx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebx >>> 0)); // 62ea1e: mov dword ptr [esp + 0x1c], ebx
        if (R.cLE) { pc = 0x62ebde; continue; } // 62ea22: jle 0x62ebde
        pc = 0x62ea28; continue;
      case 0x62ea28:
        R.edi = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62ea28: mov edi, dword ptr [0xae2c94]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ebx >>> 0)); // 62ea2e: mov dword ptr [esp + 0x10], ebx
        pc = 0x62ea32; continue;
      case 0x62ea32:
        R.ecx = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 62ea32: mov ecx, dword ptr [ebp + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62ea35: mov eax, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62ea39: mov edx, dword ptr [0xae2c90]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62ea3f: add eax, ecx
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 62ea41: mov dword ptr [esp + 0x24], edx
        R.esi = ((R.esi & 0xffff0000) | (((R.m.u16(((R.esp + 0x26) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ea45: mov si, word ptr [esp + 0x26]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ea4a: mov cx, word ptr [eax + 2]
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 62ea4e: mov dword ptr [esp + 0x28], edi
        R.sub(((R.esi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62ea52: cmp si, cx
        if (R.cf) { pc = 0x62ebac; continue; } // 62ea55: jb 0x62ebac
        pc = 0x62ea5b; continue;
      case 0x62ea5b:
        if (!R.cBE) { pc = 0x62ea6d; continue; } // 62ea5b: ja 0x62ea6d
        pc = 0x62ea5d; continue;
      case 0x62ea5d:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62ea5d: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 62ea5f: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.cL ? 1 : 0) & 0xff) << 0)) | 0; // 62ea62: setl cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62ea65: test ecx, ecx
        if (!R.zf) { pc = 0x62ebac; continue; } // 62ea67: jne 0x62ebac
        pc = 0x62ea6d; continue;
      case 0x62ea6d:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ea6d: mov cx, word ptr [eax + 2]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2e) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ea71: mov dx, word ptr [esp + 0x2e]
        R.sub(((R.edx >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 62ea76: cmp dx, cx
        if (!R.cBE) { pc = 0x62ea8e; continue; } // 62ea79: ja 0x62ea8e
        pc = 0x62ea7b; continue;
      case 0x62ea7b:
        if (R.cf) { pc = 0x62ea98; continue; } // 62ea7b: jb 0x62ea98
        pc = 0x62ea7d; continue;
      case 0x62ea7d:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x2c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62ea7d: mov dx, word ptr [esp + 0x2c]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 62ea82: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 62ea84: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 62ea87: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 62ea8a: test ecx, ecx
        if (R.zf) { pc = 0x62ea98; continue; } // 62ea8c: je 0x62ea98
        pc = 0x62ea8e; continue;
      case 0x62ea8e:
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 62ea8e: inc ebx
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.ebx >>> 0)); // 62ea8f: mov dword ptr [esp + 0x18], ebx
        pc = 0x62eb8d; continue; // 62ea93: jmp 0x62eb8d
      case 0x62ea98:
        R.sub(R.m.u8(((R.eax + 0x8) | 0) >>> 0), 0x3, 8); // 62ea98: cmp byte ptr [eax + 8], 3
        if (!R.zf) { pc = 0x62ead4; continue; } // 62ea9c: jne 0x62ead4
        pc = 0x62ea9e; continue;
      case 0x62ea9e:
        R.ecx = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 62ea9e: mov ecx, dword ptr [0xae2c90]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 62eaa4: mov dword ptr [esp + 0x38], edi
        R.m.w32(((R.esp + 0x34) | 0) >>> 0, (R.ecx >>> 0)); // 62eaa8: mov dword ptr [esp + 0x34], ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x36) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 62eaac: mov dx, word ptr [esp + 0x36]
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax + 0x2) | 0) >>> 0), 16); // 62eab1: cmp dx, word ptr [eax + 2]
        if (!R.zf) { pc = 0x62eb8d; continue; } // 62eab5: jne 0x62eb8d
        pc = 0x62eabb; continue;
      case 0x62eabb:
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 62eabb: cmp cx, word ptr [eax]
        if (!R.zf) { pc = 0x62eb8d; continue; } // 62eabe: jne 0x62eb8d
        pc = 0x62eac4; continue;
      case 0x62eac4:
        R.push(0x4); // 62eac4: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62eac6: call 0x90cfc0
        R.ebx = ((R.eax >>> 0)) | 0; // 62eacb: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62eacd: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 62ead0: inc bl
        pc = 0x62eae0; continue; // 62ead2: jmp 0x62eae0
      case 0x62ead4:
        R.push(0x3); // 62ead4: push 3
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62ead6: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62eadb: add esp, 4
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 62eade: mov bl, al
        pc = 0x62eae0; continue;
      case 0x62eae0:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 62eae0: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62eae3: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.ecx + R.eax + 0x9) | 0) >>> 0)) | 0; // 62eae7: mov eax, dword ptr [ecx + eax + 9]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 62eaeb: mov ecx, dword ptr [0xae23b4]
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62eaf1: add ecx, eax
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 62eaf3: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62eaf6: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 62eaf9: add edx, eax
        R.esi = (((R.ecx + R.edx * 4) | 0)) | 0; // 62eafb: lea esi, [ecx + edx*4]
        R.push((R.esi >>> 0)); // 62eafe: push esi
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.esi >>> 0)); // 62eaff: mov dword ptr [esp + 0x24], esi
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 62eb03: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62eb08: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 62eb0b: test eax, eax
        if (!R.zf) { pc = 0x62eb83; continue; } // 62eb0d: jne 0x62eb83
        pc = 0x62eb0f; continue;
      case 0x62eb0f:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62eb0f: mov dword ptr [esp + 0x14], eax
        pc = 0x62eb19; continue; // 62eb13: jmp 0x62eb19
      case 0x62eb15:
        R.esi = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 62eb15: mov esi, dword ptr [esp + 0x20]
        pc = 0x62eb19; continue;
      case 0x62eb19:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 62eb19: test bl, bl
        if (R.cLE) { pc = 0x62eb83; continue; } // 62eb1b: jle 0x62eb83
        pc = 0x62eb1d; continue;
      case 0x62eb1d:
        R.push(0x32); // 62eb1d: push 0x32
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 62eb1f: call 0x90cfc0
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 62eb24: movsx edx, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 62eb27: add esp, 4
        R.edx = (R.m.u32(((R.esi + R.edx * 4 + 0xd7) | 0) >>> 0)) | 0; // 62eb2a: mov edx, dword ptr [esi + edx*4 + 0xd7]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 62eb31: test edx, edx
        if (R.zf) { pc = 0x62eb75; continue; } // 62eb33: je 0x62eb75
        pc = 0x62eb35; continue;
      case 0x62eb35:
        R.esi = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 62eb35: mov esi, dword ptr [edx]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 62eb37: mov eax, dword ptr [0xae2364]
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 62eb3c: cmp esi, eax
        if (!R.cL) { pc = 0x62eb75; continue; } // 62eb3e: jge 0x62eb75
        pc = 0x62eb40; continue;
      case 0x62eb40:
        R.eax = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 62eb40: mov eax, dword ptr [ebp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62eb43: mov ecx, dword ptr [esp + 0x10]
        R.edi = ((R.esi >>> 0)) | 0; // 62eb47: mov edi, esi
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 62eb49: add eax, ecx
        R.edi = (R.shl((R.edi >>> 0), 0x5, 32)) | 0; // 62eb4b: shl edi, 5
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x8) | 0) >>> 0)) & 0xff) << 0)) | 0; // 62eb4e: mov cl, byte ptr [eax + 8]
        R.edi = (R.sub((R.edi >>> 0), (R.esi >>> 0), 32)) | 0; // 62eb51: sub edi, esi
        R.esi = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 62eb53: mov esi, dword ptr [ebp]
        R.sub(R.m.u8(((R.edi + R.esi + 0x1d) | 0) >>> 0), ((R.ecx >>> 0) & 0xff), 8); // 62eb56: cmp byte ptr [edi + esi + 0x1d], cl
        if (R.zf) { pc = 0x62eb75; continue; } // 62eb5a: je 0x62eb75
        pc = 0x62eb5c; continue;
      case 0x62eb5c:
        R.eax = (R.m.u32(((R.eax + 0xd) | 0) >>> 0)) | 0; // 62eb5c: mov eax, dword ptr [eax + 0xd]
        R.push(0x0); // 62eb5f: push 0
        R.push(0x0); // 62eb61: push 0
        R.push((R.eax >>> 0)); // 62eb63: push eax
        R.push(0x0); // 62eb64: push 0
        R.push(0x0); // 62eb66: push 0
        R.push((R.edx >>> 0)); // 62eb68: push edx
        R.push(0x0); // 62eb69: push 0
        R.push((R.ecx >>> 0)); // 62eb6b: push ecx
        R.ecx = ((R.ebp >>> 0)) | 0; // 62eb6c: mov ecx, ebp
        R.call(0x62d250, { n: 8, thisEcx: true, calleeClean: true }); // 62eb6e: call 0x62d250
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 62eb73: dec bl
        pc = 0x62eb75; continue;
      case 0x62eb75:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 62eb75: mov eax, dword ptr [esp + 0x14]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62eb79: inc eax
        R.sub((R.eax >>> 0), 0x14, 32); // 62eb7a: cmp eax, 0x14
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 62eb7d: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x62eb15; continue; } // 62eb81: jl 0x62eb15
        pc = 0x62eb83; continue;
      case 0x62eb83:
        R.edi = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 62eb83: mov edi, dword ptr [0xae2c94]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 62eb89: mov ebx, dword ptr [esp + 0x18]
        pc = 0x62eb8d; continue;
      case 0x62eb8d:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 62eb8d: mov eax, dword ptr [esp + 0x1c]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 62eb91: mov edx, dword ptr [esp + 0x10]
        R.ecx = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 62eb95: mov ecx, dword ptr [ebp + 0x24]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 62eb98: inc eax
        R.edx = (R.add((R.edx >>> 0), 0x11, 32)) | 0; // 62eb99: add edx, 0x11
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 62eb9c: cmp eax, ecx
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 62eb9e: mov dword ptr [esp + 0x1c], eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 62eba2: mov dword ptr [esp + 0x10], edx
        if (R.cL) { pc = 0x62ea32; continue; } // 62eba6: jl 0x62ea32
        pc = 0x62ebac; continue;
      case 0x62ebac:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 62ebac: mov eax, dword ptr [ebp + 0x24]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 62ebaf: test ebx, ebx
        if (R.zf) { pc = 0x62ebe1; continue; } // 62ebb1: je 0x62ebe1
        pc = 0x62ebb3; continue;
      case 0x62ebb3:
        R.sub((R.ebx >>> 0), (R.eax >>> 0), 32); // 62ebb3: cmp ebx, eax
        if (R.zf) { pc = 0x62ebde; continue; } // 62ebb5: je 0x62ebde
        pc = 0x62ebb7; continue;
      case 0x62ebb7:
        R.edi = (R.m.u32(((R.ebp + 0x1c) | 0) >>> 0)) | 0; // 62ebb7: mov edi, dword ptr [ebp + 0x1c]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 62ebba: sub eax, ebx
        R.ecx = ((R.eax >>> 0)) | 0; // 62ebbc: mov ecx, eax
        R.edx = ((R.ebx >>> 0)) | 0; // 62ebbe: mov edx, ebx
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 62ebc0: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 62ebc3: add ecx, eax
        R.eax = ((R.edi >>> 0)) | 0; // 62ebc5: mov eax, edi
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 62ebc7: shl edx, 4
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 62ebca: add eax, edx
        R.esi = ((R.ebx >>> 0)) | 0; // 62ebcc: mov esi, ebx
        R.edx = ((R.ecx >>> 0)) | 0; // 62ebce: mov edx, ecx
        R.esi = (R.add((R.esi >>> 0), (R.eax >>> 0), 32)) | 0; // 62ebd0: add esi, eax
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 62ebd2: shr ecx, 2
        R.str('rep movsd'); // 62ebd5: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.edx >>> 0)) | 0; // 62ebd7: mov ecx, edx
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 62ebd9: and ecx, 3
        R.str('rep movsb'); // 62ebdc: rep movsb byte ptr es:[edi], byte ptr [esi]
        pc = 0x62ebde; continue;
      case 0x62ebde:
        R.eax = (R.m.u32(((R.ebp + 0x24) | 0) >>> 0)) | 0; // 62ebde: mov eax, dword ptr [ebp + 0x24]
        pc = 0x62ebe1; continue;
      case 0x62ebe1:
        R.ecx = (R.m.u32(((R.esp + 0x3c) | 0) >>> 0)) | 0; // 62ebe1: mov ecx, dword ptr [esp + 0x3c]
        R.eax = (R.sub((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 62ebe5: sub eax, ebx
        R.edi = (R.pop()) | 0; // 62ebe7: pop edi
        R.m.w32(((R.ebp + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 62ebe8: mov dword ptr [ebp + 0x24], eax
        R.esi = (R.pop()) | 0; // 62ebeb: pop esi
        R.ebp = (R.pop()) | 0; // 62ebec: pop ebp
        R.ebx = (R.pop()) | 0; // 62ebed: pop ebx
        /* fs */ // 62ebee: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x38, 32)) | 0; // 62ebf5: add esp, 0x38
        return R.ret(0); // 62ebf8: ret 
      default: throw new Error(`f_62e9e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
