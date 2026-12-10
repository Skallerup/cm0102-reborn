// 0x419ad0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7863f0=2tc, 786780=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_419ad0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x419ad0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x419ad0:
        R.eax = (0) | 0; // 419ad0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 419ad6: push -1
        R.push(0x953ecb); // 419ad8: push 0x953ecb
        R.push((R.eax >>> 0)); // 419add: push eax
        /* fs */ // 419ade: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 419ae5: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 419aeb: push esi
        R.esi = (R.m.u32(((R.esp + 0xf4) | 0) >>> 0)) | 0; // 419aec: mov esi, dword ptr [esp + 0xf4]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 419af3: test esi, esi
        R.push((R.edi >>> 0)); // 419af5: push edi
        if (R.zf) { pc = 0x419c47; continue; } // 419af6: je 0x419c47
        pc = 0x419afc; continue;
      case 0x419afc:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419afc: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419aff: test eax, eax
        if (R.zf) { pc = 0x419c47; continue; } // 419b01: je 0x419c47
        pc = 0x419b07; continue;
      case 0x419b07:
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 419b07: mov eax, dword ptr [esi + 0x61]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419b0a: test eax, eax
        if (R.zf) { pc = 0x419c47; continue; } // 419b0c: je 0x419c47
        pc = 0x419b12; continue;
      case 0x419b12:
        R.edi = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 419b12: mov edi, dword ptr [esp + 0xfc]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 419b19: test edi, edi
        if (R.zf) { pc = 0x419c47; continue; } // 419b1b: je 0x419c47
        pc = 0x419b21; continue;
      case 0x419b21:
        R.push(0x0); // 419b21: push 0
        R.push(0xbc5); // 419b23: push 0xbc5
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419b28: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 419b2c: call 0x77bbe0
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 419b31: mov eax, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 419b33: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 419b37: push eax
        R.push(0x0); // 419b38: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 419b3a: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419b45: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 419b4a: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 419b4d: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 419b50: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 419b54: push edx
        R.push(0x1); // 419b55: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419b57: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 419b5c: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 419b5f: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 419b62: push ecx
        R.push(0x2); // 419b63: push 2
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419b65: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419b69: call 0x785790
        R.edx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 419b6e: mov edx, dword ptr [esi + 0xc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 419b71: lea ecx, [esp + 8]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 419b75: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 419b78: push eax
        R.push(0x3); // 419b79: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419b7b: call 0x785790
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 419b80: mov ecx, dword ptr [edi]
        R.push((R.ecx >>> 0)); // 419b82: push ecx
        R.push(0x4); // 419b83: push 4
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419b85: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419b89: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419b8e: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419b91: test eax, eax
        if (R.zf) { pc = 0x419b9a; continue; } // 419b93: je 0x419b9a
        pc = 0x419b95; continue;
      case 0x419b95:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 419b95: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 419b97: push edx
        pc = 0x419b9c; continue; // 419b98: jmp 0x419b9c
      case 0x419b9a:
        R.push(0xffffffff); // 419b9a: push -1
        pc = 0x419b9c; continue;
      case 0x419b9c:
        R.push(0x5); // 419b9c: push 5
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419b9e: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419ba2: call 0x785790
        R.eax = (((R.m.u8(((R.esp + 0x100) | 0) >>> 0)) << 24 >> 24)) | 0; // 419ba7: movsx eax, byte ptr [esp + 0x100]
        R.push((R.eax >>> 0)); // 419baf: push eax
        R.push(0x6); // 419bb0: push 6
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419bb2: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419bb6: call 0x785790
        R.ecx = (((R.m.u16(((R.esp + 0x104) | 0) >>> 0)) << 16 >> 16)) | 0; // 419bbb: movsx ecx, word ptr [esp + 0x104]
        R.push((R.ecx >>> 0)); // 419bc3: push ecx
        R.push(0x7); // 419bc4: push 7
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419bc6: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419bca: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419bcf: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419bd2: test eax, eax
        if (R.zf) { pc = 0x419be2; continue; } // 419bd4: je 0x419be2
        pc = 0x419bd6; continue;
      case 0x419bd6:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 419bd6: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419bd9: test eax, eax
        if (R.zf) { pc = 0x419be2; continue; } // 419bdb: je 0x419be2
        pc = 0x419bdd; continue;
      case 0x419bdd:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 419bdd: mov edx, dword ptr [eax]
        R.push((R.edx >>> 0)); // 419bdf: push edx
        pc = 0x419be4; continue; // 419be0: jmp 0x419be4
      case 0x419be2:
        R.push(0xffffffff); // 419be2: push -1
        pc = 0x419be4; continue;
      case 0x419be4:
        R.push(0x8); // 419be4: push 8
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 419be6: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 419bea: call 0x785790
        R.eax = (R.m.u32(((R.esi + 0x61) | 0) >>> 0)) | 0; // 419bef: mov eax, dword ptr [esi + 0x61]
        R.sub(R.m.u16(((R.eax + 0xd) | 0) >>> 0), 0x1d4c, 16); // 419bf2: cmp word ptr [eax + 0xd], 0x1d4c
        if (R.cLE) { pc = 0x419c0c; continue; } // 419bf8: jle 0x419c0c
        pc = 0x419bfa; continue;
      case 0x419bfa:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 419bfa: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 419bfe: push ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 419bff: mov ecx, dword ptr [0xb7431c]
        R.call(0x786780, { n: 1, thisEcx: true, calleeClean: true }); // 419c05: call 0x786780
        pc = 0x419c47; continue; // 419c0a: jmp 0x419c47
      case 0x419c0c:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419c0c: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419c0f: test eax, eax
        if (R.zf) { pc = 0x419c2b; continue; } // 419c11: je 0x419c2b
        pc = 0x419c13; continue;
      case 0x419c13:
        R.eax = (R.m.u32(((R.eax + 0x53) | 0) >>> 0)) | 0; // 419c13: mov eax, dword ptr [eax + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 419c16: test eax, eax
        if (R.zf) { pc = 0x419c2b; continue; } // 419c18: je 0x419c2b
        pc = 0x419c1a; continue;
      case 0x419c1a:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 419c1a: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 419c20: lea edx, [esp + 8]
        R.push((R.eax >>> 0)); // 419c24: push eax
        R.push((R.edx >>> 0)); // 419c25: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 419c26: call 0x7863f0
        pc = 0x419c2b; continue;
      case 0x419c2b:
        R.ecx = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 419c2b: mov ecx, dword ptr [esi + 0x39]
        R.eax = (R.m.u32(((R.esi + 0x1a) | 0) >>> 0)) | 0; // 419c2e: mov eax, dword ptr [esi + 0x1a]
        R.sub(R.m.u32(((R.ecx + 0x53) | 0) >>> 0), (R.eax >>> 0), 32); // 419c31: cmp dword ptr [ecx + 0x53], eax
        if (R.zf) { pc = 0x419c47; continue; } // 419c34: je 0x419c47
        pc = 0x419c36; continue;
      case 0x419c36:
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 419c36: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 419c3c: lea edx, [esp + 8]
        R.push((R.eax >>> 0)); // 419c40: push eax
        R.push((R.edx >>> 0)); // 419c41: push edx
        R.call(0x7863f0, { n: 2, thisEcx: true, calleeClean: true }); // 419c42: call 0x7863f0
        pc = 0x419c47; continue;
      case 0x419c47:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 419c47: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 419c4e: pop edi
        R.esi = (R.pop()) | 0; // 419c4f: pop esi
        /* fs */ // 419c50: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 419c57: add esp, 0xec
        return R.ret(4); // 419c5d: ret 0x10
      default: throw new Error(`f_419ad0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
