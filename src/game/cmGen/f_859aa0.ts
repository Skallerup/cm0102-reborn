// 0x859aa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 859bc0=1tc, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_859aa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x859aa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x859aa0:
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 859aa0: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 859aa6: push ebx
        R.push((R.ebp >>> 0)); // 859aa7: push ebp
        R.ebp = (0x5858f8) | 0; // 859aa8: mov ebp, dword ptr [0x9670f8]
        R.push((R.esi >>> 0)); // 859aae: push esi
        R.push((R.edi >>> 0)); // 859aaf: push edi
        R.edi = (0x5858e8) | 0; // 859ab0: mov edi, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 859ab6: mov dword ptr [esp + 0x10], ecx
        pc = 0x859aba; continue;
      case 0x859aba:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 859aba: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 859abe: push eax
        R.push(0xc8); // 859abf: push 0xc8
        R.callInd((R.ebp >>> 0)); // 859ac4: call ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859ac6: test eax, eax
        if (R.zf) { pc = 0x859b47; continue; } // 859ac8: je 0x859b47
        pc = 0x859aca; continue;
      case 0x859aca:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 859aca: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 859ace: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 859ad0: test al, al
        if (R.zf) { pc = 0x859b47; continue; } // 859ad2: je 0x859b47
        pc = 0x859ad4; continue;
      case 0x859ad4:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 859ad4: lea esi, [esp + 0x14]
        pc = 0x859ad8; continue;
      case 0x859ad8:
        R.push((R.esi >>> 0)); // 859ad8: push esi
        R.callInd((R.edi >>> 0)); // 859ad9: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 859adb: cmp eax, 5
        if (!R.zf) { pc = 0x859b35; continue; } // 859ade: jne 0x859b35
        pc = 0x859ae0; continue;
      case 0x859ae0:
        R.push(0x65); // 859ae0: push 0x65
        R.push(0x78); // 859ae2: push 0x78
        R.push(0x65); // 859ae4: push 0x65
        R.push(0x2e); // 859ae6: push 0x2e
        R.push(0x32); // 859ae8: push 0x32
        R.push(0x30); // 859aea: push 0x30
        R.push(0x31); // 859aec: push 0x31
        R.push(0x30); // 859aee: push 0x30
        R.push(0x6d); // 859af0: push 0x6d
        R.push(0x63); // 859af2: push 0x63
        R.push((R.esi >>> 0)); // 859af4: push esi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 859af5: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 859afc: push 0x987e00
        R.push((R.ecx >>> 0)); // 859b01: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 859b02: call 0x944c9f
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 859b07: lea edx, [esp + 0x3a4]
        R.push(0x0); // 859b0e: push 0
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 859b10: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 859b17: push edx
        R.push((R.eax >>> 0)); // 859b18: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 859b19: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 859b1e: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859b21: test eax, eax
        if (R.zf) { pc = 0x859b8d; continue; } // 859b23: je 0x859b8d
        pc = 0x859b25; continue;
      case 0x859b25:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 859b25: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 859b2c: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 859b2d: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 859b32: add esp, 4
        pc = 0x859b35; continue;
      case 0x859b35:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 859b35: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 859b38: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 859b3b: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 859b3f: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 859b43: test al, al
        if (!R.zf) { pc = 0x859ad8; continue; } // 859b45: jne 0x859ad8
        pc = 0x859b47; continue;
      case 0x859b47:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 859b47: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 859b4e: push 0x987df4
        R.push((R.eax >>> 0)); // 859b53: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 859b54: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 859b59: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 859b5c: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 859b63: push 0x987dc4
        R.push((R.ecx >>> 0)); // 859b68: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 859b69: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 859b6e: lea edx, [esp + 0xe4]
        R.push(0x1); // 859b75: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 859b77: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 859b7e: push edx
        R.push((R.eax >>> 0)); // 859b7f: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 859b80: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 859b85: add esp, 0x14
        pc = 0x859aba; continue; // 859b88: jmp 0x859aba
      case 0x859b8d:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 859b8d: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.esp + 0x488) | 0) >>> 0)) | 0; // 859b91: mov eax, dword ptr [esp + 0x488]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 859b98: test eax, eax
        R.m.w16(((R.esi) | 0) >>> 0, 0x0); // 859b9a: mov word ptr [esi], 0
        if (R.zf) { pc = 0x859ba9; continue; } // 859b9f: je 0x859ba9
        pc = 0x859ba1; continue;
      case 0x859ba1:
        R.push((R.eax >>> 0)); // 859ba1: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 859ba2: mov ecx, esi
        R.call(0x859bc0, { n: 1, thisEcx: true, calleeClean: true }); // 859ba4: call 0x859bc0
        pc = 0x859ba9; continue;
      case 0x859ba9:
        R.eax = ((R.esi >>> 0)) | 0; // 859ba9: mov eax, esi
        R.edi = (R.pop()) | 0; // 859bab: pop edi
        R.esi = (R.pop()) | 0; // 859bac: pop esi
        R.ebp = (R.pop()) | 0; // 859bad: pop ebp
        R.ebx = (R.pop()) | 0; // 859bae: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x474, 32)) | 0; // 859baf: add esp, 0x474
        return R.ret(1); // 859bb5: ret 4
      default: throw new Error(`f_859aa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
