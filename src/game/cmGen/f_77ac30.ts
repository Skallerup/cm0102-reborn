// 0x77ac30 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8ae8d0=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_77ac30(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x77ac30;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x77ac30:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 77ac30: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 77ac36: push ebx
        R.push((R.ebp >>> 0)); // 77ac37: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 77ac38: mov ebp, dword ptr [esp + 0x218]
        R.push((R.esi >>> 0)); // 77ac3f: push esi
        R.push((R.edi >>> 0)); // 77ac40: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 77ac41: xor edi, edi
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 77ac43: cmp ebp, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 77ac45: mov esi, ecx
        if (!R.cLE) { pc = 0x77acb4; continue; } // 77ac47: jg 0x77acb4
        pc = 0x77ac49; continue;
      case 0x77ac49:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 77ac49: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 77ac4d: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 77ac54: push eax
        R.push((R.ecx >>> 0)); // 77ac55: push ecx
        R.push((R.edi >>> 0)); // 77ac56: push edi
        R.push((R.edi >>> 0)); // 77ac57: push edi
        R.push(0xa649a8); // 77ac58: push 0xa649a8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 77ac5d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 77ac62: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 77ac65: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 77ac69: lea eax, [esp + 0x118]
        R.push(0xd3); // 77ac70: push 0xd3
        R.push((R.edx >>> 0)); // 77ac75: push edx
        R.push((R.eax >>> 0)); // 77ac76: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 77ac77: call 0x90d130
        R.push((R.eax >>> 0)); // 77ac7c: push eax
        R.push(0x9870e8); // 77ac7d: push 0x9870e8
        R.push(0xae24d0); // 77ac82: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 77ac87: call 0x944c9f
        R.push((R.edi >>> 0)); // 77ac8c: push edi
        R.push(0xae24d0); // 77ac8d: push 0xae24d0
        R.push(0x9870e0); // 77ac92: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 77ac97: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 77ac9c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 77ac9f: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77aca5: xor eax, eax
        R.edi = (R.pop()) | 0; // 77aca7: pop edi
        R.esi = (R.pop()) | 0; // 77aca8: pop esi
        R.ebp = (R.pop()) | 0; // 77aca9: pop ebp
        R.ebx = (R.pop()) | 0; // 77acaa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77acab: add esp, 0x208
        return R.ret(3); // 77acb1: ret 0xc
      case 0x77acb4:
        R.sub((R.ebp >>> 0), 0xc350, 32); // 77acb4: cmp ebp, 0xc350
        if (R.cL) { pc = 0x77accb; continue; } // 77acba: jl 0x77accb
        pc = 0x77acbc; continue;
      case 0x77acbc:
        R.edi = (R.pop()) | 0; // 77acbc: pop edi
        R.esi = (R.pop()) | 0; // 77acbd: pop esi
        R.ebp = (R.pop()) | 0; // 77acbe: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77acbf: xor eax, eax
        R.ebx = (R.pop()) | 0; // 77acc1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77acc2: add esp, 0x208
        return R.ret(3); // 77acc8: ret 0xc
      case 0x77accb:
        R.sub(R.m.u32(((R.esi + 0xc3a5e) | 0) >>> 0), (R.edi >>> 0), 32); // 77accb: cmp dword ptr [esi + 0xc3a5e], edi
        if (R.zf) { pc = 0x77ae6d; continue; } // 77acd1: je 0x77ae6d
        pc = 0x77acd7; continue;
      case 0x77acd7:
        R.eax = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 77acd7: mov eax, dword ptr [esp + 0x224]
        R.sub(((R.eax >>> 0) & 0xffff), ((R.edi >>> 0) & 0xffff), 16); // 77acde: cmp ax, di
        if (!R.zf) { pc = 0x77adaa; continue; } // 77ace1: jne 0x77adaa
        pc = 0x77ace7; continue;
      case 0x77ace7:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 77ace7: mov dword ptr [esp + 0x14], edi
        R.edi = (((R.esi + 0x4ba) | 0)) | 0; // 77aceb: lea edi, [esi + 0x4ba]
        R.ebx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 77acf1: mov ebx, dword ptr [esp + 0x14]
        pc = 0x77acf5; continue;
      case 0x77acf5:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77acf5: mov ax, word ptr [edi]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 77acf8: cmp ax, 0xffff
        if (R.zf) { pc = 0x77ad85; continue; } // 77acfc: je 0x77ad85
        pc = 0x77ad02; continue;
      case 0x77ad02:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 77ad02: lea ecx, [esp + 0x10]
        R.push(0x1); // 77ad06: push 1
        R.push((R.ecx >>> 0)); // 77ad08: push ecx
        R.push((R.eax >>> 0)); // 77ad09: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77ad0a: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 77ad0c: mov dword ptr [esp + 0x1c], ebp
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ad10: call 0x8ae8d0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ad15: mov ax, word ptr [edi]
        R.edx = (((R.esp + 0x11) | 0)) | 0; // 77ad18: lea edx, [esp + 0x11]
        R.push(0x1); // 77ad1c: push 1
        R.push((R.edx >>> 0)); // 77ad1e: push edx
        R.push((R.eax >>> 0)); // 77ad1f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77ad20: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ad22: call 0x8ae8d0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ad27: mov dx, word ptr [edi]
        R.ecx = (((R.esp + 0x12) | 0)) | 0; // 77ad2a: lea ecx, [esp + 0x12]
        R.push(0x1); // 77ad2e: push 1
        R.push((R.ecx >>> 0)); // 77ad30: push ecx
        R.push((R.edx >>> 0)); // 77ad31: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 77ad32: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ad34: call 0x8ae8d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ad39: mov cx, word ptr [edi]
        R.eax = (((R.esp + 0x13) | 0)) | 0; // 77ad3c: lea eax, [esp + 0x13]
        R.push(0x1); // 77ad40: push 1
        R.push((R.eax >>> 0)); // 77ad42: push eax
        R.push((R.ecx >>> 0)); // 77ad43: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 77ad44: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ad46: call 0x8ae8d0
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 77ad4b: mov edx, dword ptr [esp + 0x21c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ad52: mov ax, word ptr [edi]
        R.push((R.ebp >>> 0)); // 77ad55: push ebp
        R.push((R.edx >>> 0)); // 77ad56: push edx
        R.push((R.eax >>> 0)); // 77ad57: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77ad58: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ad5a: call 0x8ae8d0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 77ad5f: xor ebx, ebx
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 77ad61: cmp eax, -2
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 77ad64: setne bl
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 77ad67: test ebx, ebx
        if (!R.zf) { pc = 0x77ad85; continue; } // 77ad69: jne 0x77ad85
        pc = 0x77ad6b; continue;
      case 0x77ad6b:
        R.m.w16(((R.edi) | 0) >>> 0, 0xffff); // 77ad6b: mov word ptr [edi], 0xffff
        R.eax = (R.m.u32(((R.esi + 0xc3a66) | 0) >>> 0)) | 0; // 77ad70: mov eax, dword ptr [esi + 0xc3a66]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77ad76: test eax, eax
        if (R.zf) { pc = 0x77ad85; continue; } // 77ad78: je 0x77ad85
        pc = 0x77ad7a; continue;
      case 0x77ad7a:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 77ad7a: mov ecx, dword ptr [esp + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 77ad7e: inc ecx
        R.push((R.ecx >>> 0)); // 77ad7f: push ecx
        R.callInd((R.eax >>> 0)); // 77ad80: call eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77ad82: add esp, 4
        pc = 0x77ad85; continue;
      case 0x77ad85:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 77ad85: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.add((R.edi >>> 0), 0x2, 32)) | 0; // 77ad89: add edi, 2
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 77ad8c: inc eax
        R.sub(((R.eax >>> 0) & 0xffff), 0x10, 16); // 77ad8d: cmp ax, 0x10
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 77ad91: mov dword ptr [esp + 0x14], eax
        if (R.cL) { pc = 0x77acf5; continue; } // 77ad95: jl 0x77acf5
        pc = 0x77ad9b; continue;
      case 0x77ad9b:
        R.edi = (R.pop()) | 0; // 77ad9b: pop edi
        R.esi = (R.pop()) | 0; // 77ad9c: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 77ad9d: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 77ad9f: pop ebp
        R.ebx = (R.pop()) | 0; // 77ada0: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77ada1: add esp, 0x208
        return R.ret(3); // 77ada7: ret 0xc
      case 0x77adaa:
        R.edx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 77adaa: movsx edx, ax
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + R.edx * 2 + 0x4b8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77adad: mov ax, word ptr [esi + edx*2 + 0x4b8]
        R.edi = (((R.esi + R.edx * 2 + 0x4b8) | 0)) | 0; // 77adb5: lea edi, [esi + edx*2 + 0x4b8]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 77adbc: cmp ax, 0xffff
        if (!R.zf) { pc = 0x77add1; continue; } // 77adc0: jne 0x77add1
        pc = 0x77adc2; continue;
      case 0x77adc2:
        R.edi = (R.pop()) | 0; // 77adc2: pop edi
        R.esi = (R.pop()) | 0; // 77adc3: pop esi
        R.ebp = (R.pop()) | 0; // 77adc4: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77adc5: xor eax, eax
        R.ebx = (R.pop()) | 0; // 77adc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77adc8: add esp, 0x208
        return R.ret(3); // 77adce: ret 0xc
      case 0x77add1:
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 77add1: lea ecx, [esp + 0x10]
        R.push(0x1); // 77add5: push 1
        R.push((R.ecx >>> 0)); // 77add7: push ecx
        R.push((R.eax >>> 0)); // 77add8: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77add9: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 77addb: mov dword ptr [esp + 0x1c], ebp
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77addf: call 0x8ae8d0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ade4: mov ax, word ptr [edi]
        R.edx = (((R.esp + 0x11) | 0)) | 0; // 77ade7: lea edx, [esp + 0x11]
        R.push(0x1); // 77adeb: push 1
        R.push((R.edx >>> 0)); // 77aded: push edx
        R.push((R.eax >>> 0)); // 77adee: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77adef: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77adf1: call 0x8ae8d0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77adf6: mov dx, word ptr [edi]
        R.ecx = (((R.esp + 0x12) | 0)) | 0; // 77adf9: lea ecx, [esp + 0x12]
        R.push(0x1); // 77adfd: push 1
        R.push((R.ecx >>> 0)); // 77adff: push ecx
        R.push((R.edx >>> 0)); // 77ae00: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 77ae01: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ae03: call 0x8ae8d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ae08: mov cx, word ptr [edi]
        R.eax = (((R.esp + 0x13) | 0)) | 0; // 77ae0b: lea eax, [esp + 0x13]
        R.push(0x1); // 77ae0f: push 1
        R.push((R.eax >>> 0)); // 77ae11: push eax
        R.push((R.ecx >>> 0)); // 77ae12: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 77ae13: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ae15: call 0x8ae8d0
        R.edx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 77ae1a: mov edx, dword ptr [esp + 0x21c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ae21: mov ax, word ptr [edi]
        R.push((R.ebp >>> 0)); // 77ae24: push ebp
        R.push((R.edx >>> 0)); // 77ae25: push edx
        R.push((R.eax >>> 0)); // 77ae26: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77ae27: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ae29: call 0x8ae8d0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 77ae2e: xor ebx, ebx
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 77ae30: cmp eax, -2
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 77ae33: setne bl
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 77ae36: test ebx, ebx
        if (!R.zf) { pc = 0x77af0b; continue; } // 77ae38: jne 0x77af0b
        pc = 0x77ae3e; continue;
      case 0x77ae3e:
        R.m.w16(((R.edi) | 0) >>> 0, 0xffff); // 77ae3e: mov word ptr [edi], 0xffff
        R.esi = (R.m.u32(((R.esi + 0xc3a66) | 0) >>> 0)) | 0; // 77ae43: mov esi, dword ptr [esi + 0xc3a66]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 77ae49: test esi, esi
        if (R.zf) { pc = 0x77af0b; continue; } // 77ae4b: je 0x77af0b
        pc = 0x77ae51; continue;
      case 0x77ae51:
        R.ecx = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 77ae51: mov ecx, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 77ae58: push ecx
        R.callInd((R.esi >>> 0)); // 77ae59: call esi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77ae5b: add esp, 4
        R.eax = ((R.ebx >>> 0)) | 0; // 77ae5e: mov eax, ebx
        R.edi = (R.pop()) | 0; // 77ae60: pop edi
        R.esi = (R.pop()) | 0; // 77ae61: pop esi
        R.ebp = (R.pop()) | 0; // 77ae62: pop ebp
        R.ebx = (R.pop()) | 0; // 77ae63: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77ae64: add esp, 0x208
        return R.ret(3); // 77ae6a: ret 0xc
      case 0x77ae6d:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4ba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ae6d: mov ax, word ptr [esi + 0x4ba]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 77ae74: cmp ax, 0xffff
        if (!R.zf) { pc = 0x77ae89; continue; } // 77ae78: jne 0x77ae89
        pc = 0x77ae7a; continue;
      case 0x77ae7a:
        R.edi = (R.pop()) | 0; // 77ae7a: pop edi
        R.esi = (R.pop()) | 0; // 77ae7b: pop esi
        R.ebp = (R.pop()) | 0; // 77ae7c: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 77ae7d: xor eax, eax
        R.ebx = (R.pop()) | 0; // 77ae7f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77ae80: add esp, 0x208
        return R.ret(3); // 77ae86: ret 0xc
      case 0x77ae89:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 77ae89: lea edx, [esp + 0x10]
        R.push(0x1); // 77ae8d: push 1
        R.push((R.edx >>> 0)); // 77ae8f: push edx
        R.push((R.eax >>> 0)); // 77ae90: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77ae91: mov ecx, esi
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ebp >>> 0)); // 77ae93: mov dword ptr [esp + 0x1c], ebp
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77ae97: call 0x8ae8d0
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x4ba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77ae9c: mov cx, word ptr [esi + 0x4ba]
        R.eax = (((R.esp + 0x11) | 0)) | 0; // 77aea3: lea eax, [esp + 0x11]
        R.push(0x1); // 77aea7: push 1
        R.push((R.eax >>> 0)); // 77aea9: push eax
        R.push((R.ecx >>> 0)); // 77aeaa: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 77aeab: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77aead: call 0x8ae8d0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x4ba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77aeb2: mov ax, word ptr [esi + 0x4ba]
        R.edx = (((R.esp + 0x12) | 0)) | 0; // 77aeb9: lea edx, [esp + 0x12]
        R.push(0x1); // 77aebd: push 1
        R.push((R.edx >>> 0)); // 77aebf: push edx
        R.push((R.eax >>> 0)); // 77aec0: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 77aec1: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77aec3: call 0x8ae8d0
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x4ba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77aec8: mov dx, word ptr [esi + 0x4ba]
        R.ecx = (((R.esp + 0x13) | 0)) | 0; // 77aecf: lea ecx, [esp + 0x13]
        R.push(0x1); // 77aed3: push 1
        R.push((R.ecx >>> 0)); // 77aed5: push ecx
        R.push((R.edx >>> 0)); // 77aed6: push edx
        R.ecx = ((R.esi >>> 0)) | 0; // 77aed7: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77aed9: call 0x8ae8d0
        R.eax = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 77aede: mov eax, dword ptr [esp + 0x21c]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x4ba) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 77aee5: mov cx, word ptr [esi + 0x4ba]
        R.push((R.ebp >>> 0)); // 77aeec: push ebp
        R.push((R.eax >>> 0)); // 77aeed: push eax
        R.push((R.ecx >>> 0)); // 77aeee: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 77aeef: mov ecx, esi
        R.call(0x8ae8d0, { n: 3, thisEcx: true, calleeClean: true }); // 77aef1: call 0x8ae8d0
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 77aef6: xor ebx, ebx
        R.sub((R.eax >>> 0), 0xfffffffe, 32); // 77aef8: cmp eax, -2
        R.ebx = ((R.ebx & 0xffffff00) | (((!R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 77aefb: setne bl
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 77aefe: cmp ebx, edi
        if (!R.zf) { pc = 0x77af0b; continue; } // 77af00: jne 0x77af0b
        pc = 0x77af02; continue;
      case 0x77af02:
        R.m.w16(((R.esi + 0x4ba) | 0) >>> 0, 0xffff); // 77af02: mov word ptr [esi + 0x4ba], 0xffff
        pc = 0x77af0b; continue;
      case 0x77af0b:
        R.edi = (R.pop()) | 0; // 77af0b: pop edi
        R.esi = (R.pop()) | 0; // 77af0c: pop esi
        R.eax = ((R.ebx >>> 0)) | 0; // 77af0d: mov eax, ebx
        R.ebp = (R.pop()) | 0; // 77af0f: pop ebp
        R.ebx = (R.pop()) | 0; // 77af10: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 77af11: add esp, 0x208
        return R.ret(3); // 77af17: ret 0xc
      default: throw new Error(`f_77ac30: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
