// 0x88c9f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 5acee0=18tc, 68d020=0t, 68d040=13t, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_88c9f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x88c9f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x88c9f0:
        R.push(0xffffffff); // 88c9f0: push -1
        R.push(0x963038); // 88c9f2: push 0x963038
        R.eax = (0) | 0; // 88c9f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 88c9fd: push eax
        /* fs */ // 88c9fe: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 88ca05: sub esp, 0x28
        R.push((R.ebx >>> 0)); // 88ca08: push ebx
        R.ebx = ((R.ecx >>> 0)) | 0; // 88ca09: mov ebx, ecx
        R.push((R.edi >>> 0)); // 88ca0b: push edi
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 88ca0c: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 88ca10: mov dword ptr [esp + 0x14], ebx
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 88ca14: call 0x68d020
        R.eax = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 88ca19: mov eax, dword ptr [esp + 0x58]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0x0); // 88ca1d: mov dword ptr [esp + 0x38], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 88ca25: test eax, eax
        R.m.w8(((R.esp + 0xb) | 0) >>> 0, 0x0); // 88ca27: mov byte ptr [esp + 0xb], 0
        if (!R.zf) { pc = 0x88cab6; continue; } // 88ca2c: jne 0x88cab6
        pc = 0x88ca32; continue;
      case 0x88ca32:
        R.eax = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 88ca32: mov eax, dword ptr [esp + 0x48]
        R.push(0x0); // 88ca36: push 0
        R.push(0xffffffff); // 88ca38: push -1
        R.push(0xfffffffe); // 88ca3a: push -2
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.eax + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88ca3c: mov cx, word ptr [eax + 2]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.eax) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88ca40: mov ax, word ptr [eax]
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 88ca43: mov dword ptr [esp + 0x18], eax
        R.eax = (R.m.u32(((R.esp + 0x4c) | 0) >>> 0)) | 0; // 88ca47: mov eax, dword ptr [esp + 0x4c]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 88ca4b: cmp eax, -1
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.ecx >>> 0)); // 88ca4e: mov dword ptr [esp + 0x1c], ecx
        R.push(0x1); // 88ca52: push 1
        if (!R.zf) { pc = 0x88ca70; continue; } // 88ca54: jne 0x88ca70
        pc = 0x88ca56; continue;
      case 0x88ca56:
        R.ecx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 88ca56: mov ecx, dword ptr [esp + 0x64]
        R.eax = (((R.esp + 0x30) | 0)) | 0; // 88ca5a: lea eax, [esp + 0x30]
        R.push((R.eax >>> 0)); // 88ca5e: push eax
        R.push((R.ecx >>> 0)); // 88ca5f: push ecx
        R.push(0x0); // 88ca60: push 0
        R.push(0x0); // 88ca62: push 0
        R.push(0x0); // 88ca64: push 0
        R.push(0xffffffff); // 88ca66: push -1
        R.push(0xffffffff); // 88ca68: push -1
        R.push(0xffffffff); // 88ca6a: push -1
        R.push(0xffffffff); // 88ca6c: push -1
        pc = 0x88ca8a; continue; // 88ca6e: jmp 0x88ca8a
      case 0x88ca70:
        R.edx = (R.m.u32(((R.esp + 0x64) | 0) >>> 0)) | 0; // 88ca70: mov edx, dword ptr [esp + 0x64]
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 88ca74: lea ecx, [esp + 0x30]
        R.push((R.ecx >>> 0)); // 88ca78: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 88ca79: mov ecx, dword ptr [esp + 0x58]
        R.push((R.edx >>> 0)); // 88ca7d: push edx
        R.push(0xffffffff); // 88ca7e: push -1
        R.push(0xffffffff); // 88ca80: push -1
        R.push(0xffffffff); // 88ca82: push -1
        R.push(0xffffffff); // 88ca84: push -1
        R.push(0xffffffff); // 88ca86: push -1
        R.push((R.ecx >>> 0)); // 88ca88: push ecx
        R.push((R.eax >>> 0)); // 88ca89: push eax
        pc = 0x88ca8a; continue;
      case 0x88ca8a:
        R.edx = (R.m.u32(((R.esp + 0x84) | 0) >>> 0)) | 0; // 88ca8a: mov edx, dword ptr [esp + 0x84]
        R.eax = (((R.esp + 0x3f) | 0)) | 0; // 88ca91: lea eax, [esp + 0x3f]
        R.push((R.edx >>> 0)); // 88ca95: push edx
        R.push(0x1); // 88ca96: push 1
        R.ecx = (((R.esp + 0x48) | 0)) | 0; // 88ca98: lea ecx, [esp + 0x48]
        R.push((R.eax >>> 0)); // 88ca9c: push eax
        R.edx = (((R.esp + 0x50) | 0)) | 0; // 88ca9d: lea edx, [esp + 0x50]
        R.push((R.ecx >>> 0)); // 88caa1: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 88caa2: mov ecx, dword ptr [0xae2a58]
        R.push((R.edx >>> 0)); // 88caa8: push edx
        R.call(0x5acee0, { n: 18, thisEcx: true, calleeClean: true }); // 88caa9: call 0x5acee0
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 88caae: lea eax, [esp + 0x20]
        R.m.w32(((R.esp + 0x58) | 0) >>> 0, (R.eax >>> 0)); // 88cab2: mov dword ptr [esp + 0x58], eax
        pc = 0x88cab6; continue;
      case 0x88cab6:
        R.ecx = (R.m.u32(((R.esp + 0x58) | 0) >>> 0)) | 0; // 88cab6: mov ecx, dword ptr [esp + 0x58]
        R.edx = (R.m.u32(((R.ecx + 0x2) | 0) >>> 0)) | 0; // 88caba: mov edx, dword ptr [ecx + 2]
        R.m.w32(((R.ecx + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 88cabd: mov dword ptr [ecx + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 88cac0: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 88cac5: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 88cac7: test edi, edi
        if (R.zf) { pc = 0x88cb86; continue; } // 88cac9: je 0x88cb86
        pc = 0x88cacf; continue;
      case 0x88cacf:
        R.push((R.ebp >>> 0)); // 88cacf: push ebp
        R.push((R.esi >>> 0)); // 88cad0: push esi
        pc = 0x88cad1; continue;
      case 0x88cad1:
        R.esi = (R.m.u32(((R.esp + 0x54) | 0) >>> 0)) | 0; // 88cad1: mov esi, dword ptr [esp + 0x54]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 88cad5: test esi, esi
        if (R.zf) { pc = 0x88cb0d; continue; } // 88cad7: je 0x88cb0d
        pc = 0x88cad9; continue;
      case 0x88cad9:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88cad9: mov ax, word ptr [edi + 0x28]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88cadd: mov cx, word ptr [edi + 0x2a]
        R.push((R.eax >>> 0)); // 88cae1: push eax
        R.push((R.ecx >>> 0)); // 88cae2: push ecx
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 88cae3: lea ecx, [esp + 0x28]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 88cae7: call 0x549ef0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88caec: mov ax, word ptr [esi + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x22) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88caf0: mov cx, word ptr [esp + 0x22]
        R.sub(((R.ecx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 88caf5: cmp cx, ax
        if (!R.cBE) { pc = 0x88cb71; continue; } // 88caf8: ja 0x88cb71
        pc = 0x88cafa; continue;
      case 0x88cafa:
        if (R.cf) { pc = 0x88cb0d; continue; } // 88cafa: jb 0x88cb0d
        pc = 0x88cafc; continue;
      case 0x88cafc:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x20) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 88cafc: mov dx, word ptr [esp + 0x20]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 88cb01: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi) | 0) >>> 0), 16); // 88cb03: cmp dx, word ptr [esi]
        R.eax = ((R.eax & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 88cb06: setg al
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 88cb09: test eax, eax
        if (!R.zf) { pc = 0x88cb71; continue; } // 88cb0b: jne 0x88cb71
        pc = 0x88cb0d; continue;
      case 0x88cb0d:
        R.sub(R.m.u8(((R.edi + 0x43) | 0) >>> 0), 0xff, 8); // 88cb0d: cmp byte ptr [edi + 0x43], 0xff
        if (R.zf) { pc = 0x88cb71; continue; } // 88cb11: je 0x88cb71
        pc = 0x88cb13; continue;
      case 0x88cb13:
        R.ebp = (((R.m.u16(((R.ebx + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 88cb13: movsx ebp, word ptr [ebx + 0x3e]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 88cb17: xor dl, dl
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 88cb19: xor esi, esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 88cb1b: test ebp, ebp
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 88cb1d: mov byte ptr [esp + 0x5c], dl
        if (R.cLE) { pc = 0x88cb71; continue; } // 88cb21: jle 0x88cb71
        pc = 0x88cb23; continue;
      case 0x88cb23:
        R.ecx = (R.m.u32(((R.ebx + 0xb1) | 0) >>> 0)) | 0; // 88cb23: mov ecx, dword ptr [ebx + 0xb1]
        pc = 0x88cb29; continue;
      case 0x88cb29:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 88cb29: mov eax, dword ptr [ecx]
        R.ebx = (R.m.u32(((R.edi + 0x1c) | 0) >>> 0)) | 0; // 88cb2b: mov ebx, dword ptr [edi + 0x1c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 88cb2e: cmp eax, ebx
        if (!R.zf) { pc = 0x88cb34; continue; } // 88cb30: jne 0x88cb34
        pc = 0x88cb32; continue;
      case 0x88cb32:
        R.edx = ((R.edx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 88cb32: mov dl, 1
        pc = 0x88cb34; continue;
      case 0x88cb34:
        R.sub((R.eax >>> 0), R.m.u32(((R.edi + 0x20) | 0) >>> 0), 32); // 88cb34: cmp eax, dword ptr [edi + 0x20]
        if (!R.zf) { pc = 0x88cb41; continue; } // 88cb37: jne 0x88cb41
        pc = 0x88cb39; continue;
      case 0x88cb39:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 88cb39: mov al, 1
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 88cb3b: mov byte ptr [esp + 0x5c], al
        pc = 0x88cb45; continue; // 88cb3f: jmp 0x88cb45
      case 0x88cb41:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x5c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 88cb41: mov al, byte ptr [esp + 0x5c]
        pc = 0x88cb45; continue;
      case 0x88cb45:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 88cb45: test dl, dl
        if (R.zf) { pc = 0x88cb4d; continue; } // 88cb47: je 0x88cb4d
        pc = 0x88cb49; continue;
      case 0x88cb49:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 88cb49: test al, al
        if (!R.zf) { pc = 0x88cb55; continue; } // 88cb4b: jne 0x88cb55
        pc = 0x88cb4d; continue;
      case 0x88cb4d:
        R.esi = (R.incdec((R.esi >>> 0), 1, 32)) | 0; // 88cb4d: inc esi
        R.ecx = (R.add((R.ecx >>> 0), 0x3b, 32)) | 0; // 88cb4e: add ecx, 0x3b
        R.sub((R.esi >>> 0), (R.ebp >>> 0), 32); // 88cb51: cmp esi, ebp
        if (R.cL) { pc = 0x88cb29; continue; } // 88cb53: jl 0x88cb29
        pc = 0x88cb55; continue;
      case 0x88cb55:
        R.logic(((R.edx >>> 0) & 0xff) & ((R.edx >>> 0) & 0xff), 8); // 88cb55: test dl, dl
        if (R.zf) { pc = 0x88cb6d; continue; } // 88cb57: je 0x88cb6d
        pc = 0x88cb59; continue;
      case 0x88cb59:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 88cb59: test al, al
        if (R.zf) { pc = 0x88cb6d; continue; } // 88cb5b: je 0x88cb6d
        pc = 0x88cb5d; continue;
      case 0x88cb5d:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 88cb5d: mov ebx, dword ptr [esp + 0x1c]
        R.push(0x0); // 88cb61: push 0
        R.push((R.edi >>> 0)); // 88cb63: push edi
        R.ecx = ((R.ebx >>> 0)) | 0; // 88cb64: mov ecx, ebx
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 88cb66: mov eax, dword ptr [ebx]
        R.callInd(R.m.u32(((R.eax + 0x4) | 0) >>> 0)); // 88cb68: call dword ptr [eax + 4]
        pc = 0x88cb71; continue; // 88cb6b: jmp 0x88cb71
      case 0x88cb6d:
        R.ebx = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 88cb6d: mov ebx, dword ptr [esp + 0x1c]
        pc = 0x88cb71; continue;
      case 0x88cb71:
        R.ecx = (R.m.u32(((R.esp + 0x60) | 0) >>> 0)) | 0; // 88cb71: mov ecx, dword ptr [esp + 0x60]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 88cb75: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 88cb7a: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 88cb7c: test edi, edi
        if (!R.zf) { pc = 0x88cad1; continue; } // 88cb7e: jne 0x88cad1
        pc = 0x88cb84; continue;
      case 0x88cb84:
        R.esi = (R.pop()) | 0; // 88cb84: pop esi
        R.ebp = (R.pop()) | 0; // 88cb85: pop ebp
        pc = 0x88cb86; continue;
      case 0x88cb86:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 88cb86: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 88cb8a: mov dword ptr [esp + 0x38], 0xffffffff
        R.call(0x68d040, { n: 13, thisEcx: true, calleeClean: false }); // 88cb92: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 88cb97: mov ecx, dword ptr [esp + 0x30]
        R.edi = (R.pop()) | 0; // 88cb9b: pop edi
        R.eax = (0x1) | 0; // 88cb9c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 88cba1: pop ebx
        /* fs */ // 88cba2: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 88cba9: add esp, 0x34
        return R.ret(7); // 88cbac: ret 0x1c
      default: throw new Error(`f_88c9f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
