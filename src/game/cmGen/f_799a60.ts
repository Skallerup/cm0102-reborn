// 0x799a60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 684230=262t, 68b100=22tc, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t, 944e46=1, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_799a60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x799a60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x799a60:
        R.eax = (0) | 0; // 799a60: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 799a66: push -1
        R.push(0x95ebde); // 799a68: push 0x95ebde
        R.push((R.eax >>> 0)); // 799a6d: push eax
        /* fs */ // 799a6e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x40c, 32)) | 0; // 799a75: sub esp, 0x40c
        R.push((R.ebx >>> 0)); // 799a7b: push ebx
        R.push((R.esi >>> 0)); // 799a7c: push esi
        R.push((R.edi >>> 0)); // 799a7d: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 799a7e: mov esi, ecx
        R.push(0xc); // 799a80: push 0xc
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 799a82: call 0x944e46
        R.ebx = ((R.eax >>> 0)) | 0; // 799a87: mov ebx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799a89: add esp, 4
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 799a8c: test ebx, ebx
        if (!R.zf) { pc = 0x799ac2; continue; } // 799a8e: jne 0x799ac2
        pc = 0x799a90; continue;
      case 0x799a90:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 799a90: lea eax, [esp + 0x18]
        R.ecx = (((R.esp + 0x218) | 0)) | 0; // 799a94: lea ecx, [esp + 0x218]
        R.push((R.eax >>> 0)); // 799a9b: push eax
        R.push((R.ecx >>> 0)); // 799a9c: push ecx
        R.push((R.ebx >>> 0)); // 799a9d: push ebx
        R.push((R.ebx >>> 0)); // 799a9e: push ebx
        R.push(0xa6a0ec); // 799a9f: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 799aa4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 799aa9: add esp, 0x14
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 799aac: lea edx, [esp + 0x18]
        R.eax = (((R.esp + 0x218) | 0)) | 0; // 799ab0: lea eax, [esp + 0x218]
        R.push(0x331); // 799ab7: push 0x331
        R.push((R.edx >>> 0)); // 799abc: push edx
        pc = 0x799be5; continue; // 799abd: jmp 0x799be5
      case 0x799ac2:
        R.ecx = (0xc) | 0; // 799ac2: mov ecx, 0xc
        R.eax = ((R.ebx >>> 0)) | 0; // 799ac7: mov eax, ebx
        R.ecx = (R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32)) | 0; // 799ac9: sub ecx, ebx
        R.edx = (0x3) | 0; // 799acb: mov edx, 3
        pc = 0x799ad0; continue;
      case 0x799ad0:
        R.edi = (R.m.u32(((R.esi + 0xee) | 0) >>> 0)) | 0; // 799ad0: mov edi, dword ptr [esi + 0xee]
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 799ad6: add eax, 4
        R.edi = (R.add((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 799ad9: add edi, ecx
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 799adb: dec edx
        R.edi = (R.m.u32(((R.edi + R.eax + -0x4) | 0) >>> 0)) | 0; // 799adc: mov edi, dword ptr [edi + eax - 4]
        R.m.w32(((R.eax + -0x4) | 0) >>> 0, (R.edi >>> 0)); // 799ae0: mov dword ptr [eax - 4], edi
        if (!R.zf) { pc = 0x799ad0; continue; } // 799ae3: jne 0x799ad0
        pc = 0x799ae5; continue;
      case 0x799ae5:
        R.edi = (R.m.u32(((R.esp + 0x428) | 0) >>> 0)) | 0; // 799ae5: mov edi, dword ptr [esp + 0x428]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 799aec: mov edx, dword ptr [esi]
        R.push((R.ebp >>> 0)); // 799aee: push ebp
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 799aef: lea eax, [esp + 0x14]
        R.push(0x0); // 799af3: push 0
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 799af5: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 799af9: push eax
        R.push((R.ecx >>> 0)); // 799afa: push ecx
        R.push((R.edi >>> 0)); // 799afb: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 799afc: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x3c) | 0) >>> 0)); // 799afe: call dword ptr [edx + 0x3c]
        R.push(0xee); // 799b01: push 0xee
        R.ebp = ((R.eax >>> 0)) | 0; // 799b06: mov ebp, eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 799b08: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 799b0d: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 799b10: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 799b14: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 799b16: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x799b80; continue; } // 799b21: je 0x799b80
        pc = 0x799b23; continue;
      case 0x799b23:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0xd9) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 799b23: mov dx, word ptr [esi + 0xd9]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x51) | 0) >>> 0)) & 0xff) << 0)) | 0; // 799b2a: mov cl, byte ptr [esi + 0x51]
        R.push(0x2); // 799b2d: push 2
        R.push(0x0); // 799b2f: push 0
        R.push(0xffffffff); // 799b31: push -1
        R.push((R.edx >>> 0)); // 799b33: push edx
        R.edx = (R.m.u32(((R.esp + 0x24) | 0) >>> 0)) | 0; // 799b34: mov edx, dword ptr [esp + 0x24]
        R.push(0x0); // 799b38: push 0
        R.push(0x4); // 799b3a: push 4
        R.push((R.ecx >>> 0)); // 799b3c: push ecx
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 799b3d: mov cx, word ptr [esi + 0x40]
        R.push((R.edx >>> 0)); // 799b41: push edx
        R.push((R.edi >>> 0)); // 799b42: push edi
        R.push((R.ecx >>> 0)); // 799b43: push ecx
        R.edx = (((R.esi + 0xbe) | 0)) | 0; // 799b44: lea edx, [esi + 0xbe]
        R.ecx = (((R.esi + 0xc5) | 0)) | 0; // 799b4a: lea ecx, [esi + 0xc5]
        R.push((R.edx >>> 0)); // 799b50: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 799b51: mov dl, byte ptr [esi + 0xc4]
        R.push((R.ecx >>> 0)); // 799b57: push ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc3) | 0) >>> 0)) & 0xff) << 0)) | 0; // 799b58: mov cl, byte ptr [esi + 0xc3]
        R.push((R.edx >>> 0)); // 799b5e: push edx
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc2) | 0) >>> 0)) & 0xff) << 0)) | 0; // 799b5f: mov dl, byte ptr [esi + 0xc2]
        R.push((R.ecx >>> 0)); // 799b65: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x48) | 0) >>> 0)) | 0; // 799b66: mov ecx, dword ptr [esp + 0x48]
        R.push((R.edx >>> 0)); // 799b6a: push edx
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 799b6b: mov edx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 799b6e: push ecx
        R.push((R.ebp >>> 0)); // 799b6f: push ebp
        R.push((R.edx >>> 0)); // 799b70: push edx
        R.push(0x1); // 799b71: push 1
        R.push((R.ebx >>> 0)); // 799b73: push ebx
        R.push(0x3); // 799b74: push 3
        R.push((R.esi >>> 0)); // 799b76: push esi
        R.ecx = ((R.eax >>> 0)) | 0; // 799b77: mov ecx, eax
        R.call(0x68b100, { n: 22, thisEcx: true, calleeClean: true }); // 799b79: call 0x68b100
        pc = 0x799b82; continue; // 799b7e: jmp 0x799b82
      case 0x799b80:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 799b80: xor eax, eax
        pc = 0x799b82; continue;
      case 0x799b82:
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 799b82: mov ecx, dword ptr [esi + 0xc]
        R.push((R.ebx >>> 0)); // 799b85: push ebx
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, 0xffffffff); // 799b86: mov dword ptr [esp + 0x428], 0xffffffff
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.eax >>> 0)); // 799b91: mov dword ptr [ecx + edi*4], eax
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 799b94: call 0x9452ca
        R.push((R.ebp >>> 0)); // 799b99: push ebp
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 799b9a: call 0x9452ca
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 799b9f: mov edx, dword ptr [esi + 0xc]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 799ba2: add esp, 8
        R.ecx = (R.m.u32(((R.edx + R.edi * 4) | 0) >>> 0)) | 0; // 799ba5: mov ecx, dword ptr [edx + edi*4]
        R.eax = (((R.edx + R.edi * 4) | 0)) | 0; // 799ba8: lea eax, [edx + edi*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 799bab: test ecx, ecx
        R.ebp = (R.pop()) | 0; // 799bad: pop ebp
        if (!R.zf) { pc = 0x799c1d; continue; } // 799bae: jne 0x799c1d
        pc = 0x799bb0; continue;
      case 0x799bb0:
        R.eax = (((R.esp + 0x118) | 0)) | 0; // 799bb0: lea eax, [esp + 0x118]
        R.ecx = (((R.esp + 0x318) | 0)) | 0; // 799bb7: lea ecx, [esp + 0x318]
        R.push((R.eax >>> 0)); // 799bbe: push eax
        R.push((R.ecx >>> 0)); // 799bbf: push ecx
        R.push(0x0); // 799bc0: push 0
        R.push(0x0); // 799bc2: push 0
        R.push(0xa6a0ec); // 799bc4: push 0xa6a0ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 799bc9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 799bce: add esp, 0x14
        R.edx = (((R.esp + 0x118) | 0)) | 0; // 799bd1: lea edx, [esp + 0x118]
        R.eax = (((R.esp + 0x318) | 0)) | 0; // 799bd8: lea eax, [esp + 0x318]
        R.push(0x347); // 799bdf: push 0x347
        R.push((R.edx >>> 0)); // 799be4: push edx
        pc = 0x799be5; continue;
      case 0x799be5:
        R.push((R.eax >>> 0)); // 799be5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 799be6: call 0x90d130
        R.push((R.eax >>> 0)); // 799beb: push eax
        R.push(0x9870e8); // 799bec: push 0x9870e8
        R.push(0xae24d0); // 799bf1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 799bf6: call 0x944c9f
        R.push(0x0); // 799bfb: push 0
        R.push(0xae24d0); // 799bfd: push 0xae24d0
        R.push(0x9870e0); // 799c02: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 799c07: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 799c0c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 799c0f: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 799c19: xor eax, eax
        pc = 0x799c2c; continue; // 799c1b: jmp 0x799c2c
      case 0x799c1d:
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 799c1d: mov dword ptr [esi + 0x30], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 799c20: mov ecx, dword ptr [eax]
        R.call(0x684230, { n: 262, thisEcx: true, calleeClean: false }); // 799c22: call 0x684230
        R.eax = (0x1) | 0; // 799c27: mov eax, 1
        pc = 0x799c2c; continue;
      case 0x799c2c:
        R.ecx = (R.m.u32(((R.esp + 0x418) | 0) >>> 0)) | 0; // 799c2c: mov ecx, dword ptr [esp + 0x418]
        R.edi = (R.pop()) | 0; // 799c33: pop edi
        R.esi = (R.pop()) | 0; // 799c34: pop esi
        R.ebx = (R.pop()) | 0; // 799c35: pop ebx
        /* fs */ // 799c36: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x418, 32)) | 0; // 799c3d: add esp, 0x418
        return R.ret(1); // 799c43: ret 4
      default: throw new Error(`f_799a60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
