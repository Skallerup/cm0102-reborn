// 0x920d10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4afd80=2, 5e8290=9, 5fa730=5tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_920d10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x920d10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x920d10:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 920d10: sub esp, 0x208
        R.push((R.ebp >>> 0)); // 920d16: push ebp
        R.push((R.esi >>> 0)); // 920d17: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 920d18: mov esi, ecx
        R.push((R.edi >>> 0)); // 920d1a: push edi
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 920d1b: or edi, 0xffffffff
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, 0x0); // 920d1e: mov byte ptr [esi + 0xee], 0
        R.m.w8(((R.esi + 0xef) | 0) >>> 0, 0x0); // 920d25: mov byte ptr [esi + 0xef], 0
        R.ecx = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 920d2c: mov ecx, dword ptr [0xb5e134]
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.edi >>> 0)); // 920d32: mov dword ptr [esp + 0xc], edi
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 920d36: test ecx, ecx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edi >>> 0)); // 920d38: mov dword ptr [esp + 0x10], edi
        if (!R.zf) { pc = 0x920da3; continue; } // 920d3c: jne 0x920da3
        pc = 0x920d3e; continue;
      case 0x920d3e:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 920d3e: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 920d42: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 920d49: push eax
        R.push((R.ecx >>> 0)); // 920d4a: push ecx
        R.push(0x0); // 920d4b: push 0
        R.push(0x0); // 920d4d: push 0
        R.push(0xad4ce0); // 920d4f: push 0xad4ce0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 920d54: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 920d59: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 920d5c: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 920d60: lea eax, [esp + 0x114]
        R.push(0x1ab); // 920d67: push 0x1ab
        R.push((R.edx >>> 0)); // 920d6c: push edx
        R.push((R.eax >>> 0)); // 920d6d: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 920d6e: call 0x90d130
        R.push((R.eax >>> 0)); // 920d73: push eax
        R.push(0x9870e8); // 920d74: push 0x9870e8
        R.push(0xae24d0); // 920d79: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 920d7e: call 0x944c9f
        R.push(0x0); // 920d83: push 0
        R.push(0xae24d0); // 920d85: push 0xae24d0
        R.push(0x9870e0); // 920d8a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 920d8f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 920d94: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 920d97: mov dword ptr [0xb67a34], 0
        pc = 0x920e18; continue; // 920da1: jmp 0x920e18
      case 0x920da3:
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 920da3: lea edx, [esp + 0x10]
        R.push(0x1); // 920da7: push 1
        R.push((R.edx >>> 0)); // 920da9: push edx
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 920daa: mov dx, word ptr [esi + 0x40]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 920dae: lea eax, [esp + 0x14]
        R.edx = ((R.edx & 0xffff0000) | (((R.add(((R.edx >>> 0) & 0xffff), 0x2, 16)) & 0xffff) << 0)) | 0; // 920db2: add dx, 2
        R.push((R.eax >>> 0)); // 920db6: push eax
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 920db7: mov eax, dword ptr [0x9cf79c]
        R.push((R.edx >>> 0)); // 920dbc: push edx
        R.push((R.eax >>> 0)); // 920dbd: push eax
        R.call(0x5fa730, { n: 5, thisEcx: true, calleeClean: true }); // 920dbe: call 0x5fa730
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) ^ ((R.edx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 920dc3: xor dl, dl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 920dc5: test al, al
        if (R.cLE) { pc = 0x920e18; continue; } // 920dc7: jle 0x920e18
        pc = 0x920dc9; continue;
      case 0x920dc9:
        R.ecx = (((((R.edx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 920dc9: movsx ecx, dl
        R.ecx = (R.m.u32(((R.esp + R.ecx * 4 + 0xc) | 0) >>> 0)) | 0; // 920dcc: mov ecx, dword ptr [esp + ecx*4 + 0xc]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 920dd0: cmp ecx, edi
        if (R.zf) { pc = 0x920e18; continue; } // 920dd2: je 0x920e18
        pc = 0x920dd4; continue;
      case 0x920dd4:
        R.ebp = (((R.ecx + R.ecx * 8) | 0)) | 0; // 920dd4: lea ebp, [ecx + ecx*8]
        R.ebp = (R.shl((R.ebp >>> 0), 0x4, 32)) | 0; // 920dd7: shl ebp, 4
        R.ebp = (R.add((R.ebp >>> 0), (R.ecx >>> 0), 32)) | 0; // 920dda: add ebp, ecx
        R.ecx = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 920ddc: mov ecx, dword ptr [0xae23a8]
        R.ecx = (R.m.u32(((R.ecx + R.ebp * 2 + 0x71) | 0) >>> 0)) | 0; // 920de2: mov ecx, dword ptr [ecx + ebp*2 + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 920de6: test ecx, ecx
        if (R.zf) { pc = 0x920e12; continue; } // 920de8: je 0x920e12
        pc = 0x920dea; continue;
      case 0x920dea:
        R.ebp = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 920dea: mov ebp, dword ptr [ecx]
        R.sub((R.ebp >>> 0), R.m.u32(((0x9cfa1c) | 0) >>> 0), 32); // 920dec: cmp ebp, dword ptr [0x9cfa1c]
        if (!R.zf) { pc = 0x920dfc; continue; } // 920df2: jne 0x920dfc
        pc = 0x920df4; continue;
      case 0x920df4:
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xee) | 0) >>> 0), 1, 8)); // 920df4: inc byte ptr [esi + 0xee]
        pc = 0x920e12; continue; // 920dfa: jmp 0x920e12
      case 0x920dfc:
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 920dfc: test ecx, ecx
        if (R.zf) { pc = 0x920e12; continue; } // 920dfe: je 0x920e12
        pc = 0x920e00; continue;
      case 0x920e00:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 920e00: mov ecx, dword ptr [ecx]
        R.ebp = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 920e02: mov ebp, dword ptr [0x9cfa18]
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 920e08: cmp ecx, ebp
        if (!R.zf) { pc = 0x920e12; continue; } // 920e0a: jne 0x920e12
        pc = 0x920e0c; continue;
      case 0x920e0c:
        R.m.w8(((R.esi + 0xef) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xef) | 0) >>> 0), 1, 8)); // 920e0c: inc byte ptr [esi + 0xef]
        pc = 0x920e12; continue;
      case 0x920e12:
        R.edx = ((R.edx & 0xffffff00) | (((R.incdec(((R.edx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 920e12: inc dl
        R.sub(((R.edx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 920e14: cmp dl, al
        if (R.cL) { pc = 0x920dc9; continue; } // 920e16: jl 0x920dc9
        pc = 0x920e18; continue;
      case 0x920e18:
        R.eax = (R.m.u32(((0x9cf79c) | 0) >>> 0)) | 0; // 920e18: mov eax, dword ptr [0x9cf79c]
        R.ebp = (R.m.u32(((0xae23d0) | 0) >>> 0)) | 0; // 920e1d: mov ebp, dword ptr [0xae23d0]
        R.push(0x0); // 920e23: push 0
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 920e25: lea ecx, [eax + eax*2]
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 920e28: lea edx, [ecx + ecx*8]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 920e2b: shl edx, 2
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 920e2e: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), (R.ebp >>> 0), 32)) | 0; // 920e30: add edx, ebp
        R.push((R.edx >>> 0)); // 920e32: push edx
        R.call(0x4afd80, { n: 2, thisEcx: false, calleeClean: false }); // 920e33: call 0x4afd80
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 920e38: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 920e3b: test eax, eax
        if (R.zf) { pc = 0x920e99; continue; } // 920e3d: je 0x920e99
        pc = 0x920e3f; continue;
      case 0x920e3f:
        R.ecx = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 920e3f: mov ecx, dword ptr [eax + 0x53]
        R.ebp = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 920e42: mov ebp, dword ptr [esp + 0x10]
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 920e46: mov edi, dword ptr [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 920e4a: test ecx, ecx
        if (R.zf) { pc = 0x920e6f; continue; } // 920e4c: je 0x920e6f
        pc = 0x920e4e; continue;
      case 0x920e4e:
        R.edx = (R.m.u32(((R.ecx + 0x71) | 0) >>> 0)) | 0; // 920e4e: mov edx, dword ptr [ecx + 0x71]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 920e51: test edx, edx
        if (R.zf) { pc = 0x920e6f; continue; } // 920e53: je 0x920e6f
        pc = 0x920e55; continue;
      case 0x920e55:
        R.edx = (R.m.u32(((R.edx) | 0) >>> 0)) | 0; // 920e55: mov edx, dword ptr [edx]
        R.sub((R.edx >>> 0), R.m.u32(((0x9cfa1c) | 0) >>> 0), 32); // 920e57: cmp edx, dword ptr [0x9cfa1c]
        if (!R.zf) { pc = 0x920e6f; continue; } // 920e5d: jne 0x920e6f
        pc = 0x920e5f; continue;
      case 0x920e5f:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 920e5f: mov ecx, dword ptr [ecx]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 920e61: cmp ecx, edi
        if (R.zf) { pc = 0x920e6f; continue; } // 920e63: je 0x920e6f
        pc = 0x920e65; continue;
      case 0x920e65:
        R.sub((R.ecx >>> 0), (R.ebp >>> 0), 32); // 920e65: cmp ecx, ebp
        if (R.zf) { pc = 0x920e6f; continue; } // 920e67: je 0x920e6f
        pc = 0x920e69; continue;
      case 0x920e69:
        R.m.w8(((R.esi + 0xee) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xee) | 0) >>> 0), 1, 8)); // 920e69: inc byte ptr [esi + 0xee]
        pc = 0x920e6f; continue;
      case 0x920e6f:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 920e6f: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 920e72: test eax, eax
        if (R.zf) { pc = 0x920e99; continue; } // 920e74: je 0x920e99
        pc = 0x920e76; continue;
      case 0x920e76:
        R.ecx = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 920e76: mov ecx, dword ptr [eax + 0x71]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 920e79: test ecx, ecx
        if (R.zf) { pc = 0x920e99; continue; } // 920e7b: je 0x920e99
        pc = 0x920e7d; continue;
      case 0x920e7d:
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 920e7d: mov ecx, dword ptr [ecx]
        R.edx = (R.m.u32(((0x9cfa18) | 0) >>> 0)) | 0; // 920e7f: mov edx, dword ptr [0x9cfa18]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 920e85: cmp ecx, edx
        if (!R.zf) { pc = 0x920e99; continue; } // 920e87: jne 0x920e99
        pc = 0x920e89; continue;
      case 0x920e89:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 920e89: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 920e8b: cmp eax, edi
        if (R.zf) { pc = 0x920e99; continue; } // 920e8d: je 0x920e99
        pc = 0x920e8f; continue;
      case 0x920e8f:
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 920e8f: cmp eax, ebp
        if (R.zf) { pc = 0x920e99; continue; } // 920e91: je 0x920e99
        pc = 0x920e93; continue;
      case 0x920e93:
        R.m.w8(((R.esi + 0xef) | 0) >>> 0, R.incdec(R.m.u8(((R.esi + 0xef) | 0) >>> 0), 1, 8)); // 920e93: inc byte ptr [esi + 0xef]
        pc = 0x920e99; continue;
      case 0x920e99:
        R.edi = (R.pop()) | 0; // 920e99: pop edi
        R.esi = (R.pop()) | 0; // 920e9a: pop esi
        R.ebp = (R.pop()) | 0; // 920e9b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 920e9c: add esp, 0x208
        return R.ret(0); // 920ea2: ret 
      default: throw new Error(`f_920d10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
