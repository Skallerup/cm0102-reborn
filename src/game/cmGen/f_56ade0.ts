// 0x56ade0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 521e60=0, 521eb0=16, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_56ade0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x56ade0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x56ade0:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 56ade0: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 56ade4: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 56adea: push ebx
        R.push((R.ebp >>> 0)); // 56adeb: push ebp
        R.push((R.esi >>> 0)); // 56adec: push esi
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 56aded: xor ebx, ebx
        R.push((R.edi >>> 0)); // 56adef: push edi
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 56adf0: cmp al, 0xff
        R.edi = ((R.ecx >>> 0)) | 0; // 56adf2: mov edi, ecx
        if (R.zf) { pc = 0x56af2f; continue; } // 56adf4: je 0x56af2f
        pc = 0x56adfa; continue;
      case 0x56adfa:
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 56adfa: cmp al, bl
        if (R.zf) { pc = 0x56af2f; continue; } // 56adfc: je 0x56af2f
        pc = 0x56ae02; continue;
      case 0x56ae02:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 56ae02: cmp al, 1
        if (!R.zf) { pc = 0x56ae99; continue; } // 56ae04: jne 0x56ae99
        pc = 0x56ae0a; continue;
      case 0x56ae0a:
        R.eax = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 56ae0a: mov eax, dword ptr [esp + 0x220]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 56ae11: cmp eax, ebx
        if (R.zf) { pc = 0x56ae17; continue; } // 56ae13: je 0x56ae17
        pc = 0x56ae15; continue;
      case 0x56ae15:
        R.m.w32(((R.eax) | 0) >>> 0, (R.ebx >>> 0)); // 56ae15: mov dword ptr [eax], ebx
        pc = 0x56ae17; continue;
      case 0x56ae17:
        R.eax = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 56ae17: mov eax, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 56ae1e: mov ecx, dword ptr [esp + 0x21c]
        R.push(0x68); // 56ae25: push 0x68
        R.m.w16(((R.eax) | 0) >>> 0, 0x1); // 56ae27: mov word ptr [eax], 1
        R.m.w16(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56ae2c: mov word ptr [ecx], bx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56ae2f: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 56ae34: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56ae36: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56ae39: cmp esi, ebx
        if (!R.zf) { pc = 0x56aea8; continue; } // 56ae3b: jne 0x56aea8
        pc = 0x56ae3d; continue;
      case 0x56ae3d:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 56ae3d: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56ae41: lea eax, [esp + 0x110]
        R.push((R.edx >>> 0)); // 56ae48: push edx
        R.push((R.eax >>> 0)); // 56ae49: push eax
        R.push((R.ebx >>> 0)); // 56ae4a: push ebx
        R.push((R.ebx >>> 0)); // 56ae4b: push ebx
        R.push(0x9c4180); // 56ae4c: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56ae51: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56ae56: add esp, 0x14
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56ae59: lea ecx, [esp + 0x10]
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56ae5d: lea edx, [esp + 0x110]
        R.push(0x13d); // 56ae64: push 0x13d
        R.push((R.ecx >>> 0)); // 56ae69: push ecx
        R.push((R.edx >>> 0)); // 56ae6a: push edx
        pc = 0x56ae6b; continue;
      case 0x56ae6b:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 56ae6b: call 0x90d130
        R.push((R.eax >>> 0)); // 56ae70: push eax
        R.push(0x9870e8); // 56ae71: push 0x9870e8
        R.push(0xae24d0); // 56ae76: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 56ae7b: call 0x944c9f
        R.push((R.ebx >>> 0)); // 56ae80: push ebx
        R.push(0xae24d0); // 56ae81: push 0xae24d0
        R.push(0x9870e0); // 56ae86: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 56ae8b: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 56ae90: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 56ae93: mov dword ptr [0xb67a34], ebx
        pc = 0x56ae99; continue;
      case 0x56ae99:
        R.edi = (R.pop()) | 0; // 56ae99: pop edi
        R.esi = (R.pop()) | 0; // 56ae9a: pop esi
        R.ebp = (R.pop()) | 0; // 56ae9b: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 56ae9c: xor eax, eax
        R.ebx = (R.pop()) | 0; // 56ae9e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56ae9f: add esp, 0x200
        return R.ret(4); // 56aea5: ret 0x10
      case 0x56aea8:
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56aea8: movsx eax, word ptr [edi + 0x40]
        R.push((R.eax >>> 0)); // 56aeac: push eax
        R.push(0x3); // 56aead: push 3
        R.ebp = (0x2) | 0; // 56aeaf: mov ebp, 2
        R.push(0x1); // 56aeb4: push 1
        R.push((R.ebp >>> 0)); // 56aeb6: push ebp
        R.push(0xc); // 56aeb7: push 0xc
        R.push((R.ebx >>> 0)); // 56aeb9: push ebx
        R.push((R.esi >>> 0)); // 56aeba: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56aebb: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56aec0: movsx ecx, word ptr [edi + 0x40]
        R.push(0x4); // 56aec4: push 4
        R.push((R.ecx >>> 0)); // 56aec6: push ecx
        R.push(0x1); // 56aec7: push 1
        R.push(0x6); // 56aec9: push 6
        R.push(0x1); // 56aecb: push 1
        R.push(0x3); // 56aecd: push 3
        R.push(0x14); // 56aecf: push 0x14
        R.push((R.ebx >>> 0)); // 56aed1: push ebx
        R.push((R.esi >>> 0)); // 56aed2: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 56aed3: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56aed8: add esp, 0x40
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0x96); // 56aedb: mov word ptr [esi + 7], 0x96
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56aee1: mov word ptr [esi + 9], bx
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56aee5: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, 0x83); // 56aee9: mov word ptr [esi + 0xd], 0x83
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x6); // 56aeef: mov byte ptr [esi + 0x17], 6
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56aef3: mov word ptr [esi + 0x18], bp
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0x1); // 56aef7: mov word ptr [esi + 0x1a], 1
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56aefd: mov word ptr [esi + 0x1c], bp
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56af01: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56af05: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56af09: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 56af0c: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56af10: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 56af13: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, 0xffffffff); // 56af16: mov dword ptr [esi + 0x60], 0xffffffff
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 56af1d: mov dword ptr [esi + 0x64], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 56af20: mov eax, esi
        R.edi = (R.pop()) | 0; // 56af22: pop edi
        R.esi = (R.pop()) | 0; // 56af23: pop esi
        R.ebp = (R.pop()) | 0; // 56af24: pop ebp
        R.ebx = (R.pop()) | 0; // 56af25: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56af26: add esp, 0x200
        return R.ret(4); // 56af2c: ret 0x10
      case 0x56af2f:
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 56af2f: mov ecx, dword ptr [esp + 0x220]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 56af36: cmp ecx, ebx
        if (R.zf) { pc = 0x56af3c; continue; } // 56af38: je 0x56af3c
        pc = 0x56af3a; continue;
      case 0x56af3a:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.ebx >>> 0)); // 56af3a: mov dword ptr [ecx], ebx
        pc = 0x56af3c; continue;
      case 0x56af3c:
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 56af3c: mov edx, dword ptr [esp + 0x218]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 56af43: xor ecx, ecx
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 56af45: cmp al, 0xff
        R.push(0x208); // 56af47: push 0x208
        R.m.w16(((R.edx) | 0) >>> 0, 0x5); // 56af4c: mov word ptr [edx], 5
        R.edx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 56af51: mov edx, dword ptr [esp + 0x220]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 56af58: setne cl
        R.ecx = (R.add((R.ecx >>> 0), 0x41d, 32)) | 0; // 56af5b: add ecx, 0x41d
        R.m.w16(((R.edx) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 56af61: mov word ptr [edx], cx
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 56af64: call 0x944e46
        R.esi = ((R.eax >>> 0)) | 0; // 56af69: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 56af6b: add esp, 4
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 56af6e: cmp esi, ebx
        if (!R.zf) { pc = 0x56afa5; continue; } // 56af70: jne 0x56afa5
        pc = 0x56af72; continue;
      case 0x56af72:
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 56af72: lea eax, [esp + 0x110]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 56af79: lea ecx, [esp + 0x10]
        R.push((R.eax >>> 0)); // 56af7d: push eax
        R.push((R.ecx >>> 0)); // 56af7e: push ecx
        R.push((R.ebx >>> 0)); // 56af7f: push ebx
        R.push((R.ebx >>> 0)); // 56af80: push ebx
        R.push(0x9c4180); // 56af81: push 0x9c4180
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 56af86: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 56af8b: add esp, 0x14
        R.edx = (((R.esp + 0x110) | 0)) | 0; // 56af8e: lea edx, [esp + 0x110]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 56af95: lea eax, [esp + 0x10]
        R.push(0xca); // 56af99: push 0xca
        R.push((R.edx >>> 0)); // 56af9e: push edx
        R.push((R.eax >>> 0)); // 56af9f: push eax
        pc = 0x56ae6b; continue; // 56afa0: jmp 0x56ae6b
      case 0x56afa5:
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56afa5: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ecx >>> 0)); // 56afa9: push ecx
        R.push(0x5); // 56afaa: push 5
        R.push((R.ebx >>> 0)); // 56afac: push ebx
        R.push(0xa); // 56afad: push 0xa
        R.push(0x7); // 56afaf: push 7
        R.push((R.ebx >>> 0)); // 56afb1: push ebx
        R.push((R.esi >>> 0)); // 56afb2: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56afb3: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56afb8: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56afbc: push ebx
        R.push((R.edx >>> 0)); // 56afbd: push edx
        R.push(0x2); // 56afbe: push 2
        R.push(0x1); // 56afc0: push 1
        R.push((R.ebx >>> 0)); // 56afc2: push ebx
        R.push(0xb); // 56afc3: push 0xb
        R.push(0xa); // 56afc5: push 0xa
        R.push((R.ebx >>> 0)); // 56afc7: push ebx
        R.push((R.esi >>> 0)); // 56afc8: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56afc9: call 0x521eb0
        R.m.w16(((R.esi + 0x7) | 0) >>> 0, 0xa); // 56afce: mov word ptr [esi + 7], 0xa
        R.m.w16(((R.esi + 0x9) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56afd4: mov word ptr [esi + 9], bx
        R.ebp = (0x83) | 0; // 56afd8: mov ebp, 0x83
        R.m.w16(((R.esi + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56afdd: mov word ptr [esi + 0xb], bx
        R.m.w16(((R.esi + 0xd) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56afe1: mov word ptr [esi + 0xd], bp
        R.eax = (0x18) | 0; // 56afe5: mov eax, 0x18
        R.m.w8(((R.esi + 0x17) | 0) >>> 0, 0x4); // 56afea: mov byte ptr [esi + 0x17], 4
        R.m.w16(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56afee: mov word ptr [esi + 0x18], ax
        R.m.w16(((R.esi + 0x1a) | 0) >>> 0, 0xc); // 56aff2: mov word ptr [esi + 0x1a], 0xc
        R.m.w16(((R.esi + 0x1c) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 56aff8: mov word ptr [esi + 0x1c], ax
        R.m.w16(((R.esi + 0xf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56affc: mov word ptr [esi + 0xf], bx
        R.m.w16(((R.esi + 0x1e) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b000: mov word ptr [esi + 0x1e], bx
        R.m.w8(((R.esi + 0x20) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b004: mov byte ptr [esi + 0x20], bl
        R.m.w8(((R.esi + 0x21) | 0) >>> 0, 0x1); // 56b007: mov byte ptr [esi + 0x21], 1
        R.m.w8(((R.esi + 0x22) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b00b: mov byte ptr [esi + 0x22], bl
        R.m.w32(((R.esi + 0x5c) | 0) >>> 0, (R.ebx >>> 0)); // 56b00e: mov dword ptr [esi + 0x5c], ebx
        R.m.w32(((R.esi + 0x60) | 0) >>> 0, (R.ebx >>> 0)); // 56b011: mov dword ptr [esi + 0x60], ebx
        R.m.w32(((R.esi + 0x64) | 0) >>> 0, (R.ebx >>> 0)); // 56b014: mov dword ptr [esi + 0x64], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b017: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56b01b: add esp, 0x40
        R.push((R.eax >>> 0)); // 56b01e: push eax
        R.push(0x2); // 56b01f: push 2
        R.push((R.ebx >>> 0)); // 56b021: push ebx
        R.push(0xb); // 56b022: push 0xb
        R.push(0xb); // 56b024: push 0xb
        R.push(0x1); // 56b026: push 1
        R.push((R.esi >>> 0)); // 56b028: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56b029: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b02e: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56b032: push ebx
        R.push((R.ecx >>> 0)); // 56b033: push ecx
        R.push(0x2); // 56b034: push 2
        R.push(0x1); // 56b036: push 1
        R.push(0x1); // 56b038: push 1
        R.push((R.ebx >>> 0)); // 56b03a: push ebx
        R.push(0xe); // 56b03b: push 0xe
        R.push(0x1); // 56b03d: push 1
        R.push((R.esi >>> 0)); // 56b03f: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56b040: call 0x521eb0
        R.m.w16(((R.esi + 0x6f) | 0) >>> 0, 0x14); // 56b045: mov word ptr [esi + 0x6f], 0x14
        R.m.w16(((R.esi + 0x71) | 0) >>> 0, 0x1); // 56b04b: mov word ptr [esi + 0x71], 1
        R.m.w16(((R.esi + 0x73) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b051: mov word ptr [esi + 0x73], bx
        R.m.w16(((R.esi + 0x75) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56b055: mov word ptr [esi + 0x75], bp
        R.m.w16(((R.esi + 0x77) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b059: mov word ptr [esi + 0x77], bx
        R.m.w8(((R.esi + 0x7f) | 0) >>> 0, 0x4); // 56b05d: mov byte ptr [esi + 0x7f], 4
        R.m.w16(((R.esi + 0x80) | 0) >>> 0, 0x10); // 56b061: mov word ptr [esi + 0x80], 0x10
        R.m.w16(((R.esi + 0x82) | 0) >>> 0, 0x8); // 56b06a: mov word ptr [esi + 0x82], 8
        R.m.w16(((R.esi + 0x84) | 0) >>> 0, 0x4); // 56b073: mov word ptr [esi + 0x84], 4
        R.m.w16(((R.esi + 0x86) | 0) >>> 0, 0x18); // 56b07c: mov word ptr [esi + 0x86], 0x18
        R.m.w8(((R.esi + 0x88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b085: mov byte ptr [esi + 0x88], bl
        R.m.w8(((R.esi + 0x89) | 0) >>> 0, 0x1); // 56b08b: mov byte ptr [esi + 0x89], 1
        R.m.w8(((R.esi + 0x8a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b092: mov byte ptr [esi + 0x8a], bl
        R.m.w32(((R.esi + 0xc4) | 0) >>> 0, (R.ebx >>> 0)); // 56b098: mov dword ptr [esi + 0xc4], ebx
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.ebx >>> 0)); // 56b09e: mov dword ptr [esi + 0xc8], ebx
        R.m.w32(((R.esi + 0xcc) | 0) >>> 0, (R.ebx >>> 0)); // 56b0a4: mov dword ptr [esi + 0xcc], ebx
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b0aa: movsx edx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56b0ae: add esp, 0x40
        R.push((R.edx >>> 0)); // 56b0b1: push edx
        R.push(0x2); // 56b0b2: push 2
        R.push(0x1); // 56b0b4: push 1
        R.push((R.ebx >>> 0)); // 56b0b6: push ebx
        R.push(0xf); // 56b0b7: push 0xf
        R.push(0x2); // 56b0b9: push 2
        R.push((R.esi >>> 0)); // 56b0bb: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56b0bc: call 0x521e60
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b0c1: movsx eax, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56b0c5: push ebx
        R.push((R.eax >>> 0)); // 56b0c6: push eax
        R.push(0x2); // 56b0c7: push 2
        R.push(0x1); // 56b0c9: push 1
        R.push(0x1); // 56b0cb: push 1
        R.push(0x1); // 56b0cd: push 1
        R.push(0x4); // 56b0cf: push 4
        R.push(0x2); // 56b0d1: push 2
        R.push((R.esi >>> 0)); // 56b0d3: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56b0d4: call 0x521eb0
        R.m.w16(((R.esi + 0xd7) | 0) >>> 0, 0x78); // 56b0d9: mov word ptr [esi + 0xd7], 0x78
        R.m.w16(((R.esi + 0xd9) | 0) >>> 0, 0x2); // 56b0e2: mov word ptr [esi + 0xd9], 2
        R.m.w16(((R.esi + 0xdb) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b0eb: mov word ptr [esi + 0xdb], bx
        R.m.w16(((R.esi + 0xdd) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56b0f2: mov word ptr [esi + 0xdd], bp
        R.m.w16(((R.esi + 0xdf) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b0f9: mov word ptr [esi + 0xdf], bx
        R.m.w8(((R.esi + 0xe7) | 0) >>> 0, 0x4); // 56b100: mov byte ptr [esi + 0xe7], 4
        R.m.w16(((R.esi + 0xe8) | 0) >>> 0, 0x8); // 56b107: mov word ptr [esi + 0xe8], 8
        R.m.w16(((R.esi + 0xea) | 0) >>> 0, 0x4); // 56b110: mov word ptr [esi + 0xea], 4
        R.m.w16(((R.esi + 0xec) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b119: mov word ptr [esi + 0xec], bx
        R.m.w16(((R.esi + 0xee) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b120: mov word ptr [esi + 0xee], bx
        R.m.w8(((R.esi + 0xf0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b127: mov byte ptr [esi + 0xf0], bl
        R.m.w8(((R.esi + 0xf1) | 0) >>> 0, 0x1); // 56b12d: mov byte ptr [esi + 0xf1], 1
        R.m.w8(((R.esi + 0xf2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b134: mov byte ptr [esi + 0xf2], bl
        R.m.w32(((R.esi + 0x12c) | 0) >>> 0, (R.ebx >>> 0)); // 56b13a: mov dword ptr [esi + 0x12c], ebx
        R.m.w32(((R.esi + 0x130) | 0) >>> 0, (R.ebx >>> 0)); // 56b140: mov dword ptr [esi + 0x130], ebx
        R.m.w32(((R.esi + 0x134) | 0) >>> 0, (R.ebx >>> 0)); // 56b146: mov dword ptr [esi + 0x134], ebx
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b14c: movsx ecx, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56b150: add esp, 0x40
        R.push((R.ecx >>> 0)); // 56b153: push ecx
        R.push(0x2); // 56b154: push 2
        R.push(0x1); // 56b156: push 1
        R.push(0x1); // 56b158: push 1
        R.push(0x5); // 56b15a: push 5
        R.push(0x3); // 56b15c: push 3
        R.push((R.esi >>> 0)); // 56b15e: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56b15f: call 0x521e60
        R.edx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b164: movsx edx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56b168: push ebx
        R.push((R.edx >>> 0)); // 56b169: push edx
        R.push(0x2); // 56b16a: push 2
        R.push(0x1); // 56b16c: push 1
        R.push(0x1); // 56b16e: push 1
        R.push(0x1); // 56b170: push 1
        R.push(0x12); // 56b172: push 0x12
        R.push(0x3); // 56b174: push 3
        R.push((R.esi >>> 0)); // 56b176: push esi
        R.call(0x521eb0, { n: 0, thisEcx: false, calleeClean: false }); // 56b177: call 0x521eb0
        R.m.w16(((R.esi + 0x13f) | 0) >>> 0, 0x82); // 56b17c: mov word ptr [esi + 0x13f], 0x82
        R.m.w16(((R.esi + 0x141) | 0) >>> 0, 0x3); // 56b185: mov word ptr [esi + 0x141], 3
        R.m.w16(((R.esi + 0x143) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b18e: mov word ptr [esi + 0x143], bx
        R.m.w16(((R.esi + 0x145) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56b195: mov word ptr [esi + 0x145], bp
        R.m.w16(((R.esi + 0x147) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b19c: mov word ptr [esi + 0x147], bx
        R.m.w8(((R.esi + 0x14f) | 0) >>> 0, 0x4); // 56b1a3: mov byte ptr [esi + 0x14f], 4
        R.m.w16(((R.esi + 0x150) | 0) >>> 0, 0x4); // 56b1aa: mov word ptr [esi + 0x150], 4
        R.m.w16(((R.esi + 0x152) | 0) >>> 0, 0x2); // 56b1b3: mov word ptr [esi + 0x152], 2
        R.m.w16(((R.esi + 0x154) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b1bc: mov word ptr [esi + 0x154], bx
        R.m.w16(((R.esi + 0x156) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b1c3: mov word ptr [esi + 0x156], bx
        R.m.w8(((R.esi + 0x158) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b1ca: mov byte ptr [esi + 0x158], bl
        R.m.w8(((R.esi + 0x159) | 0) >>> 0, 0x1); // 56b1d0: mov byte ptr [esi + 0x159], 1
        R.m.w8(((R.esi + 0x15a) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b1d7: mov byte ptr [esi + 0x15a], bl
        R.m.w32(((R.esi + 0x194) | 0) >>> 0, (R.ebx >>> 0)); // 56b1dd: mov dword ptr [esi + 0x194], ebx
        R.m.w32(((R.esi + 0x198) | 0) >>> 0, (R.ebx >>> 0)); // 56b1e3: mov dword ptr [esi + 0x198], ebx
        R.m.w32(((R.esi + 0x19c) | 0) >>> 0, (R.ebx >>> 0)); // 56b1e9: mov dword ptr [esi + 0x19c], ebx
        R.eax = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b1ef: movsx eax, word ptr [edi + 0x40]
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56b1f3: add esp, 0x40
        R.push((R.eax >>> 0)); // 56b1f6: push eax
        R.push(0x2); // 56b1f7: push 2
        R.push(0x1); // 56b1f9: push 1
        R.push(0x1); // 56b1fb: push 1
        R.push(0x13); // 56b1fd: push 0x13
        R.push(0x4); // 56b1ff: push 4
        R.push((R.esi >>> 0)); // 56b201: push esi
        R.call(0x521e60, { n: 0, thisEcx: false, calleeClean: false }); // 56b202: call 0x521e60
        R.ecx = (((R.m.u16(((R.edi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 56b207: movsx ecx, word ptr [edi + 0x40]
        R.push((R.ebx >>> 0)); // 56b20b: push ebx
        R.push((R.ecx >>> 0)); // 56b20c: push ecx
        R.push(0x2); // 56b20d: push 2
        R.push(0x1); // 56b20f: push 1
        R.push(0x1); // 56b211: push 1
        R.push(0x2); // 56b213: push 2
        R.push(0x4); // 56b215: push 4
        R.push(0x4); // 56b217: push 4
        R.push((R.esi >>> 0)); // 56b219: push esi
        R.call(0x521eb0, { n: 16, thisEcx: false, calleeClean: false }); // 56b21a: call 0x521eb0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 56b21f: add esp, 0x40
        R.m.w16(((R.esi + 0x1a7) | 0) >>> 0, 0x96); // 56b222: mov word ptr [esi + 0x1a7], 0x96
        R.m.w16(((R.esi + 0x1a9) | 0) >>> 0, 0x4); // 56b22b: mov word ptr [esi + 0x1a9], 4
        R.m.w16(((R.esi + 0x1ab) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b234: mov word ptr [esi + 0x1ab], bx
        R.m.w16(((R.esi + 0x1ad) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b23b: mov word ptr [esi + 0x1ad], bx
        R.m.w16(((R.esi + 0x1af) | 0) >>> 0, ((R.ebp >>> 0) & 0xffff)); // 56b242: mov word ptr [esi + 0x1af], bp
        R.m.w8(((R.esi + 0x1b7) | 0) >>> 0, 0x6); // 56b249: mov byte ptr [esi + 0x1b7], 6
        R.m.w16(((R.esi + 0x1b8) | 0) >>> 0, 0x2); // 56b250: mov word ptr [esi + 0x1b8], 2
        R.m.w16(((R.esi + 0x1ba) | 0) >>> 0, 0x1); // 56b259: mov word ptr [esi + 0x1ba], 1
        R.m.w16(((R.esi + 0x1bc) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b262: mov word ptr [esi + 0x1bc], bx
        R.m.w16(((R.esi + 0x1be) | 0) >>> 0, ((R.ebx >>> 0) & 0xffff)); // 56b269: mov word ptr [esi + 0x1be], bx
        R.m.w8(((R.esi + 0x1c0) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 56b270: mov byte ptr [esi + 0x1c0], bl
        R.m.w8(((R.esi + 0x1c1) | 0) >>> 0, 0x2); // 56b276: mov byte ptr [esi + 0x1c1], 2
        R.m.w8(((R.esi + 0x1c2) | 0) >>> 0, 0x7); // 56b27d: mov byte ptr [esi + 0x1c2], 7
        R.m.w32(((R.esi + 0x1fc) | 0) >>> 0, (R.ebx >>> 0)); // 56b284: mov dword ptr [esi + 0x1fc], ebx
        R.m.w32(((R.esi + 0x200) | 0) >>> 0, (R.ebx >>> 0)); // 56b28a: mov dword ptr [esi + 0x200], ebx
        R.m.w32(((R.esi + 0x204) | 0) >>> 0, (R.ebx >>> 0)); // 56b290: mov dword ptr [esi + 0x204], ebx
        R.eax = ((R.esi >>> 0)) | 0; // 56b296: mov eax, esi
        R.edi = (R.pop()) | 0; // 56b298: pop edi
        R.esi = (R.pop()) | 0; // 56b299: pop esi
        R.ebp = (R.pop()) | 0; // 56b29a: pop ebp
        R.ebx = (R.pop()) | 0; // 56b29b: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 56b29c: add esp, 0x200
        return R.ret(4); // 56b2a2: ret 0x10
      default: throw new Error(`f_56ade0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
