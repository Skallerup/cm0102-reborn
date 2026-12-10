// 0x55f990 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 403200=1tc, 5e8290=9, 5ee150=21tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55f990(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55f990;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55f990:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 55f990: sub esp, 0x200
        R.push((R.esi >>> 0)); // 55f996: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 55f997: mov esi, ecx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55f999: mov dx, word ptr [esi + 0x12e9a0]
        R.sub(((R.edx >>> 0) & 0xffff), 0x4af, 16); // 55f9a0: cmp dx, 0x4af
        if (R.cL) { pc = 0x55f9bf; continue; } // 55f9a5: jl 0x55f9bf
        pc = 0x55f9a7; continue;
      case 0x55f9a7:
        R.m.w32(((R.esi + 0x12f549) | 0) >>> 0, 0x1); // 55f9a7: mov dword ptr [esi + 0x12f549], 1
        R.eax = ((R.eax & 0xffff0000) | (((R.logic(((R.eax >>> 0) & 0xffff) | 0xffff, 16)) & 0xffff) << 0)) | 0; // 55f9b1: or ax, 0xffff
        R.esi = (R.pop()) | 0; // 55f9b5: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 55f9b6: add esp, 0x200
        return R.ret(18); // 55f9bc: ret 0x48
      case 0x55f9bf:
        R.ecx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55f9bf: movsx ecx, dx
        R.eax = ((R.ecx >>> 0)) | 0; // 55f9c2: mov eax, ecx
        R.push((R.edi >>> 0)); // 55f9c4: push edi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55f9c5: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55f9c8: add eax, ecx
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 55f9ca: inc edx
        R.ecx = (0x63) | 0; // 55f9cb: mov ecx, 0x63
        R.m.w16(((R.esi + 0x12e9a0) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 55f9d0: mov word ptr [esi + 0x12e9a0], dx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 55f9d7: lea eax, [eax + eax*2]
        R.edx = (R.m.u32(((R.esp + 0x248) | 0) >>> 0)) | 0; // 55f9da: mov edx, dword ptr [esp + 0x248]
        R.edi = (((R.esi + R.eax * 4 + 0xba95e) | 0)) | 0; // 55f9e1: lea edi, [esi + eax*4 + 0xba95e]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55f9e8: xor eax, eax
        R.str('rep stosd'); // 55f9ea: rep stosd dword ptr es:[edi], eax
        R.edi = (R.m.u32(((R.esp + 0x250) | 0) >>> 0)) | 0; // 55f9ec: mov edi, dword ptr [esp + 0x250]
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55f9f3: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edi >>> 0)); // 55f9fa: push edi
        R.push((R.ecx >>> 0)); // 55f9fb: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55f9fc: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa03: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa04: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa0b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa0c: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa13: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa14: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa1b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa1c: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa23: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa24: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa2b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa2c: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa33: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa34: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa3b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa3c: mov ecx, dword ptr [esp + 0x24c]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fa43: mov ax, word ptr [esi + 0x12e9a0]
        R.push((R.edx >>> 0)); // 55fa4a: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa4b: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa52: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa53: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa5a: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa5b: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa62: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa63: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa6a: push edx
        R.edx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa6b: mov edx, dword ptr [esp + 0x24c]
        R.push((R.ecx >>> 0)); // 55fa72: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x24c) | 0) >>> 0)) | 0; // 55fa73: mov ecx, dword ptr [esp + 0x24c]
        R.push((R.edx >>> 0)); // 55fa7a: push edx
        R.push((R.ecx >>> 0)); // 55fa7b: push ecx
        R.edx = (((R.eax + -0x1) | 0)) | 0; // 55fa7c: lea edx, [eax - 1]
        R.ecx = (((R.esi + 0xba95e) | 0)) | 0; // 55fa7f: lea ecx, [esi + 0xba95e]
        R.push((R.edx >>> 0)); // 55fa85: push edx
        R.push((R.ecx >>> 0)); // 55fa86: push ecx
        R.ecx = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55fa87: movsx ecx, ax
        R.eax = ((R.ecx >>> 0)) | 0; // 55fa8a: mov eax, ecx
        R.edx = (((R.esi + 0x4) | 0)) | 0; // 55fa8c: lea edx, [esi + 4]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 55fa8f: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 55fa92: add eax, ecx
        R.push((R.edx >>> 0)); // 55fa94: push edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 55fa95: lea eax, [eax + eax*2]
        R.ecx = (((R.esi + R.eax * 4 + 0xba7d2) | 0)) | 0; // 55fa98: lea ecx, [esi + eax*4 + 0xba7d2]
        R.call(0x5ee150, { n: 21, thisEcx: true, calleeClean: true }); // 55fa9f: call 0x5ee150
        R.sub(((R.edi >>> 0) & 0xffff), 0xffff, 16); // 55faa4: cmp di, -1
        if (R.zf) { pc = 0x55fae2; continue; } // 55faa8: je 0x55fae2
        pc = 0x55faaa; continue;
      case 0x55faaa:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55faaa: mov cx, word ptr [esi + 0x12e9a0]
        R.eax = (((((R.edi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55fab1: movsx eax, di
        R.ecx = ((R.ecx & 0xffff0000) | (((R.incdec(((R.ecx >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 55fab4: dec cx
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 55fab6: lea edx, [eax + eax*2]
        R.push((R.ecx >>> 0)); // 55fab9: push ecx
        R.edx = (R.shl((R.edx >>> 0), 0x6, 32)) | 0; // 55faba: shl edx, 6
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 55fabd: sub edx, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 55fabf: mov ecx, esi
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 55fac1: shl edx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 55fac4: add ecx, edx
        R.ecx = (((R.eax + R.ecx + 0x4) | 0)) | 0; // 55fac6: lea ecx, [eax + ecx + 4]
        R.call(0x403200, { n: 1, thisEcx: true, calleeClean: true }); // 55faca: call 0x403200
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55facf: mov ax, word ptr [esi + 0x12e9a0]
        R.edi = (R.pop()) | 0; // 55fad6: pop edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 55fad7: dec eax
        R.esi = (R.pop()) | 0; // 55fad8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 55fad9: add esp, 0x200
        return R.ret(18); // 55fadf: ret 0x48
      case 0x55fae2:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fae2: mov ax, word ptr [esi + 0x12e9a0]
        R.eax = ((R.eax & 0xffff0000) | (((R.incdec(((R.eax >>> 0) & 0xffff), -1, 16)) & 0xffff) << 0)) | 0; // 55fae9: dec ax
        R.sub(((R.eax >>> 0) & 0xffff), 0xffff, 16); // 55faeb: cmp ax, 0xffff
        if (R.zf) { pc = 0x55fb8b; continue; } // 55faef: je 0x55fb8b
        pc = 0x55faf5; continue;
      case 0x55faf5:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x12f4f8) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55faf5: mov cx, word ptr [esi + 0x12f4f8]
        R.sub(((R.ecx >>> 0) & 0xffff), 0x4b0, 16); // 55fafc: cmp cx, 0x4b0
        if (R.cL) { pc = 0x55fb79; continue; } // 55fb01: jl 0x55fb79
        pc = 0x55fb03; continue;
      case 0x55fb03:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 55fb03: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 55fb07: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 55fb0e: push edx
        R.push((R.eax >>> 0)); // 55fb0f: push eax
        R.push(0x0); // 55fb10: push 0
        R.push(0x0); // 55fb12: push 0
        R.push(0x9c36ec); // 55fb14: push 0x9c36ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 55fb19: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55fb1e: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 55fb21: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 55fb25: lea edx, [esp + 0x108]
        R.push(0x2ea); // 55fb2c: push 0x2ea
        R.push((R.ecx >>> 0)); // 55fb31: push ecx
        R.push((R.edx >>> 0)); // 55fb32: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 55fb33: call 0x90d130
        R.push((R.eax >>> 0)); // 55fb38: push eax
        R.push(0x9870e8); // 55fb39: push 0x9870e8
        R.push(0xae24d0); // 55fb3e: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 55fb43: call 0x944c9f
        R.push(0x0); // 55fb48: push 0
        R.push(0xae24d0); // 55fb4a: push 0xae24d0
        R.push(0x9870e0); // 55fb4f: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 55fb54: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 55fb59: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 55fb5c: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fb66: mov ax, word ptr [esi + 0x12e9a0]
        R.edi = (R.pop()) | 0; // 55fb6d: pop edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 55fb6e: dec eax
        R.esi = (R.pop()) | 0; // 55fb6f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 55fb70: add esp, 0x200
        return R.ret(18); // 55fb76: ret 0x48
      case 0x55fb79:
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 55fb79: movsx ecx, cx
        R.m.w16(((R.esi + R.ecx * 2 + 0x12eb96) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 55fb7c: mov word ptr [esi + ecx*2 + 0x12eb96], ax
        R.m.w16(((R.esi + 0x12f4f8) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x12f4f8) | 0) >>> 0), 1, 16)); // 55fb84: inc word ptr [esi + 0x12f4f8]
        pc = 0x55fb8b; continue;
      case 0x55fb8b:
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.esi + 0x12e9a0) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 55fb8b: mov ax, word ptr [esi + 0x12e9a0]
        R.edi = (R.pop()) | 0; // 55fb92: pop edi
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 55fb93: dec eax
        R.esi = (R.pop()) | 0; // 55fb94: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 55fb95: add esp, 0x200
        return R.ret(18); // 55fb9b: ret 0x48
      default: throw new Error(`f_55f990: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
