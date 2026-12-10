// 0x68a1c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68a1c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68a1c0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68a1c0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 68a1c0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 68a1c6: push ebx
        R.push((R.esi >>> 0)); // 68a1c7: push esi
        R.push((R.edi >>> 0)); // 68a1c8: push edi
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x218) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a1c9: mov di, word ptr [esp + 0x218]
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 68a1d1: xor esi, esi
        R.sub(((R.edi >>> 0) & 0xffff), ((R.esi >>> 0) & 0xffff), 16); // 68a1d3: cmp di, si
        if (R.cL) { pc = 0x68a1de; continue; } // 68a1d6: jl 0x68a1de
        pc = 0x68a1d8; continue;
      case 0x68a1d8:
        R.sub(((R.edi >>> 0) & 0xffff), 0x8, 16); // 68a1d8: cmp di, 8
        if (R.cL) { pc = 0x68a23a; continue; } // 68a1dc: jl 0x68a23a
        pc = 0x68a1de; continue;
      case 0x68a1de:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 68a1de: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 68a1e2: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 68a1e9: push eax
        R.push((R.ecx >>> 0)); // 68a1ea: push ecx
        R.push((R.esi >>> 0)); // 68a1eb: push esi
        R.push((R.esi >>> 0)); // 68a1ec: push esi
        R.push(0x9f15f4); // 68a1ed: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68a1f2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68a1f7: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 68a1fa: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 68a1fe: lea eax, [esp + 0x10c]
        R.push(0x16e2); // 68a205: push 0x16e2
        R.push((R.edx >>> 0)); // 68a20a: push edx
        R.push((R.eax >>> 0)); // 68a20b: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68a20c: call 0x90d130
        R.push((R.eax >>> 0)); // 68a211: push eax
        R.push(0x9870e8); // 68a212: push 0x9870e8
        R.push(0xae24d0); // 68a217: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68a21c: call 0x944c9f
        R.push((R.esi >>> 0)); // 68a221: push esi
        R.push(0xae24d0); // 68a222: push 0xae24d0
        R.push(0x9870e0); // 68a227: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68a22c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68a231: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 68a234: mov dword ptr [0xb67a34], esi
        pc = 0x68a23a; continue;
      case 0x68a23a:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esp + 0x21c) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68a23a: mov ax, word ptr [esp + 0x21c]
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 68a242: cmp ax, 0xffff
        if (R.cL) { pc = 0x68a24e; continue; } // 68a246: jl 0x68a24e
        pc = 0x68a248; continue;
      case 0x68a248:
        R.sub(((R.eax >>> 0) & 0xffff), 0x6, 16); // 68a248: cmp ax, 6
        if (R.cLE) { pc = 0x68a2aa; continue; } // 68a24c: jle 0x68a2aa
        pc = 0x68a24e; continue;
      case 0x68a24e:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 68a24e: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 68a255: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 68a259: push ecx
        R.push((R.edx >>> 0)); // 68a25a: push edx
        R.push((R.esi >>> 0)); // 68a25b: push esi
        R.push((R.esi >>> 0)); // 68a25c: push esi
        R.push(0x9f15f4); // 68a25d: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68a262: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68a267: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 68a26a: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 68a271: lea ecx, [esp + 0xc]
        R.push(0x16e6); // 68a275: push 0x16e6
        R.push((R.eax >>> 0)); // 68a27a: push eax
        R.push((R.ecx >>> 0)); // 68a27b: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68a27c: call 0x90d130
        R.push((R.eax >>> 0)); // 68a281: push eax
        R.push(0x9870e8); // 68a282: push 0x9870e8
        R.push(0xae24d0); // 68a287: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68a28c: call 0x944c9f
        R.push((R.esi >>> 0)); // 68a291: push esi
        R.push(0xae24d0); // 68a292: push 0xae24d0
        R.push(0x9870e0); // 68a297: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68a29c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68a2a1: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 68a2a4: mov dword ptr [0xb67a34], esi
        pc = 0x68a2aa; continue;
      case 0x68a2aa:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x220) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a2aa: mov al, byte ptr [esp + 0x220]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 68a2b1: cmp al, 0xff
        if (R.cL) { pc = 0x68a2b9; continue; } // 68a2b3: jl 0x68a2b9
        pc = 0x68a2b5; continue;
      case 0x68a2b5:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 68a2b5: cmp al, 3
        if (R.cL) { pc = 0x68a315; continue; } // 68a2b7: jl 0x68a315
        pc = 0x68a2b9; continue;
      case 0x68a2b9:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 68a2b9: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 68a2c0: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 68a2c4: push edx
        R.push((R.eax >>> 0)); // 68a2c5: push eax
        R.push((R.esi >>> 0)); // 68a2c6: push esi
        R.push((R.esi >>> 0)); // 68a2c7: push esi
        R.push(0x9f15f4); // 68a2c8: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68a2cd: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68a2d2: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 68a2d5: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 68a2dc: lea edx, [esp + 0xc]
        R.push(0x16ea); // 68a2e0: push 0x16ea
        R.push((R.ecx >>> 0)); // 68a2e5: push ecx
        R.push((R.edx >>> 0)); // 68a2e6: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68a2e7: call 0x90d130
        R.push((R.eax >>> 0)); // 68a2ec: push eax
        R.push(0x9870e8); // 68a2ed: push 0x9870e8
        R.push(0xae24d0); // 68a2f2: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68a2f7: call 0x944c9f
        R.push((R.esi >>> 0)); // 68a2fc: push esi
        R.push(0xae24d0); // 68a2fd: push 0xae24d0
        R.push(0x9870e0); // 68a302: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68a307: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68a30c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 68a30f: mov dword ptr [0xb67a34], esi
        pc = 0x68a315; continue;
      case 0x68a315:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a315: mov bl, byte ptr [esp + 0x224]
        R.sub(((R.ebx >>> 0) & 0xff), 0xff, 8); // 68a31c: cmp bl, 0xff
        if (R.cL) { pc = 0x68a326; continue; } // 68a31f: jl 0x68a326
        pc = 0x68a321; continue;
      case 0x68a321:
        R.sub(((R.ebx >>> 0) & 0xff), 0x4, 8); // 68a321: cmp bl, 4
        if (R.cLE) { pc = 0x68a382; continue; } // 68a324: jle 0x68a382
        pc = 0x68a326; continue;
      case 0x68a326:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 68a326: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 68a32d: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 68a331: push eax
        R.push((R.ecx >>> 0)); // 68a332: push ecx
        R.push((R.esi >>> 0)); // 68a333: push esi
        R.push((R.esi >>> 0)); // 68a334: push esi
        R.push(0x9f15f4); // 68a335: push 0x9f15f4
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 68a33a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 68a33f: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 68a342: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 68a349: lea eax, [esp + 0xc]
        R.push(0x16ee); // 68a34d: push 0x16ee
        R.push((R.edx >>> 0)); // 68a352: push edx
        R.push((R.eax >>> 0)); // 68a353: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 68a354: call 0x90d130
        R.push((R.eax >>> 0)); // 68a359: push eax
        R.push(0x9870e8); // 68a35a: push 0x9870e8
        R.push(0xae24d0); // 68a35f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 68a364: call 0x944c9f
        R.push((R.esi >>> 0)); // 68a369: push esi
        R.push(0xae24d0); // 68a36a: push 0xae24d0
        R.push(0x9870e0); // 68a36f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 68a374: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 68a379: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 68a37c: mov dword ptr [0xb67a34], esi
        pc = 0x68a382; continue;
      case 0x68a382:
        R.eax = (((R.m.u16(((R.esp + 0x214) | 0) >>> 0)) << 16 >> 16)) | 0; // 68a382: movsx eax, word ptr [esp + 0x214]
        R.ecx = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 68a38a: mov ecx, dword ptr [esp + 0x210]
        R.edx = ((R.eax >>> 0)) | 0; // 68a391: mov edx, eax
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 68a393: shl edx, 6
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a396: add edx, ecx
        R.ecx = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 68a398: movsx ecx, di
        R.edi = (R.pop()) | 0; // 68a39b: pop edi
        R.esi = (((R.ecx * 8) | 0)) | 0; // 68a39c: lea esi, [ecx*8]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 68a3a3: sub esi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x218) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a3a5: mov cl, byte ptr [esp + 0x218]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 68a3ac: add edx, eax
        R.eax = (((R.esi + R.edx) | 0)) | 0; // 68a3ae: lea eax, [esi + edx]
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esp + 0x21c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 68a3b1: mov dl, byte ptr [esp + 0x21c]
        R.esi = (R.pop()) | 0; // 68a3b8: pop esi
        R.m.w8(((R.eax + 0x9) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 68a3b9: mov byte ptr [eax + 9], cl
        R.ecx = (R.m.u32(((R.esp + 0x220) | 0) >>> 0)) | 0; // 68a3bc: mov ecx, dword ptr [esp + 0x220]
        R.m.w8(((R.eax + 0xa) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 68a3c3: mov byte ptr [eax + 0xa], dl
        R.m.w8(((R.eax + 0xb) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 68a3c6: mov byte ptr [eax + 0xb], bl
        R.m.w32(((R.eax + 0x5) | 0) >>> 0, (R.ecx >>> 0)); // 68a3c9: mov dword ptr [eax + 5], ecx
        R.ebx = (R.pop()) | 0; // 68a3cc: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 68a3cd: add esp, 0x200
        return R.ret(0); // 68a3d3: ret 
      default: throw new Error(`f_68a1c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
