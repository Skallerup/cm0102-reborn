// 0x6abef0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 557000=8tc, 5e8290=9, 68d1b0=0t, 68d1f0=1tc, 6ac060=5c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6abef0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6abef0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x6abef0:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 6abef0: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 6abef6: push ebx
        R.push((R.ebp >>> 0)); // 6abef7: push ebp
        R.push((R.esi >>> 0)); // 6abef8: push esi
        R.push((R.edi >>> 0)); // 6abef9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 6abefa: mov edi, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 6abefc: mov dword ptr [esp + 0x10], 0
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 6abf04: mov dword ptr [esp + 0x14], edi
        R.eax = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6abf08: mov eax, dword ptr [edi + 0x14]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 6abf0b: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 6abf0e: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6abf11: mov ecx, dword ptr [edi + 0x14]
        R.sub(R.m.u16(((R.ecx) | 0) >>> 0), 0x0, 16); // 6abf14: cmp word ptr [ecx], 0
        if (R.cLE) { pc = 0x6ac052; continue; } // 6abf18: jle 0x6ac052
        pc = 0x6abf1e; continue;
      case 0x6abf1e:
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 6abf1e: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 6abf23: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 6abf25: test esi, esi
        if (R.zf) { pc = 0x6abfef; continue; } // 6abf27: je 0x6abfef
        pc = 0x6abf2d; continue;
      case 0x6abf2d:
        R.edx = (R.m.u32(((0xae2c94) | 0) >>> 0)) | 0; // 6abf2d: mov edx, dword ptr [0xae2c94]
        R.eax = (R.m.u32(((0xae2c90) | 0) >>> 0)) | 0; // 6abf33: mov eax, dword ptr [0xae2c90]
        R.push((R.edx >>> 0)); // 6abf38: push edx
        R.push((R.eax >>> 0)); // 6abf39: push eax
        R.ecx = (((R.esi + 0x5) | 0)) | 0; // 6abf3a: lea ecx, [esi + 5]
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 6abf3d: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 6abf42: test eax, eax
        if (!R.zf) { pc = 0x6abfcd; continue; } // 6abf44: jne 0x6abfcd
        pc = 0x6abf4a; continue;
      case 0x6abf4a:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 6abf4a: mov eax, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 6abf4c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 6abf4f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 6abf52: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 6abf55: mov eax, dword ptr [0xae23bc]
        R.ebp = (((R.eax + R.edx * 2) | 0)) | 0; // 6abf5a: lea ebp, [eax + edx*2]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abf5d: mov al, byte ptr [esi + 4]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 6abf60: test al, al
        if (R.zf) { pc = 0x6abfab; continue; } // 6abf62: je 0x6abfab
        pc = 0x6abf64; continue;
      case 0x6abf64:
        R.ebx = (0xfffffff3) | 0; // 6abf64: mov ebx, 0xfffffff3
        R.edi = (((R.esi + 0xd) | 0)) | 0; // 6abf69: lea edi, [esi + 0xd]
        R.ebx = (R.sub((R.ebx >>> 0), (R.esi >>> 0), 32)) | 0; // 6abf6c: sub ebx, esi
        pc = 0x6abf6e; continue;
      case 0x6abf6e:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edi) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abf6e: mov al, byte ptr [edi]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 6abf70: cmp al, 0xff
        if (R.cLE) { pc = 0x6abf9e; continue; } // 6abf72: jle 0x6abf9e
        pc = 0x6abf74; continue;
      case 0x6abf74:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abf74: mov cl, byte ptr [esi + 0x18]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6abf77: mov dx, word ptr [esi + 0x16]
        R.push((R.ecx >>> 0)); // 6abf7b: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abf7c: mov cl, byte ptr [esi + 0x15]
        R.push((R.edx >>> 0)); // 6abf7f: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x13) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6abf80: mov dx, word ptr [esi + 0x13]
        R.push((R.ecx >>> 0)); // 6abf84: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abf85: mov cl, byte ptr [esi + 0x12]
        R.push((R.edx >>> 0)); // 6abf88: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abf89: mov dl, byte ptr [esi + 0x11]
        R.push((R.ecx >>> 0)); // 6abf8c: push ecx
        R.ecx = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 6abf8d: mov ecx, dword ptr [0xae28f0]
        R.push((R.edx >>> 0)); // 6abf93: push edx
        R.push((R.eax >>> 0)); // 6abf94: push eax
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 6abf95: mov eax, dword ptr [ebp]
        R.push((R.eax >>> 0)); // 6abf98: push eax
        R.call(0x557000, { n: 8, thisEcx: true, calleeClean: true }); // 6abf99: call 0x557000
        pc = 0x6abf9e; continue;
      case 0x6abf9e:
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 6abf9e: inc edi
        R.ecx = (((R.ebx + R.edi) | 0)) | 0; // 6abf9f: lea ecx, [ebx + edi]
        R.sub((R.ecx >>> 0), 0x4, 32); // 6abfa2: cmp ecx, 4
        if (R.cL) { pc = 0x6abf6e; continue; } // 6abfa5: jl 0x6abf6e
        pc = 0x6abfa7; continue;
      case 0x6abfa7:
        R.edi = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 6abfa7: mov edi, dword ptr [esp + 0x14]
        pc = 0x6abfab; continue;
      case 0x6abfab:
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abfab: mov dl, byte ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x16) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 6abfae: mov ax, word ptr [esi + 0x16]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x15) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abfb2: mov cl, byte ptr [esi + 0x15]
        R.push((R.edx >>> 0)); // 6abfb5: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6abfb6: mov dl, byte ptr [esi + 4]
        R.push((R.eax >>> 0)); // 6abfb9: push eax
        R.push((R.ecx >>> 0)); // 6abfba: push ecx
        R.push((R.edx >>> 0)); // 6abfbb: push edx
        R.push((R.ebp >>> 0)); // 6abfbc: push ebp
        R.ecx = ((R.edi >>> 0)) | 0; // 6abfbd: mov ecx, edi
        R.call(0x6ac060, { n: 5, thisEcx: false, calleeClean: true }); // 6abfbf: call 0x6ac060
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6abfc4: mov ecx, dword ptr [edi + 0x14]
        R.push((R.esi >>> 0)); // 6abfc7: push esi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 6abfc8: call 0x68d1f0
        pc = 0x6abfcd; continue;
      case 0x6abfcd:
        R.ecx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 6abfcd: mov ecx, dword ptr [edi + 0x14]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6abfd0: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 6abfd4: inc eax
        R.edx = (((R.m.u16(((R.ecx) | 0) >>> 0)) << 16 >> 16)) | 0; // 6abfd5: movsx edx, word ptr [ecx]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 6abfd8: cmp eax, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 6abfda: mov dword ptr [esp + 0x10], eax
        if (R.cL) { pc = 0x6abf1e; continue; } // 6abfde: jl 0x6abf1e
        pc = 0x6abfe4; continue;
      case 0x6abfe4:
        R.edi = (R.pop()) | 0; // 6abfe4: pop edi
        R.esi = (R.pop()) | 0; // 6abfe5: pop esi
        R.ebp = (R.pop()) | 0; // 6abfe6: pop ebp
        R.ebx = (R.pop()) | 0; // 6abfe7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6abfe8: add esp, 0x208
        return R.ret(0); // 6abfee: ret 
      case 0x6abfef:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 6abfef: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x118) | 0)) | 0; // 6abff3: lea ecx, [esp + 0x118]
        R.push((R.eax >>> 0)); // 6abffa: push eax
        R.push((R.ecx >>> 0)); // 6abffb: push ecx
        R.push(0x0); // 6abffc: push 0
        R.push(0x0); // 6abffe: push 0
        R.push(0x9f18a4); // 6ac000: push 0x9f18a4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 6ac005: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 6ac00a: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 6ac00d: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 6ac011: lea eax, [esp + 0x118]
        R.push(0x57f5); // 6ac018: push 0x57f5
        R.push((R.edx >>> 0)); // 6ac01d: push edx
        R.push((R.eax >>> 0)); // 6ac01e: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 6ac01f: call 0x90d130
        R.push((R.eax >>> 0)); // 6ac024: push eax
        R.push(0x9870e8); // 6ac025: push 0x9870e8
        R.push(0xae24d0); // 6ac02a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 6ac02f: call 0x944c9f
        R.push(0x0); // 6ac034: push 0
        R.push(0xae24d0); // 6ac036: push 0xae24d0
        R.push(0x9870e0); // 6ac03b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 6ac040: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 6ac045: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 6ac048: mov dword ptr [0xb67a34], 0
        pc = 0x6ac052; continue;
      case 0x6ac052:
        R.edi = (R.pop()) | 0; // 6ac052: pop edi
        R.esi = (R.pop()) | 0; // 6ac053: pop esi
        R.ebp = (R.pop()) | 0; // 6ac054: pop ebp
        R.ebx = (R.pop()) | 0; // 6ac055: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 6ac056: add esp, 0x208
        return R.ret(0); // 6ac05c: ret 
      default: throw new Error(`f_6abef0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
