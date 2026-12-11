// 0x830ac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 401000=2tc, 40e860=2tc, 549f70=4tc, 57a890=2tc, 57ce10=2tc, 58b310=2tc, 5e0660=2tc, 5e8290=6, 66f4e0=0, 7988b0=2tc, 79f530=2tc, 90d130=0, 944c9f=7, 944cf1=1, 944cff=5t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_830ac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x830ac0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x830ac0:
        R.eax = (0) | 0; // 830ac0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 830ac6: push -1
        R.push(0x961900); // 830ac8: push 0x961900
        R.push((R.eax >>> 0)); // 830acd: push eax
        /* fs */ // 830ace: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x410, 32)) | 0; // 830ad5: sub esp, 0x410
        R.push((R.esi >>> 0)); // 830adb: push esi
        R.esi = (R.m.u32(((R.esp + 0x424) | 0) >>> 0)) | 0; // 830adc: mov esi, dword ptr [esp + 0x424]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 830ae3: test esi, esi
        if (!R.zf) { pc = 0x830b5b; continue; } // 830ae5: jne 0x830b5b
        pc = 0x830ae7; continue;
      case 0x830ae7:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 830ae7: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x214) | 0)) | 0; // 830aeb: lea ecx, [esp + 0x214]
        R.push((R.eax >>> 0)); // 830af2: push eax
        R.push((R.ecx >>> 0)); // 830af3: push ecx
        R.push((R.esi >>> 0)); // 830af4: push esi
        R.push((R.esi >>> 0)); // 830af5: push esi
        R.push(0xa801dc); // 830af6: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 830afb: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 830b00: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 830b03: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x214) | 0)) | 0; // 830b07: lea eax, [esp + 0x214]
        R.push(0x2f22); // 830b0e: push 0x2f22
        R.push((R.edx >>> 0)); // 830b13: push edx
        R.push((R.eax >>> 0)); // 830b14: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 830b15: call 0x90d130
        R.push((R.eax >>> 0)); // 830b1a: push eax
        R.push(0x9870e8); // 830b1b: push 0x9870e8
        R.push(0xae24d0); // 830b20: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 830b25: call 0x944c9f
        R.push((R.esi >>> 0)); // 830b2a: push esi
        R.push(0xae24d0); // 830b2b: push 0xae24d0
        R.push(0x9870e0); // 830b30: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 830b35: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 830b3a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 830b3d: mov dword ptr [0xb67a34], esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830b43: xor eax, eax
        R.esi = (R.pop()) | 0; // 830b45: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 830b46: mov ecx, dword ptr [esp + 0x410]
        /* fs */ // 830b4d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 830b54: add esp, 0x41c
        return R.ret(0); // 830b5a: ret 
      case 0x830b5b:
        R.ecx = (0x1) | 0; // 830b5b: mov ecx, 1
        R.eax = (0x5) | 0; // 830b60: mov eax, 5
        R.m.w16(((R.esi + 0x32) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 830b65: mov word ptr [esi + 0x32], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830b69: mov dx, word ptr [0xae2c92]
        R.m.w16(((R.esi + 0x35) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830b70: mov word ptr [esi + 0x35], dx
        R.m.w8(((R.esi + 0x34) | 0) >>> 0, 0x6); // 830b74: mov byte ptr [esi + 0x34], 6
        R.m.w16(((R.esi + 0x37) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 830b78: mov word ptr [esi + 0x37], ax
        R.m.w16(((R.esi + 0x41) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 830b7c: mov word ptr [esi + 0x41], cx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830b80: mov dx, word ptr [0xae2c92]
        R.push((R.ecx >>> 0)); // 830b87: push ecx
        R.push(0x20); // 830b88: push 0x20
        R.m.w16(((R.esi + 0x44) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830b8a: mov word ptr [esi + 0x44], dx
        R.m.w8(((R.esi + 0x43) | 0) >>> 0, 0x6); // 830b8e: mov byte ptr [esi + 0x43], 6
        R.m.w16(((R.esi + 0x46) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 830b92: mov word ptr [esi + 0x46], ax
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, 0x8); // 830b96: mov dword ptr [esi + 0xc], 8
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 830b9d: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 830ba2: add esp, 8
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830ba5: mov dword ptr [esi + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830ba8: test eax, eax
        if (!R.zf) { pc = 0x830c55; continue; } // 830baa: jne 0x830c55
        pc = 0x830bb0; continue;
      case 0x830bb0:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 830bb0: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x314) | 0)) | 0; // 830bb7: lea ecx, [esp + 0x314]
        R.push((R.eax >>> 0)); // 830bbe: push eax
        R.push((R.ecx >>> 0)); // 830bbf: push ecx
        R.push(0x0); // 830bc0: push 0
        R.push(0x0); // 830bc2: push 0
        R.push(0xa801dc); // 830bc4: push 0xa801dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 830bc9: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 830bce: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 830bd1: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x314) | 0)) | 0; // 830bd8: lea eax, [esp + 0x314]
        R.push(0xa81d3c); // 830bdf: push 0xa81d3c
        R.push(0x2f3e); // 830be4: push 0x2f3e
        R.push((R.edx >>> 0)); // 830be9: push edx
        R.push((R.eax >>> 0)); // 830bea: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 830beb: call 0x90d130
        R.push((R.eax >>> 0)); // 830bf0: push eax
        R.push(0x9a8120); // 830bf1: push 0x9a8120
        R.push(0xae24d0); // 830bf6: push 0xae24d0
        R.call(0x944c9f, { n: 7, thisEcx: false, calleeClean: false }); // 830bfb: call 0x944c9f
        R.esp = (R.add((R.esp >>> 0), 0x1c, 32)) | 0; // 830c00: add esp, 0x1c
        R.push(0x9a8108); // 830c03: push 0x9a8108
        R.push(0xae28bc); // 830c08: push 0xae28bc
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 830c0d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 830c12: add esp, 8
        R.push(0xae24d0); // 830c15: push 0xae24d0
        R.push(0x9a7ff8); // 830c1a: push 0x9a7ff8
        R.push(0xae26c4); // 830c1f: push 0xae26c4
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 830c24: call 0x66f4e0
        R.push(0x0); // 830c29: push 0
        R.push(0xae26c4); // 830c2b: push 0xae26c4
        R.push(0xae28bc); // 830c30: push 0xae28bc
        R.call(0x5e8290, { n: 6, thisEcx: false, calleeClean: false }); // 830c35: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 830c3a: add esp, 0x18
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830c3d: xor eax, eax
        R.esi = (R.pop()) | 0; // 830c3f: pop esi
        R.ecx = (R.m.u32(((R.esp + 0x410) | 0) >>> 0)) | 0; // 830c40: mov ecx, dword ptr [esp + 0x410]
        /* fs */ // 830c47: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 830c4e: add esp, 0x41c
        return R.ret(0); // 830c54: ret 
      case 0x830c55:
        R.push((R.ebp >>> 0)); // 830c55: push ebp
        R.push((R.edi >>> 0)); // 830c56: push edi
        R.push(0xf6); // 830c57: push 0xf6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830c5c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830c61: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830c64: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830c68: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x0); // 830c6a: mov dword ptr [esp + 0x424], 0
        if (R.zf) { pc = 0x830cab; continue; } // 830c75: je 0x830cab
        pc = 0x830c77; continue;
      case 0x830c77:
        R.edx = (R.m.u32(((0x9cf7a0) | 0) >>> 0)) | 0; // 830c77: mov edx, dword ptr [0x9cf7a0]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830c7d: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 830c84: mov word ptr [esp + 0xc], cx
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 830c89: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 830c8c: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830c8f: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830c95: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830c98: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830c9a: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 830c9e: add ecx, edi
        R.push((R.ecx >>> 0)); // 830ca0: push ecx
        R.push((R.edx >>> 0)); // 830ca1: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830ca2: mov ecx, eax
        R.call(0x79f530, { n: 2, thisEcx: true, calleeClean: true }); // 830ca4: call 0x79f530
        pc = 0x830cad; continue; // 830ca9: jmp 0x830cad
      case 0x830cab:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830cab: xor eax, eax
        pc = 0x830cad; continue;
      case 0x830cad:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830cad: mov ecx, dword ptr [esi + 0x10]
        R.ebp = (R.logic((R.ebp >>> 0) | 0xffffffff, 32)) | 0; // 830cb0: or ebp, 0xffffffff
        R.push(0x142); // 830cb3: push 0x142
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 830cb8: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 830cbf: mov dword ptr [ecx], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830cc1: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830cc6: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830cc9: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830ccd: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x1); // 830ccf: mov dword ptr [esp + 0x424], 1
        if (R.zf) { pc = 0x830d10; continue; } // 830cda: je 0x830d10
        pc = 0x830cdc; continue;
      case 0x830cdc:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830cdc: mov dx, word ptr [0xae2c92]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830ce3: mov edi, dword ptr [0xae23d0]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830ce9: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf7a4) | 0) >>> 0)) | 0; // 830cee: mov edx, dword ptr [0x9cf7a4]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830cf4: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830cf7: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830cfa: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830cfd: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830cff: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 830d03: add ecx, edi
        R.push((R.ecx >>> 0)); // 830d05: push ecx
        R.push((R.edx >>> 0)); // 830d06: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830d07: mov ecx, eax
        R.call(0x57a890, { n: 2, thisEcx: true, calleeClean: true }); // 830d09: call 0x57a890
        pc = 0x830d12; continue; // 830d0e: jmp 0x830d12
      case 0x830d10:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830d10: xor eax, eax
        pc = 0x830d12; continue;
      case 0x830d12:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830d12: mov ecx, dword ptr [esi + 0x10]
        R.push(0x102); // 830d15: push 0x102
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 830d1a: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 830d21: mov dword ptr [ecx + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830d24: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830d29: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830d2c: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830d30: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x2); // 830d32: mov dword ptr [esp + 0x424], 2
        if (R.zf) { pc = 0x830d73; continue; } // 830d3d: je 0x830d73
        pc = 0x830d3f; continue;
      case 0x830d3f:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830d3f: mov dx, word ptr [0xae2c92]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830d46: mov edi, dword ptr [0xae23d0]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830d4c: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf784) | 0) >>> 0)) | 0; // 830d51: mov edx, dword ptr [0x9cf784]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830d57: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830d5a: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830d5d: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830d60: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830d62: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 830d66: add ecx, edi
        R.push((R.ecx >>> 0)); // 830d68: push ecx
        R.push((R.edx >>> 0)); // 830d69: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830d6a: mov ecx, eax
        R.call(0x57ce10, { n: 2, thisEcx: true, calleeClean: true }); // 830d6c: call 0x57ce10
        pc = 0x830d75; continue; // 830d71: jmp 0x830d75
      case 0x830d73:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830d73: xor eax, eax
        pc = 0x830d75; continue;
      case 0x830d75:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830d75: mov ecx, dword ptr [esi + 0x10]
        R.push(0xf4); // 830d78: push 0xf4
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 830d7d: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 830d84: mov dword ptr [ecx + 8], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830d87: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830d8c: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830d8f: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830d93: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x3); // 830d95: mov dword ptr [esp + 0x424], 3
        if (R.zf) { pc = 0x830dd6; continue; } // 830da0: je 0x830dd6
        pc = 0x830da2; continue;
      case 0x830da2:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830da2: mov dx, word ptr [0xae2c92]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830da9: mov edi, dword ptr [0xae23d0]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830daf: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf7ac) | 0) >>> 0)) | 0; // 830db4: mov edx, dword ptr [0x9cf7ac]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830dba: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830dbd: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830dc0: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830dc3: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830dc5: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 830dc9: add ecx, edi
        R.push((R.ecx >>> 0)); // 830dcb: push ecx
        R.push((R.edx >>> 0)); // 830dcc: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830dcd: mov ecx, eax
        R.call(0x401000, { n: 2, thisEcx: true, calleeClean: true }); // 830dcf: call 0x401000
        pc = 0x830dd8; continue; // 830dd4: jmp 0x830dd8
      case 0x830dd6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830dd6: xor eax, eax
        pc = 0x830dd8; continue;
      case 0x830dd8:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830dd8: mov ecx, dword ptr [esi + 0x10]
        R.push(0xf6); // 830ddb: push 0xf6
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 830de0: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 830de7: mov dword ptr [ecx + 0xc], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830dea: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830def: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830df2: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830df6: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x4); // 830df8: mov dword ptr [esp + 0x424], 4
        if (R.zf) { pc = 0x830e39; continue; } // 830e03: je 0x830e39
        pc = 0x830e05; continue;
      case 0x830e05:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830e05: mov dx, word ptr [0xae2c92]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830e0c: mov edi, dword ptr [0xae23d0]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830e12: mov word ptr [esp + 0xc], dx
        R.edx = (R.m.u32(((0x9cf7a8) | 0) >>> 0)) | 0; // 830e17: mov edx, dword ptr [0x9cf7a8]
        R.ecx = (((R.edx + R.edx * 2) | 0)) | 0; // 830e1d: lea ecx, [edx + edx*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 830e20: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830e23: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830e26: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830e28: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 830e2c: add ecx, edi
        R.push((R.ecx >>> 0)); // 830e2e: push ecx
        R.push((R.edx >>> 0)); // 830e2f: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830e30: mov ecx, eax
        R.call(0x5e0660, { n: 2, thisEcx: true, calleeClean: true }); // 830e32: call 0x5e0660
        pc = 0x830e3b; continue; // 830e37: jmp 0x830e3b
      case 0x830e39:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830e39: xor eax, eax
        pc = 0x830e3b; continue;
      case 0x830e3b:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830e3b: mov ecx, dword ptr [esi + 0x10]
        R.push(0xf4); // 830e3e: push 0xf4
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 830e43: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.ecx + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830e4a: mov dword ptr [ecx + 0x10], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830e4d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830e52: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830e55: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830e59: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x5); // 830e5b: mov dword ptr [esp + 0x424], 5
        if (R.zf) { pc = 0x830e9c; continue; } // 830e66: je 0x830e9c
        pc = 0x830e68; continue;
      case 0x830e68:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830e68: mov dx, word ptr [0xae2c92]
        R.ecx = (R.m.u32(((0x9cf8a0) | 0) >>> 0)) | 0; // 830e6f: mov ecx, dword ptr [0x9cf8a0]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830e75: mov word ptr [esp + 0xc], dx
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 830e7a: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 830e7d: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 830e80: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 830e83: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830e85: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 830e8b: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830e8d: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edx >>> 0)); // 830e91: push edx
        R.push((R.ecx >>> 0)); // 830e92: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 830e93: mov ecx, eax
        R.call(0x7988b0, { n: 2, thisEcx: true, calleeClean: true }); // 830e95: call 0x7988b0
        pc = 0x830e9e; continue; // 830e9a: jmp 0x830e9e
      case 0x830e9c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830e9c: xor eax, eax
        pc = 0x830e9e; continue;
      case 0x830e9e:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830e9e: mov edx, dword ptr [esi + 0x10]
        R.push(0xf4); // 830ea1: push 0xf4
        R.m.w32(((R.esp + 0x428) | 0) >>> 0, (R.ebp >>> 0)); // 830ea6: mov dword ptr [esp + 0x428], ebp
        R.m.w32(((R.edx + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 830ead: mov dword ptr [edx + 0x14], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830eb0: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830eb5: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830eb8: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830ebc: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x6); // 830ebe: mov dword ptr [esp + 0x424], 6
        if (R.zf) { pc = 0x830eff; continue; } // 830ec9: je 0x830eff
        pc = 0x830ecb; continue;
      case 0x830ecb:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830ecb: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 830ed2: mov word ptr [esp + 0xc], cx
        R.ecx = (R.m.u32(((0x9cf790) | 0) >>> 0)) | 0; // 830ed7: mov ecx, dword ptr [0x9cf790]
        R.edx = (((R.ecx + R.ecx * 2) | 0)) | 0; // 830edd: lea edx, [ecx + ecx*2]
        R.edx = (((R.edx + R.edx * 8) | 0)) | 0; // 830ee0: lea edx, [edx + edx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 830ee3: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 830ee6: sub edx, ecx
        R.ecx = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830ee8: mov ecx, dword ptr [0xae23d0]
        R.edx = (R.add((R.edx >>> 0), (R.ecx >>> 0), 32)) | 0; // 830eee: add edx, ecx
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830ef0: mov ecx, dword ptr [esp + 0xc]
        R.push((R.edx >>> 0)); // 830ef4: push edx
        R.push((R.ecx >>> 0)); // 830ef5: push ecx
        R.ecx = ((R.eax >>> 0)) | 0; // 830ef6: mov ecx, eax
        R.call(0x40e860, { n: 2, thisEcx: true, calleeClean: true }); // 830ef8: call 0x40e860
        pc = 0x830f01; continue; // 830efd: jmp 0x830f01
      case 0x830eff:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830eff: xor eax, eax
        pc = 0x830f01; continue;
      case 0x830f01:
        R.edx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830f01: mov edx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 830f04: mov dword ptr [esp + 0x424], ebp
        R.m.w32(((R.edx + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 830f0b: mov dword ptr [edx + 0x18], eax
        R.eax = (R.m.u32(((0x9cf964) | 0) >>> 0)) | 0; // 830f0e: mov eax, dword ptr [0x9cf964]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 830f13: cmp eax, ebp
        if (R.zf) { pc = 0x830f89; continue; } // 830f15: je 0x830f89
        pc = 0x830f17; continue;
      case 0x830f17:
        R.push(0xf6); // 830f17: push 0xf6
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 830f1c: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830f21: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 830f24: mov dword ptr [esp + 0x10], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 830f28: test eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, 0x7); // 830f2a: mov dword ptr [esp + 0x424], 7
        if (R.zf) { pc = 0x830f78; continue; } // 830f35: je 0x830f78
        pc = 0x830f37; continue;
      case 0x830f37:
        R.edx = (R.m.u32(((0x9cf964) | 0) >>> 0)) | 0; // 830f37: mov edx, dword ptr [0x9cf964]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((0xae2c92) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830f3d: mov cx, word ptr [0xae2c92]
        R.m.w16(((R.esp + 0xc) | 0) >>> 0, ((R.ecx >>> 0) & 0xffff)); // 830f44: mov word ptr [esp + 0xc], cx
        R.edi = (((R.edx + R.edx * 2) | 0)) | 0; // 830f49: lea edi, [edx + edx*2]
        R.ecx = (((R.edi + R.edi * 8) | 0)) | 0; // 830f4c: lea ecx, [edi + edi*8]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 830f4f: mov edi, dword ptr [0xae23d0]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 830f55: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 830f58: sub ecx, edx
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 830f5a: mov edx, dword ptr [esp + 0xc]
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 830f5e: add ecx, edi
        R.push((R.ecx >>> 0)); // 830f60: push ecx
        R.push((R.edx >>> 0)); // 830f61: push edx
        R.ecx = ((R.eax >>> 0)) | 0; // 830f62: mov ecx, eax
        R.call(0x58b310, { n: 2, thisEcx: true, calleeClean: true }); // 830f64: call 0x58b310
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830f69: mov ecx, dword ptr [esi + 0x10]
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 830f6c: mov dword ptr [esp + 0x424], ebp
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 830f73: mov dword ptr [ecx + 0x1c], eax
        pc = 0x830f8c; continue; // 830f76: jmp 0x830f8c
      case 0x830f78:
        R.ecx = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 830f78: mov ecx, dword ptr [esi + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 830f7b: xor eax, eax
        R.m.w32(((R.esp + 0x424) | 0) >>> 0, (R.ebp >>> 0)); // 830f7d: mov dword ptr [esp + 0x424], ebp
        R.m.w32(((R.ecx + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 830f84: mov dword ptr [ecx + 0x1c], eax
        pc = 0x830f8c; continue; // 830f87: jmp 0x830f8c
      case 0x830f89:
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, R.incdec(R.m.u32(((R.esi + 0xc) | 0) >>> 0), -1, 32)); // 830f89: dec dword ptr [esi + 0xc]
        pc = 0x830f8c; continue;
      case 0x830f8c:
        R.push((R.ebp >>> 0)); // 830f8c: push ebp
        R.push(0x7d1); // 830f8d: push 0x7d1
        R.push(0x7); // 830f92: push 7
        R.push(0xf); // 830f94: push 0xf
        R.ecx = (((R.esp + 0x24) | 0)) | 0; // 830f96: lea ecx, [esp + 0x24]
        R.call(0x549f70, { n: 4, thisEcx: true, calleeClean: true }); // 830f9a: call 0x549f70
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x14) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 830f9f: mov dx, word ptr [esp + 0x14]
        R.ecx = (R.m.u32(((R.esp + 0x41c) | 0) >>> 0)) | 0; // 830fa4: mov ecx, dword ptr [esp + 0x41c]
        R.edi = (R.pop()) | 0; // 830fab: pop edi
        R.m.w16(((R.esi + 0x15) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 830fac: mov word ptr [esi + 0x15], dx
        R.m.w16(((R.esi + 0x1b) | 0) >>> 0, 0x7d1); // 830fb0: mov word ptr [esi + 0x1b], 0x7d1
        R.m.w8(((R.esi + 0x1d) | 0) >>> 0, 0x2); // 830fb6: mov byte ptr [esi + 0x1d], 2
        R.m.w32(((R.esi + 0x26) | 0) >>> 0, 0x0); // 830fba: mov dword ptr [esi + 0x26], 0
        R.ebp = (R.pop()) | 0; // 830fc1: pop ebp
        R.eax = (0x1) | 0; // 830fc2: mov eax, 1
        R.esi = (R.pop()) | 0; // 830fc7: pop esi
        /* fs */ // 830fc8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x41c, 32)) | 0; // 830fcf: add esp, 0x41c
        return R.ret(0); // 830fd5: ret 
      default: throw new Error(`f_830ac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
