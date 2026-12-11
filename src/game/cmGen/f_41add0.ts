// 0x41add0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 544410=2, 54a110=0t, 5a5980=3tc, 600a50=5, 68d0d0=2tc, 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_41add0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x41add0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x41add0:
        R.push(0xffffffff); // 41add0: push -1
        R.push(0x953f36); // 41add2: push 0x953f36
        R.eax = (0) | 0; // 41add7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 41addd: push eax
        /* fs */ // 41adde: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xfc, 32)) | 0; // 41ade5: sub esp, 0xfc
        R.push((R.ebx >>> 0)); // 41adeb: push ebx
        R.push((R.esi >>> 0)); // 41adec: push esi
        R.push((R.edi >>> 0)); // 41aded: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 41adee: mov edi, ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 41adf0: lea ecx, [esp + 0x14]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 41adf4: call 0x54a110
        R.ebx = (R.m.u32(((R.esp + 0x118) | 0) >>> 0)) | 0; // 41adf9: mov ebx, dword ptr [esp + 0x118]
        R.m.w32(((R.esp + 0x110) | 0) >>> 0, 0x0); // 41ae00: mov dword ptr [esp + 0x110], 0
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 41ae0b: test ebx, ebx
        if (R.zf) { pc = 0x41b008; continue; } // 41ae0d: je 0x41b008
        pc = 0x41ae13; continue;
      case 0x41ae13:
        R.esi = (R.m.u32(((R.esp + 0x11c) | 0) >>> 0)) | 0; // 41ae13: mov esi, dword ptr [esp + 0x11c]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 41ae1a: test esi, esi
        if (R.zf) { pc = 0x41b008; continue; } // 41ae1c: je 0x41b008
        pc = 0x41ae22; continue;
      case 0x41ae22:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41ae22: mov ecx, dword ptr [esi]
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41ae24: mov eax, dword ptr [ebx]
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 41ae26: lea edx, [esp + 0x20]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 41ae2a: mov dword ptr [esp + 0x10], ecx
        R.push(0xae2c90); // 41ae2e: push 0xae2c90
        R.push((R.edx >>> 0)); // 41ae33: push edx
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 41ae34: lea ecx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 41ae38: mov dword ptr [esp + 0x14], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 41ae3c: call 0x417c10
        R.m.w8(((R.esp + 0x1c) | 0) >>> 0, 0); R.ecx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 41ae41: mov ecx, dword ptr [edi + 8]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 41ae44: lea eax, [esp + 0xc]
        R.push(0x11); // 41ae48: push 0x11
        R.push((R.eax >>> 0)); // 41ae4a: push eax
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 41ae4b: call 0x68d0d0
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 41ae50: mov ecx, dword ptr [0xb7431c]
        R.push((R.esi >>> 0)); // 41ae56: push esi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 41ae57: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41ae5c: test eax, eax
        if (R.zf) { pc = 0x41af88; continue; } // 41ae5e: je 0x41af88
        pc = 0x41ae64; continue;
      case 0x41ae64:
        R.push(0x5); // 41ae64: push 5
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41ae66: call 0x90cfc0
        R.edi = (R.m.u32(((R.esi + R.eax * 4 + 0x19f) | 0) >>> 0)) | 0; // 41ae6b: mov edi, dword ptr [esi + eax*4 + 0x19f]
        R.push(0x14); // 41ae72: push 0x14
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41ae74: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41ae79: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41ae7c: test eax, eax
        if (R.zf) { pc = 0x41ae84; continue; } // 41ae7e: je 0x41ae84
        pc = 0x41ae80; continue;
      case 0x41ae80:
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41ae80: test edi, edi
        if (R.zf) { pc = 0x41ae64; continue; } // 41ae82: je 0x41ae64
        pc = 0x41ae84; continue;
      case 0x41ae84:
        R.push(0x0); // 41ae84: push 0
        R.push(0x138f); // 41ae86: push 0x138f
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41ae8b: lea ecx, [esp + 0x30]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 41ae8f: call 0x77bbe0
        R.eax = (R.m.u32(((R.ebx) | 0) >>> 0)) | 0; // 41ae94: mov eax, dword ptr [ebx]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41ae96: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 41ae9a: push eax
        R.push(0x0); // 41ae9b: push 0
        R.m.w8(((R.esp + 0x118) | 0) >>> 0, 0x1); // 41ae9d: mov byte ptr [esp + 0x118], 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41aea5: call 0x785790
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 41aeaa: mov ecx, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 41aeac: push ecx
        R.push(0x1); // 41aead: push 1
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41aeaf: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41aeb3: call 0x785790
        R.push(0x2); // 41aeb8: push 2
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41aeba: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41aebf: add esp, 4
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41aec2: lea ecx, [esp + 0x28]
        R.push((R.eax >>> 0)); // 41aec6: push eax
        R.push(0x2); // 41aec7: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41aec9: call 0x785790
        R.edx = (R.m.u32(((R.ebx + 0x4) | 0) >>> 0)) | 0; // 41aece: mov edx, dword ptr [ebx + 4]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41aed1: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 41aed5: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 41aed8: push eax
        R.push(0x3); // 41aed9: push 3
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41aedb: call 0x785790
        R.ecx = (R.m.u32(((R.ebx + 0x8) | 0) >>> 0)) | 0; // 41aee0: mov ecx, dword ptr [ebx + 8]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 41aee3: mov edx, dword ptr [ecx + 0x33]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41aee6: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 41aeea: push edx
        R.push(0x4); // 41aeeb: push 4
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41aeed: call 0x785790
        R.eax = (R.m.u32(((R.ebx + 0xc) | 0) >>> 0)) | 0; // 41aef2: mov eax, dword ptr [ebx + 0xc]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 41aef5: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 41aef8: push ecx
        R.push(0x5); // 41aef9: push 5
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41aefb: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41aeff: call 0x785790
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 41af04: test edi, edi
        if (R.zf) { pc = 0x41af43; continue; } // 41af06: je 0x41af43
        pc = 0x41af08; continue;
      case 0x41af08:
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 41af08: mov edx, dword ptr [edi]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41af0a: lea ecx, [esp + 0x28]
        R.push((R.edx >>> 0)); // 41af0e: push edx
        R.push(0x6); // 41af0f: push 6
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af11: call 0x785790
        R.eax = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 41af16: mov eax, dword ptr [edi + 4]
        R.ecx = (R.m.u32(((R.eax + 0x33) | 0) >>> 0)) | 0; // 41af19: mov ecx, dword ptr [eax + 0x33]
        R.push((R.ecx >>> 0)); // 41af1c: push ecx
        R.push(0x7); // 41af1d: push 7
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41af1f: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af23: call 0x785790
        R.edx = (R.m.u32(((R.edi + 0x8) | 0) >>> 0)) | 0; // 41af28: mov edx, dword ptr [edi + 8]
        R.ecx = (((R.esp + 0x28) | 0)) | 0; // 41af2b: lea ecx, [esp + 0x28]
        R.eax = (R.m.u32(((R.edx + 0x33) | 0) >>> 0)) | 0; // 41af2f: mov eax, dword ptr [edx + 0x33]
        R.push((R.eax >>> 0)); // 41af32: push eax
        R.push(0x8); // 41af33: push 8
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af35: call 0x785790
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 41af3a: mov ecx, dword ptr [edi + 0xc]
        R.edx = (R.m.u32(((R.ecx + 0x33) | 0) >>> 0)) | 0; // 41af3d: mov edx, dword ptr [ecx + 0x33]
        R.push((R.edx >>> 0)); // 41af40: push edx
        pc = 0x41af6c; continue; // 41af41: jmp 0x41af6c
      case 0x41af43:
        R.push(0xffffffff); // 41af43: push -1
        R.push(0x6); // 41af45: push 6
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41af47: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af4b: call 0x785790
        R.push(0xffffffff); // 41af50: push -1
        R.push(0x7); // 41af52: push 7
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41af54: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af58: call 0x785790
        R.push(0xffffffff); // 41af5d: push -1
        R.push(0x8); // 41af5f: push 8
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41af61: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af65: call 0x785790
        R.push(0xffffffff); // 41af6a: push -1
        pc = 0x41af6c; continue;
      case 0x41af6c:
        R.push(0x9); // 41af6c: push 9
        R.ecx = (((R.esp + 0x30) | 0)) | 0; // 41af6e: lea ecx, [esp + 0x30]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 41af72: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 41af77: mov ecx, dword ptr [0xb7431c]
        R.eax = (((R.esp + 0x28) | 0)) | 0; // 41af7d: lea eax, [esp + 0x28]
        R.push((R.esi >>> 0)); // 41af81: push esi
        R.push((R.eax >>> 0)); // 41af82: push eax
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 41af83: call 0x7861e0
        pc = 0x41af88; continue;
      case 0x41af88:
        R.push(0x0); // 41af88: push 0
        R.push(0x0); // 41af8a: push 0
        R.push(0x1); // 41af8c: push 1
        R.push(0x0); // 41af8e: push 0
        R.push((R.esi >>> 0)); // 41af90: push esi
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 41af91: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 41af96: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41af99: test eax, eax
        if (!R.zf) { pc = 0x41b008; continue; } // 41af9b: jne 0x41b008
        pc = 0x41af9d; continue;
      case 0x41af9d:
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41af9d: mov eax, dword ptr [esi + 0xcf]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41afa3: test eax, eax
        if (R.zf) { pc = 0x41b008; continue; } // 41afa5: je 0x41b008
        pc = 0x41afa7; continue;
      case 0x41afa7:
        R.eax = (R.m.u32(((R.eax + 0x69) | 0) >>> 0)) | 0; // 41afa7: mov eax, dword ptr [eax + 0x69]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 41afaa: test eax, eax
        if (R.zf) { pc = 0x41b008; continue; } // 41afac: je 0x41b008
        pc = 0x41afae; continue;
      case 0x41afae:
        R.ecx = (((R.m.u8(((R.eax + 0x14) | 0) >>> 0)) << 24 >> 24)) | 0; // 41afae: movsx ecx, byte ptr [eax + 0x14]
        R.push((R.ecx >>> 0)); // 41afb2: push ecx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41afb3: call 0x90cfc0
        R.push(0xa); // 41afb8: push 0xa
        R.edi = ((R.eax >>> 0)) | 0; // 41afba: mov edi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41afbc: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 41afc1: add esp, 8
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 41afc4: cmp edi, eax
        if (R.cLE) { pc = 0x41b008; continue; } // 41afc6: jle 0x41b008
        pc = 0x41afc8; continue;
      case 0x41afc8:
        R.edx = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 41afc8: mov edx, dword ptr [esi + 0xcf]
        R.eax = (R.m.u32(((R.edx + 0x69) | 0) >>> 0)) | 0; // 41afce: mov eax, dword ptr [edx + 0x69]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x19) | 0) >>> 0)) & 0xff) << 0)) | 0; // 41afd1: mov cl, byte ptr [eax + 0x19]
        R.push((R.ecx >>> 0)); // 41afd4: push ecx
        R.push((R.eax >>> 0)); // 41afd5: push eax
        R.call(0x544410, { n: 2, thisEcx: false, calleeClean: false }); // 41afd6: call 0x544410
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 41afdb: movsx edx, al
        R.push((R.edx >>> 0)); // 41afde: push edx
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41afdf: call 0x90cfc0
        R.push(0x5); // 41afe4: push 5
        R.esi = ((R.eax >>> 0)) | 0; // 41afe6: mov esi, eax
        R.eax = R.c.rand(R.m.s32(R.esp >>> 0)) | 0; // 41afe8: call 0x90cfc0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 41afed: add esp, 0x10
        R.sub((R.esi >>> 0), (R.eax >>> 0), 32); // 41aff0: cmp esi, eax
        R.push(0x1); // 41aff2: push 1
        if (R.cLE) { pc = 0x41affa; continue; } // 41aff4: jle 0x41affa
        pc = 0x41aff6; continue;
      case 0x41aff6:
        R.push(0x1); // 41aff6: push 1
        pc = 0x41affc; continue; // 41aff8: jmp 0x41affc
      case 0x41affa:
        R.push(0x2); // 41affa: push 2
        pc = 0x41affc; continue;
      case 0x41affc:
        R.ecx = (R.m.u32(((0xae2a3c) | 0) >>> 0)) | 0; // 41affc: mov ecx, dword ptr [0xae2a3c]
        R.push((R.ebx >>> 0)); // 41b002: push ebx
        R.call(0x5a5980, { n: 3, thisEcx: true, calleeClean: true }); // 41b003: call 0x5a5980
        pc = 0x41b008; continue;
      case 0x41b008:
        R.ecx = (R.m.u32(((R.esp + 0x108) | 0) >>> 0)) | 0; // 41b008: mov ecx, dword ptr [esp + 0x108]
        R.edi = (R.pop()) | 0; // 41b00f: pop edi
        R.esi = (R.pop()) | 0; // 41b010: pop esi
        R.ebx = (R.pop()) | 0; // 41b011: pop ebx
        /* fs */ // 41b012: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x108, 32)) | 0; // 41b019: add esp, 0x108
        return R.ret(2); // 41b01f: ret 8
      default: throw new Error(`f_41add0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
