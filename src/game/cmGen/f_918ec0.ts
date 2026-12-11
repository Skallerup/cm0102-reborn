// 0x918ec0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 918dd0=1tc, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_918ec0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x918ec0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x918ec0:
        R.esp = (R.sub((R.esp >>> 0), 0x224, 32)) | 0; // 918ec0: sub esp, 0x224
        R.push((R.ebx >>> 0)); // 918ec6: push ebx
        R.push((R.ebp >>> 0)); // 918ec7: push ebp
        R.push((R.esi >>> 0)); // 918ec8: push esi
        R.push((R.edi >>> 0)); // 918ec9: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 918eca: mov edi, ecx
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x0); // 918ecc: mov byte ptr [esp + 0x20], 0
        R.ecx = ((R.ecx & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 918ed1: mov cl, 6
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x0); // 918ed3: mov byte ptr [esp + 0x21], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.edi + 0xff) | 0) >>> 0)) & 0xff) << 0)) | 0; // 918ed8: mov bl, byte ptr [edi + 0xff]
        R.m.w8(((R.esp + 0x22) | 0) >>> 0, 0x0); // 918ede: mov byte ptr [esp + 0x22], 0
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x2, 8)) & 0xff) << 0)) | 0; // 918ee3: add bl, 2
        R.m.w8(((R.esp + 0x23) | 0) >>> 0, 0x0); // 918ee6: mov byte ptr [esp + 0x23], 0
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 918eeb: mov al, bl
        R.m.w8(((R.esp + 0x12) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 918eed: mov byte ptr [esp + 0x12], bl
        { const p = ((R.eax << 24) >> 24) * ((((R.ecx >>> 0) & 0xff)) << 24 >> 24); R.eax = ((R.eax & 0xffff0000) | (p & 0xffff)) | 0; R.cf = R.of = ((p << 24) >> 24) !== p; } // 918ef1: imul cl
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 918ef3: movsx edx, al
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 918ef6: shl edx, 2
        R.push((R.edx >>> 0)); // 918ef9: push edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x0); // 918efa: mov byte ptr [esp + 0x28], 0
        R.m.w8(((R.esp + 0x29) | 0) >>> 0, 0x0); // 918eff: mov byte ptr [esp + 0x29], 0
        R.m.w8(((R.esp + 0x2a) | 0) >>> 0, 0x0); // 918f04: mov byte ptr [esp + 0x2a], 0
        R.m.w8(((R.esp + 0x2b) | 0) >>> 0, 0x0); // 918f09: mov byte ptr [esp + 0x2b], 0
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, 0x0); // 918f0e: mov byte ptr [esp + 0x2c], 0
        R.m.w8(((R.esp + 0x2d) | 0) >>> 0, 0x0); // 918f13: mov byte ptr [esp + 0x2d], 0
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x0); // 918f18: mov byte ptr [esp + 0x18], 0
        R.m.w8(((R.esp + 0x19) | 0) >>> 0, 0x1); // 918f1d: mov byte ptr [esp + 0x19], 1
        R.m.w8(((R.esp + 0x1a) | 0) >>> 0, 0x2); // 918f22: mov byte ptr [esp + 0x1a], 2
        R.m.w8(((R.esp + 0x1b) | 0) >>> 0, 0x3); // 918f27: mov byte ptr [esp + 0x1b], 3
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0x4); // 918f2c: mov byte ptr [esp + 0x1c], 4
        R.m.w8(((R.esp + 0x1d) | 0) >>> 0, 0x5); // 918f31: mov byte ptr [esp + 0x1d], 5
        R.m.w8(((R.esp + 0x1e) | 0) >>> 0, 0x6); // 918f36: mov byte ptr [esp + 0x1e], 6
        R.m.w8(((R.esp + 0x1f) | 0) >>> 0, 0x7); // 918f3b: mov byte ptr [esp + 0x1f], 7
        R.m.w8(((R.esp + 0x20) | 0) >>> 0, 0x8); // 918f40: mov byte ptr [esp + 0x20], 8
        R.m.w8(((R.esp + 0x21) | 0) >>> 0, 0x9); // 918f45: mov byte ptr [esp + 0x21], 9
        R.m.w8(((R.esp + 0x15) | 0) >>> 0, 0x0); // 918f4a: mov byte ptr [esp + 0x15], 0
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 918f4f: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 918f54: add esp, 4
        R.m.w32(((R.edi + 0xf7) | 0) >>> 0, (R.eax >>> 0)); // 918f57: mov dword ptr [edi + 0xf7], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 918f5d: test eax, eax
        if (!R.zf) { pc = 0x918fcf; continue; } // 918f5f: jne 0x918fcf
        pc = 0x918f61; continue;
      case 0x918f61:
        R.eax = (((R.esp + 0x34) | 0)) | 0; // 918f61: lea eax, [esp + 0x34]
        R.ecx = (((R.esp + 0x134) | 0)) | 0; // 918f65: lea ecx, [esp + 0x134]
        R.push((R.eax >>> 0)); // 918f6c: push eax
        R.push((R.ecx >>> 0)); // 918f6d: push ecx
        R.push(0x0); // 918f6e: push 0
        R.push(0x0); // 918f70: push 0
        R.push(0xad4a6c); // 918f72: push 0xad4a6c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 918f77: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 918f7c: add esp, 0x14
        R.edx = (((R.esp + 0x34) | 0)) | 0; // 918f7f: lea edx, [esp + 0x34]
        R.eax = (((R.esp + 0x134) | 0)) | 0; // 918f83: lea eax, [esp + 0x134]
        R.push(0x27b); // 918f8a: push 0x27b
        R.push((R.edx >>> 0)); // 918f8f: push edx
        R.push((R.eax >>> 0)); // 918f90: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 918f91: call 0x90d130
        R.push((R.eax >>> 0)); // 918f96: push eax
        R.push(0x9870e8); // 918f97: push 0x9870e8
        R.push(0xae24d0); // 918f9c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 918fa1: call 0x944c9f
        R.push(0x0); // 918fa6: push 0
        R.push(0xae24d0); // 918fa8: push 0xae24d0
        R.push(0x9870e0); // 918fad: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 918fb2: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 918fb7: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 918fba: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 918fc4: pop edi
        R.esi = (R.pop()) | 0; // 918fc5: pop esi
        R.ebp = (R.pop()) | 0; // 918fc6: pop ebp
        R.ebx = (R.pop()) | 0; // 918fc7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 918fc8: add esp, 0x224
        return R.ret(0); // 918fce: ret 
      case 0x918fcf:
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, 0x0); // 918fcf: mov byte ptr [esp + 0x13], 0
        pc = 0x918fda; continue; // 918fd4: jmp 0x918fda
      case 0x918fd6:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 918fd6: mov bl, byte ptr [esp + 0x12]
        pc = 0x918fda; continue;
      case 0x918fda:
        R.ecx = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 918fda: movsx ecx, byte ptr [esp + 0x11]
        R.sub((R.ecx >>> 0), R.m.u32(((R.edi + 0xf2) | 0) >>> 0), 32); // 918fdf: cmp ecx, dword ptr [edi + 0xf2]
        if (!R.cL) { pc = 0x9190c5; continue; } // 918fe5: jge 0x9190c5
        pc = 0x918feb; continue;
      case 0x918feb:
        R.esi = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 918feb: movsx esi, bl
        R.ebp = (0x14) | 0; // 918fee: mov ebp, 0x14
        pc = 0x918ff3; continue;
      case 0x918ff3:
        R.push((R.esi >>> 0)); // 918ff3: push esi
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 918ff4: call 0x90cfc0
        R.push((R.esi >>> 0)); // 918ff9: push esi
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 918ffa: mov bl, al
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 918ffc: call 0x90cfc0
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 919001: movsx eax, al
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 919004: movsx edx, bl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.eax + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 919007: mov bl, byte ptr [esp + eax + 0x1c]
        R.eax = (((R.esp + R.eax + 0x1c) | 0)) | 0; // 91900b: lea eax, [esp + eax + 0x1c]
        R.ecx = (((R.esp + R.edx + 0x1c) | 0)) | 0; // 91900f: lea ecx, [esp + edx + 0x1c]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 919013: add esp, 8
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 919016: dec ebp
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 919017: mov dl, byte ptr [ecx]
        R.m.w8(((R.ecx) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 919019: mov byte ptr [ecx], bl
        R.m.w8(((R.eax) | 0) >>> 0, ((R.edx >>> 0) & 0xff)); // 91901b: mov byte ptr [eax], dl
        if (!R.zf) { pc = 0x918ff3; continue; } // 91901d: jne 0x918ff3
        pc = 0x91901f; continue;
      case 0x91901f:
        R.eax = ((R.eax & 0xffff0000) | (((((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 91901f: movsx ax, byte ptr [esp + 0x12]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 919025: xor ecx, ecx
        R.m.w16(((R.esp + 0x2a) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 919027: mov word ptr [esp + 0x2a], ax
        R.logic(((R.eax >>> 0) & 0xffff) & ((R.eax >>> 0) & 0xffff), 16); // 91902c: test ax, ax
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 91902f: mov dword ptr [esp + 0x2c], ecx
        if (R.cLE) { pc = 0x9190b3; continue; } // 919033: jle 0x9190b3
        pc = 0x919035; continue;
      case 0x919035:
        R.eax = (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) << 24 >> 24)) | 0; // 919035: movsx eax, byte ptr [esp + 0x11]
        R.edx = (R.m.u32(((R.edi + 0xf2) | 0) >>> 0)) | 0; // 91903a: mov edx, dword ptr [edi + 0xf2]
        R.m.w32(((R.esp + 0x30) | 0) >>> 0, (R.eax >>> 0)); // 919040: mov dword ptr [esp + 0x30], eax
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 919044: cmp eax, edx
        if (!R.cL) { pc = 0x9190b3; continue; } // 919046: jge 0x9190b3
        pc = 0x919048; continue;
      case 0x919048:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 919048: movsx ecx, cx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.ecx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91904b: mov al, byte ptr [esp + ecx + 0x14]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x12) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91904f: mov cl, byte ptr [esp + 0x12]
        R.sub(((R.eax >>> 0) & 0xff), ((R.ecx >>> 0) & 0xff), 8); // 919053: cmp al, cl
        if (!R.cL) { pc = 0x9190a3; continue; } // 919055: jge 0x9190a3
        pc = 0x919057; continue;
      case 0x919057:
        R.esi = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 919057: movsx esi, al
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + R.esi + 0x20) | 0) >>> 0)) & 0xff) << 0)) | 0; // 91905a: mov bl, byte ptr [esp + esi + 0x20]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), -1, 8)) & 0xff) << 0)) | 0; // 91905e: dec al
        R.ebp = (((R.esp + R.esi + 0x20) | 0)) | 0; // 919060: lea ebp, [esp + esi + 0x20]
        R.push((R.eax >>> 0)); // 919064: push eax
        R.ecx = ((R.edi >>> 0)) | 0; // 919065: mov ecx, edi
        R.call(0x918dd0, { n: 1, thisEcx: true, calleeClean: true }); // 919067: call 0x918dd0
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 91906c: movsx dx, bl
        R.sub(((R.edx >>> 0) & 0xffff), ((R.eax >>> 0) & 0xffff), 16); // 919070: cmp dx, ax
        if (!R.cL) { pc = 0x9190a3; continue; } // 919073: jge 0x9190a3
        pc = 0x919075; continue;
      case 0x919075:
        R.eax = (R.m.u32(((R.edi + 0xee) | 0) >>> 0)) | 0; // 919075: mov eax, dword ptr [edi + 0xee]
        R.ecx = (((R.esi + R.esi * 2) | 0)) | 0; // 91907b: lea ecx, [esi + esi*2]
        R.esi = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 91907e: mov esi, dword ptr [esp + 0x30]
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 919082: movsx edx, bl
        R.eax = (R.m.u32(((R.eax + R.esi * 4) | 0) >>> 0)) | 0; // 919085: mov eax, dword ptr [eax + esi*4]
        R.ecx = (((R.edx + R.ecx * 2) | 0)) | 0; // 919088: lea ecx, [edx + ecx*2]
        R.edx = (R.m.u32(((R.edi + 0xf7) | 0) >>> 0)) | 0; // 91908b: mov edx, dword ptr [edi + 0xf7]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 919091: mov dword ptr [edx + ecx*4], eax
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x11) | 0) >>> 0)) & 0xff) << 0)) | 0; // 919094: mov cl, byte ptr [esp + 0x11]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 919098: inc cl
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 91909a: inc bl
        R.m.w8(((R.esp + 0x11) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 91909c: mov byte ptr [esp + 0x11], cl
        R.m.w8(((R.ebp) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 9190a0: mov byte ptr [ebp], bl
        pc = 0x9190a3; continue;
      case 0x9190a3:
        R.ecx = (R.m.u32(((R.esp + 0x2c) | 0) >>> 0)) | 0; // 9190a3: mov ecx, dword ptr [esp + 0x2c]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 9190a7: inc ecx
        R.sub(((R.ecx >>> 0) & 0xffff), R.m.u16(((R.esp + 0x2a) | 0) >>> 0), 16); // 9190a8: cmp cx, word ptr [esp + 0x2a]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, (R.ecx >>> 0)); // 9190ad: mov dword ptr [esp + 0x2c], ecx
        if (R.cL) { pc = 0x919035; continue; } // 9190b1: jl 0x919035
        pc = 0x9190b3; continue;
      case 0x9190b3:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x13) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9190b3: mov al, byte ptr [esp + 0x13]
        R.eax = ((R.eax & 0xffffff00) | (((R.incdec(((R.eax >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 9190b7: inc al
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 9190b9: cmp al, 6
        R.m.w8(((R.esp + 0x13) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 9190bb: mov byte ptr [esp + 0x13], al
        if (R.cL) { pc = 0x918fd6; continue; } // 9190bf: jl 0x918fd6
        pc = 0x9190c5; continue;
      case 0x9190c5:
        R.edi = (R.pop()) | 0; // 9190c5: pop edi
        R.esi = (R.pop()) | 0; // 9190c6: pop esi
        R.ebp = (R.pop()) | 0; // 9190c7: pop ebp
        R.ebx = (R.pop()) | 0; // 9190c8: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x224, 32)) | 0; // 9190c9: add esp, 0x224
        return R.ret(0); // 9190cf: ret 
      default: throw new Error(`f_918ec0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
