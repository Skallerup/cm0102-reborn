// 0x920eb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=0, 53b3d0=1, 5e8290=9, 5fa730=5tc, 687430=4tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=3
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_920eb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x920eb0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x920eb0:
        R.esp = (R.sub((R.esp >>> 0), 0x20c, 32)) | 0; // 920eb0: sub esp, 0x20c
        R.push((R.ebx >>> 0)); // 920eb6: push ebx
        R.push((R.ebp >>> 0)); // 920eb7: push ebp
        R.push((R.esi >>> 0)); // 920eb8: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 920eb9: mov esi, ecx
        R.eax = (R.logic((R.eax >>> 0) | 0xffffffff, 32)) | 0; // 920ebb: or eax, 0xffffffff
        R.push((R.edi >>> 0)); // 920ebe: push edi
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920ebf: mov dx, word ptr [esi + 0x40]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 920ec3: mov dword ptr [esp + 0x10], eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 920ec7: mov dword ptr [esp + 0x14], eax
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 920ecb: lea eax, [esp + 0x14]
        R.push(0x1); // 920ecf: push 1
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 920ed1: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 920ed5: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 920ed6: mov eax, dword ptr [0x9cf79c]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 920edb: add dx, 2
        R.push((R.ecx >>> 0)); // 920edf: push ecx
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 920ee0: mov ecx, dword ptr [0xb5e134]
        R.push((R.edx >>> 0)); // 920ee6: push edx
        R.push((R.eax >>> 0)); // 920ee7: push eax
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 920ee8: xor bl, bl
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 920eea: call 0x5fa730
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 920eef: mov eax, dword ptr [0x9cf79c]
        R.edi = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 920ef4: mov edi, dword ptr [0xae23d0]
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 920efa: xor ebp, ebp
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 920efc: lea ecx, [eax + eax*2]
        R.push((R.ebp >>> 0)); // 920eff: push ebp
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 920f00: lea ecx, [ecx + ecx*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x2, 32)) | 0; // 920f03: shl ecx, 2
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 920f06: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edi >>> 0), 32)) | 0; // 920f08: add ecx, edi
        R.push((R.ecx >>> 0)); // 920f0a: push ecx
        R.call(0x4afd80, { n: 0, thisEcx: false, calleeClean: false }); // 920f0b: call 0x4afd80
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esi + 0xee) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920f10: movsx dx, byte ptr [esi + 0xee]
        R.m.w32(((R.esp + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 920f18: mov dword ptr [esp + 0x20], eax
        R.eax = (0xa) | 0; // 920f1c: mov eax, 0xa
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 920f21: sub eax, edx
        R.m.w16(((R.esi + 0x3e) | 0) >>> 0, ((R.eax >>> 0) & 0xffff)); // 920f23: mov word ptr [esi + 0x3e], ax
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 920f27: movsx eax, ax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 920f2a: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 920f31: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 920f33: lea edx, [eax + ecx*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 920f36: lea eax, [eax + edx*2]
        R.push((R.eax >>> 0)); // 920f39: push eax
        R.call(0x944e46, { n: 3, thisEcx: false, calleeClean: false }); // 920f3a: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 920f3f: add esp, 0xc
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 920f42: cmp eax, ebp
        R.m.w32(((R.esi + 0xb1) | 0) >>> 0, (R.eax >>> 0)); // 920f44: mov dword ptr [esi + 0xb1], eax
        if (!R.zf) { pc = 0x920fb5; continue; } // 920f4a: jne 0x920fb5
        pc = 0x920f4c; continue;
      case 0x920f4c:
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 920f4c: lea ecx, [esp + 0x1c]
        R.edx = (((R.esp + 0x11c) | 0)) | 0; // 920f50: lea edx, [esp + 0x11c]
        R.push((R.ecx >>> 0)); // 920f57: push ecx
        R.push((R.edx >>> 0)); // 920f58: push edx
        R.push((R.ebp >>> 0)); // 920f59: push ebp
        R.push((R.ebp >>> 0)); // 920f5a: push ebp
        R.push(0xad4ce0); // 920f5b: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 920f60: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 920f65: add esp, 0x14
        R.eax = (((R.esp + 0x1c) | 0)) | 0; // 920f68: lea eax, [esp + 0x1c]
        R.ecx = (((R.esp + 0x11c) | 0)) | 0; // 920f6c: lea ecx, [esp + 0x11c]
        R.push(0x204); // 920f73: push 0x204
        R.push((R.eax >>> 0)); // 920f78: push eax
        R.push((R.ecx >>> 0)); // 920f79: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 920f7a: call 0x90d130
        R.push((R.eax >>> 0)); // 920f7f: push eax
        R.push(0x9870e8); // 920f80: push 0x9870e8
        R.push(0xae24d0); // 920f85: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 920f8a: call 0x944c9f
        R.push((R.ebp >>> 0)); // 920f8f: push ebp
        R.push(0xae24d0); // 920f90: push 0xae24d0
        R.push(0x9870e0); // 920f95: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 920f9a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 920f9f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 920fa2: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 920fa8: xor eax, eax
        R.edi = (R.pop()) | 0; // 920faa: pop edi
        R.esi = (R.pop()) | 0; // 920fab: pop esi
        R.ebp = (R.pop()) | 0; // 920fac: pop ebp
        R.ebx = (R.pop()) | 0; // 920fad: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 920fae: add esp, 0x20c
        return R.ret(0); // 920fb4: ret 
      case 0x920fb5:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 920fb5: mov eax, dword ptr [0xae2350]
        R.edi = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 920fba: mov edi, dword ptr [0xae23a8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 920fc0: test eax, eax
        if (R.cLE) { pc = 0x921023; continue; } // 920fc2: jle 0x921023
        pc = 0x920fc4; continue;
      case 0x920fc4:
        R.eax = (R.m.u32(((R.edi + 0x71) | 0) >>> 0)) | 0; // 920fc4: mov eax, dword ptr [edi + 0x71]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 920fc7: test eax, eax
        if (R.zf) { pc = 0x921010; continue; } // 920fc9: je 0x921010
        pc = 0x920fcb; continue;
      case 0x920fcb:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 920fcb: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cfa1c) | 0) >>> 0)) | 0; // 920fcd: mov eax, dword ptr [0x9cfa1c]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 920fd2: cmp edx, eax
        if (!R.zf) { pc = 0x921010; continue; } // 920fd4: jne 0x921010
        pc = 0x920fd6; continue;
      case 0x920fd6:
        R.eax = ((R.eax & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 920fd6: movsx ax, bl
        R.sub(((R.eax >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 920fda: cmp ax, word ptr [esi + 0x3e]
        if (!R.cL) { pc = 0x921010; continue; } // 920fde: jge 0x921010
        pc = 0x920fe0; continue;
      case 0x920fe0:
        R.push((R.edi >>> 0)); // 920fe0: push edi
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 920fe1: call 0x53b3d0
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 920fe6: mov ecx, dword ptr [edi]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 920fe8: mov edx, dword ptr [esp + 0x14]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 920fec: add esp, 4
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 920fef: cmp ecx, edx
        if (R.zf) { pc = 0x921010; continue; } // 920ff1: je 0x921010
        pc = 0x920ff3; continue;
      case 0x920ff3:
        R.sub((R.ecx >>> 0), R.m.u32(((R.esp + 0x14) | 0) >>> 0), 32); // 920ff3: cmp ecx, dword ptr [esp + 0x14]
        if (R.zf) { pc = 0x921010; continue; } // 920ff7: je 0x921010
        pc = 0x920ff9; continue;
      case 0x920ff9:
        R.sub((R.eax >>> 0), R.m.u32(((R.esp + 0x18) | 0) >>> 0), 32); // 920ff9: cmp eax, dword ptr [esp + 0x18]
        if (R.zf) { pc = 0x921010; continue; } // 920ffd: je 0x921010
        pc = 0x920fff; continue;
      case 0x920fff:
        R.push(0x0); // 920fff: push 0
        R.ecx = ((R.ecx & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 921001: mov cl, bl
        R.push(0x0); // 921003: push 0
        R.push((R.eax >>> 0)); // 921005: push eax
        R.push((R.ecx >>> 0)); // 921006: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 921007: mov ecx, esi
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 921009: inc bl
        R.call(0x687430, { n: 4, thisEcx: true, calleeClean: true }); // 92100b: call 0x687430
        pc = 0x921010; continue;
      case 0x921010:
        R.eax = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 921010: mov eax, dword ptr [0xae2350]
        R.ebp = (R.incdec((R.ebp >>> 0), 1, 32)) | 0; // 921015: inc ebp
        R.ecx = (((((R.ebp >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 921016: movsx ecx, bp
        R.edi = (R.add((R.edi >>> 0), 0x122, 32)) | 0; // 921019: add edi, 0x122
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 92101f: cmp ecx, eax
        if (R.cL) { pc = 0x920fc4; continue; } // 921021: jl 0x920fc4
        pc = 0x921023; continue;
      case 0x921023:
        R.edx = ((R.edx & 0xffff0000) | (((((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 921023: movsx dx, bl
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 921027: xor eax, eax
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.esi + 0x3e) | 0) >>> 0), 16); // 921029: cmp dx, word ptr [esi + 0x3e]
        R.edi = (R.pop()) | 0; // 92102d: pop edi
        R.esi = (R.pop()) | 0; // 92102e: pop esi
        R.ebp = (R.pop()) | 0; // 92102f: pop ebp
        R.ebx = (R.pop()) | 0; // 921030: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.zf ? 1 : 0) & 0xff) << 0)) | 0; // 921031: sete al
        R.esp = (R.add((R.esp >>> 0), 0x20c, 32)) | 0; // 921034: add esp, 0x20c
        return R.ret(0); // 92103a: ret 
      default: throw new Error(`f_920eb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
