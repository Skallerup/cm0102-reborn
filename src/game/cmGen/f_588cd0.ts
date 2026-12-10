// 0x588cd0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ca470=2c, 4cf5a0=1tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_588cd0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x588cd0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x588cd0:
        R.eax = (0) | 0; // 588cd0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 588cd6: push -1
        R.push(0x958bfb); // 588cd8: push 0x958bfb
        R.push((R.eax >>> 0)); // 588cdd: push eax
        /* fs */ // 588cde: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 588ce5: sub esp, 0xe0
        R.push((R.ebx >>> 0)); // 588ceb: push ebx
        R.push((R.esi >>> 0)); // 588cec: push esi
        R.esi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 588ced: mov esi, dword ptr [esp + 0xf8]
        R.push((R.edi >>> 0)); // 588cf4: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 588cf5: test esi, esi
        if (R.zf) { pc = 0x588ee0; continue; } // 588cf7: je 0x588ee0
        pc = 0x588cfd; continue;
      case 0x588cfd:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 588cfd: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 588d00: test eax, eax
        if (R.zf) { pc = 0x588ee0; continue; } // 588d02: je 0x588ee0
        pc = 0x588d08; continue;
      case 0x588d08:
        R.edi = (R.m.u32(((R.esp + 0x100) | 0) >>> 0)) | 0; // 588d08: mov edi, dword ptr [esp + 0x100]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 588d0f: test edi, edi
        if (R.zf) { pc = 0x588ee0; continue; } // 588d11: je 0x588ee0
        pc = 0x588d17; continue;
      case 0x588d17:
        R.eax = (R.m.u32(((R.edi + 0x69) | 0) >>> 0)) | 0; // 588d17: mov eax, dword ptr [edi + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 588d1a: test eax, eax
        if (R.zf) { pc = 0x588ee0; continue; } // 588d1c: je 0x588ee0
        pc = 0x588d22; continue;
      case 0x588d22:
        R.ebx = (R.m.u32(((R.esp + 0x104) | 0) >>> 0)) | 0; // 588d22: mov ebx, dword ptr [esp + 0x104]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 588d29: test ebx, ebx
        if (R.zf) { pc = 0x588ee0; continue; } // 588d2b: je 0x588ee0
        pc = 0x588d31; continue;
      case 0x588d31:
        R.push(0x0); // 588d31: push 0
        R.push(0x138d); // 588d33: push 0x138d
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 588d38: lea ecx, [esp + 0x14]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 588d3c: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 588d41: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588d43: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 588d47: push eax
        R.push(0x0); // 588d48: push 0
        R.m.w32(((R.esp + 0xfc) | 0) >>> 0, 0x0); // 588d4a: mov dword ptr [esp + 0xfc], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588d55: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 588d5a: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 588d5d: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588d60: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 588d64: push edx
        R.push(0x1); // 588d65: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588d67: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 588d6c: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 588d6f: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 588d72: push ecx
        R.push(0x2); // 588d73: push 2
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 588d75: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588d79: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 588d7e: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588d81: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 588d85: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 588d88: push eax
        R.push(0x3); // 588d89: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588d8b: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 588d90: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 588d92: push ecx
        R.push(0x4); // 588d93: push 4
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 588d95: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588d99: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 588d9e: mov edx, dword ptr [edi + 4]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588da1: lea ecx, [esp + 0xc]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 588da5: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 588da8: push eax
        R.push(0x5); // 588da9: push 5
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588dab: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 588db0: mov ecx, dword ptr [edi + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 588db3: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588db6: lea ecx, [esp + 0xc]
        R.push((R.edx >>> 0)); // 588dba: push edx
        R.push(0x6); // 588dbb: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588dbd: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 588dc2: mov eax, dword ptr [edi + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 588dc5: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 588dc8: push ecx
        R.push(0x7); // 588dc9: push 7
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 588dcb: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588dcf: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 588dd4: mov eax, dword ptr [esp + 0x108]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 588ddb: test eax, eax
        if (R.zf) { pc = 0x588e09; continue; } // 588ddd: je 0x588e09
        pc = 0x588ddf; continue;
      case 0x588ddf:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x18, 8); // 588ddf: cmp byte ptr [esi + 0x18], 0x18
        if (R.cLE) { pc = 0x588de9; continue; } // 588de3: jle 0x588de9
        pc = 0x588de5; continue;
      case 0x588de5:
        R.push(0x2); // 588de5: push 2
        pc = 0x588deb; continue; // 588de7: jmp 0x588deb
      case 0x588de9:
        R.push(0x3); // 588de9: push 3
        pc = 0x588deb; continue;
      case 0x588deb:
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 588deb: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 588df0: add esp, 4
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 588df3: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 588df7: push eax
        R.push(0x8); // 588df8: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588dfa: call 0x785790
        R.push(0x3e7); // 588dff: push 0x3e7
        pc = 0x588ec4; continue; // 588e04: jmp 0x588ec4
      case 0x588e09:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 588e09: mov ecx, dword ptr [0xae1050]
        R.push((R.esi >>> 0)); // 588e0f: push esi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 588e10: call 0x4cf5a0
        R.edi = ((R.eax >>> 0)) | 0; // 588e15: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 588e17: test edi, edi
        if (R.zf) { pc = 0x588ea5; continue; } // 588e19: je 0x588ea5
        pc = 0x588e1f; continue;
      case 0x588e1f:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 588e1f: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 588e25: push edi
        R.push((R.esi >>> 0)); // 588e26: push esi
        R.call(0x4ca470, { n: 2, thisEcx: false, calleeClean: true }); // 588e27: call 0x4ca470
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 588e2c: cmp al, 4
        if (!R.cL) { pc = 0x588e9a; continue; } // 588e2e: jge 0x588e9a
        pc = 0x588e30; continue;
      case 0x588e30:
        R.push(0x7); // 588e30: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 588e32: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x5b) | 0) >>> 0)) << 24 >> 24)) | 0; // 588e37: movsx edx, byte ptr [esi + 0x5b]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 588e3b: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 588e3e: cmp edx, eax
        if (!R.cL) { pc = 0x588e46; continue; } // 588e40: jge 0x588e46
        pc = 0x588e42; continue;
      case 0x588e42:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 588e42: xor eax, eax
        pc = 0x588eb6; continue; // 588e44: jmp 0x588eb6
      case 0x588e46:
        R.push(0x7); // 588e46: push 7
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 588e48: call 0x90cfc0
        R.ecx = (((R.m.u8(((R.esi + 0x57) | 0) >>> 0)) << 24 >> 24)) | 0; // 588e4d: movsx ecx, byte ptr [esi + 0x57]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 588e51: add esp, 4
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 588e54: cmp ecx, eax
        if (!R.cL) { pc = 0x588e5f; continue; } // 588e56: jge 0x588e5f
        pc = 0x588e58; continue;
      case 0x588e58:
        R.eax = (0x1) | 0; // 588e58: mov eax, 1
        pc = 0x588eb6; continue; // 588e5d: jmp 0x588eb6
      case 0x588e5f:
        R.sub(R.m.u8(((R.esi + 0x18) | 0) >>> 0), 0x15, 8); // 588e5f: cmp byte ptr [esi + 0x18], 0x15
        if (!R.cL) { pc = 0x588e7e; continue; } // 588e63: jge 0x588e7e
        pc = 0x588e65; continue;
      case 0x588e65:
        R.push(0x8); // 588e65: push 8
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 588e67: call 0x90cfc0
        R.edx = (((R.m.u8(((R.esi + 0x5a) | 0) >>> 0)) << 24 >> 24)) | 0; // 588e6c: movsx edx, byte ptr [esi + 0x5a]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 588e70: add esp, 4
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 588e73: cmp edx, eax
        if (!R.cL) { pc = 0x588e7e; continue; } // 588e75: jge 0x588e7e
        pc = 0x588e77; continue;
      case 0x588e77:
        R.eax = (0x2) | 0; // 588e77: mov eax, 2
        pc = 0x588eb6; continue; // 588e7c: jmp 0x588eb6
      case 0x588e7e:
        R.logic(R.m.u32(((R.edi + 0x45) | 0) >>> 0) & 0x30321, 32); // 588e7e: test dword ptr [edi + 0x45], 0x30321
        if (R.zf) { pc = 0x588e8e; continue; } // 588e85: je 0x588e8e
        pc = 0x588e87; continue;
      case 0x588e87:
        R.eax = (0x3) | 0; // 588e87: mov eax, 3
        pc = 0x588eb6; continue; // 588e8c: jmp 0x588eb6
      case 0x588e8e:
        R.push(0x4); // 588e8e: push 4
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 588e90: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 588e95: add esp, 4
        pc = 0x588eb3; continue; // 588e98: jmp 0x588eb3
      case 0x588e9a:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 588e9a: cmp al, 7
        if (!R.zf) { pc = 0x588ea5; continue; } // 588e9c: jne 0x588ea5
        pc = 0x588e9e; continue;
      case 0x588e9e:
        R.eax = (0x4) | 0; // 588e9e: mov eax, 4
        pc = 0x588eb6; continue; // 588ea3: jmp 0x588eb6
      case 0x588ea5:
        R.eax = (R.m.u32(((R.edi + 0x45) | 0) >>> 0)) | 0; // 588ea5: mov eax, dword ptr [edi + 0x45]
        R.eax = (R.logic((R.eax >>> 0) & 0x30321, 32)) | 0; // 588ea8: and eax, 0x30321
        R.eax = (R.neg((R.eax >>> 0), 32)) | 0; // 588ead: neg eax
        R.eax = (R.sub((R.eax >>> 0), (R.eax >>> 0), 32, R.cf ? 1 : 0)) | 0; // 588eaf: sbb eax, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) & 0xfe, 8)) & 0xff) << 0)) | 0; // 588eb1: and al, 0xfe
        pc = 0x588eb3; continue;
      case 0x588eb3:
        R.eax = (R.add((R.eax >>> 0), 0x5, 32)) | 0; // 588eb3: add eax, 5
        pc = 0x588eb6; continue;
      case 0x588eb6:
        R.push((R.eax >>> 0)); // 588eb6: push eax
        R.push(0x8); // 588eb7: push 8
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 588eb9: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588ebd: call 0x785790
        R.push(0x0); // 588ec2: push 0
        pc = 0x588ec4; continue;
      case 0x588ec4:
        R.push(0x9); // 588ec4: push 9
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 588ec6: lea ecx, [esp + 0x14]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 588eca: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 588ecf: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 588ed5: lea eax, [esp + 0xc]
        R.push((R.ebx >>> 0)); // 588ed9: push ebx
        R.push((R.eax >>> 0)); // 588eda: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 588edb: call 0x7861e0
        pc = 0x588ee0; continue;
      case 0x588ee0:
        R.ecx = (R.m.u32(((R.esp + 0xec) | 0) >>> 0)) | 0; // 588ee0: mov ecx, dword ptr [esp + 0xec]
        R.edi = (R.pop()) | 0; // 588ee7: pop edi
        R.esi = (R.pop()) | 0; // 588ee8: pop esi
        R.ebx = (R.pop()) | 0; // 588ee9: pop ebx
        /* fs */ // 588eea: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 588ef1: add esp, 0xec
        return R.ret(0); // 588ef7: ret 
      default: throw new Error(`f_588cd0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
