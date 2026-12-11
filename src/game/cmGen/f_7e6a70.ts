// 0x7e6a70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5abc30=1tc, 5ae6a0=3c, 68d020=0t, 68d040=8t, 68d0d0=2tc, 68d1b0=0t, 7e6ba0=2c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7e6a70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7e6a70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7e6a70:
        R.push(0xffffffff); // 7e6a70: push -1
        R.push(0x9607c8); // 7e6a72: push 0x9607c8
        R.eax = (0) | 0; // 7e6a77: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 7e6a7d: push eax
        /* fs */ // 7e6a7e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 7e6a85: sub esp, 0x14
        R.push((R.ebx >>> 0)); // 7e6a88: push ebx
        R.push((R.ebp >>> 0)); // 7e6a89: push ebp
        R.ebp = ((R.ecx >>> 0)) | 0; // 7e6a8a: mov ebp, ecx
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7e6a8c: lea ecx, [esp + 0xc]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 7e6a90: call 0x68d020
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6a95: mov al, byte ptr [0xb64738]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7e6a9a: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7e6a9c: test al, al
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, 0x0); // 7e6a9e: mov dword ptr [esp + 0x24], 0
        R.m.w8(((R.esp + 0x8) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e6aa6: mov byte ptr [esp + 8], bl
        if (R.cLE) { pc = 0x7e6b46; continue; } // 7e6aaa: jle 0x7e6b46
        pc = 0x7e6ab0; continue;
      case 0x7e6ab0:
        R.push((R.esi >>> 0)); // 7e6ab0: push esi
        R.push((R.edi >>> 0)); // 7e6ab1: push edi
        pc = 0x7e6ab2; continue;
      case 0x7e6ab2:
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7e6ab2: mov eax, dword ptr [esp + 0x10]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((0xae2c88) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6ab6: mov cl, byte ptr [0xae2c88]
        R.push((R.eax >>> 0)); // 7e6abc: push eax
        R.push((R.ecx >>> 0)); // 7e6abd: push ecx
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e6abe: mov ecx, dword ptr [0xae2a58]
        R.push(0xae2c90); // 7e6ac4: push 0xae2c90
        R.call(0x5ae6a0, { n: 3, thisEcx: false, calleeClean: true }); // 7e6ac9: call 0x5ae6a0
        R.edi = ((R.eax >>> 0)) | 0; // 7e6ace: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 7e6ad0: test edi, edi
        if (R.zf) { pc = 0x7e6b31; continue; } // 7e6ad2: je 0x7e6b31
        pc = 0x7e6ad4; continue;
      case 0x7e6ad4:
        R.edx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 7e6ad4: mov edx, dword ptr [edi + 2]
        R.ecx = ((R.edi >>> 0)) | 0; // 7e6ad7: mov ecx, edi
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 7e6ad9: mov dword ptr [edi + 0xa], edx
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e6adc: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 7e6ae1: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e6ae3: test esi, esi
        if (R.zf) { pc = 0x7e6b31; continue; } // 7e6ae5: je 0x7e6b31
        pc = 0x7e6ae7; continue;
      case 0x7e6ae7:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 7e6ae7: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6aea: test eax, eax
        if (R.zf) { pc = 0x7e6b24; continue; } // 7e6aec: je 0x7e6b24
        pc = 0x7e6aee; continue;
      case 0x7e6aee:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7e6aee: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 7e6af0: mov ecx, dword ptr [0x9cf684]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7e6af6: cmp eax, ecx
        if (R.zf) { pc = 0x7e6b0a; continue; } // 7e6af8: je 0x7e6b0a
        pc = 0x7e6afa; continue;
      case 0x7e6afa:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf5d8) | 0) >>> 0), 32); // 7e6afa: cmp eax, dword ptr [0x9cf5d8]
        if (R.zf) { pc = 0x7e6b0a; continue; } // 7e6b00: je 0x7e6b0a
        pc = 0x7e6b02; continue;
      case 0x7e6b02:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf548) | 0) >>> 0), 32); // 7e6b02: cmp eax, dword ptr [0x9cf548]
        if (!R.zf) { pc = 0x7e6b24; continue; } // 7e6b08: jne 0x7e6b24
        pc = 0x7e6b0a; continue;
      case 0x7e6b0a:
        R.push(0x0); // 7e6b0a: push 0
        R.push((R.esi >>> 0)); // 7e6b0c: push esi
        R.ecx = ((R.ebp >>> 0)) | 0; // 7e6b0d: mov ecx, ebp
        R.call(0x7e6ba0, { n: 2, thisEcx: false, calleeClean: true }); // 7e6b0f: call 0x7e6ba0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6b14: test eax, eax
        if (!R.zf) { pc = 0x7e6b24; continue; } // 7e6b16: jne 0x7e6b24
        pc = 0x7e6b18; continue;
      case 0x7e6b18:
        R.push(0x4f); // 7e6b18: push 0x4f
        R.push((R.esi >>> 0)); // 7e6b1a: push esi
        R.ecx = (((R.esp + 0x1c) | 0)) | 0; // 7e6b1b: lea ecx, [esp + 0x1c]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 7e6b1f: call 0x68d0d0
        pc = 0x7e6b24; continue;
      case 0x7e6b24:
        R.ecx = ((R.edi >>> 0)) | 0; // 7e6b24: mov ecx, edi
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e6b26: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 7e6b2b: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 7e6b2d: test esi, esi
        if (!R.zf) { pc = 0x7e6ae7; continue; } // 7e6b2f: jne 0x7e6ae7
        pc = 0x7e6b31; continue;
      case 0x7e6b31:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((0xb64738) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7e6b31: mov al, byte ptr [0xb64738]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.incdec(((R.ebx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 7e6b36: inc bl
        R.sub(((R.ebx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 7e6b38: cmp bl, al
        R.m.w8(((R.esp + 0x10) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7e6b3a: mov byte ptr [esp + 0x10], bl
        if (R.cL) { pc = 0x7e6ab2; continue; } // 7e6b3e: jl 0x7e6ab2
        pc = 0x7e6b44; continue;
      case 0x7e6b44:
        R.edi = (R.pop()) | 0; // 7e6b44: pop edi
        R.esi = (R.pop()) | 0; // 7e6b45: pop esi
        pc = 0x7e6b46; continue;
      case 0x7e6b46:
        R.eax = (R.m.u32(((R.esp + 0xe) | 0) >>> 0)) | 0; // 7e6b46: mov eax, dword ptr [esp + 0xe]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7e6b4a: lea ecx, [esp + 0xc]
        R.m.w32(((R.esp + 0x16) | 0) >>> 0, (R.eax >>> 0)); // 7e6b4e: mov dword ptr [esp + 0x16], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e6b52: call 0x68d1b0
        R.ebp = (R.pop()) | 0; // 7e6b57: pop ebp
        R.ebx = (R.pop()) | 0; // 7e6b58: pop ebx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6b59: test eax, eax
        if (R.zf) { pc = 0x7e6b76; continue; } // 7e6b5b: je 0x7e6b76
        pc = 0x7e6b5d; continue;
      case 0x7e6b5d:
        R.ecx = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 7e6b5d: mov ecx, dword ptr [0xae2a58]
        R.push((R.eax >>> 0)); // 7e6b63: push eax
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 7e6b64: call 0x5abc30
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7e6b69: lea ecx, [esp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 7e6b6d: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7e6b72: test eax, eax
        if (!R.zf) { pc = 0x7e6b5d; continue; } // 7e6b74: jne 0x7e6b5d
        pc = 0x7e6b76; continue;
      case 0x7e6b76:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7e6b76: lea ecx, [esp + 4]
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, 0xffffffff); // 7e6b7a: mov dword ptr [esp + 0x1c], 0xffffffff
        R.call(0x68d040, { n: 8, thisEcx: true, calleeClean: false }); // 7e6b82: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7e6b87: mov ecx, dword ptr [esp + 0x14]
        /* fs */ // 7e6b8b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x20, 32)) | 0; // 7e6b92: add esp, 0x20
        return R.ret(0); // 7e6b95: ret 
      default: throw new Error(`f_7e6a70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
