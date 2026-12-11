// 0x785b20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5a8f60=0, 5cc7d0=0, 5e8290=9, 66f4e0=0, 787780=1tc, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_785b20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x785b20;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x785b20:
        R.esp = (R.sub((R.esp >>> 0), 0x4e0, 32)) | 0; // 785b20: sub esp, 0x4e0
        R.push((R.ebx >>> 0)); // 785b26: push ebx
        R.push((R.ebp >>> 0)); // 785b27: push ebp
        R.push((R.esi >>> 0)); // 785b28: push esi
        R.push((R.edi >>> 0)); // 785b29: push edi
        R.edi = (0x5858e8) | 0; // 785b2a: mov edi, dword ptr [0x967100]
        R.ebp = ((R.ecx >>> 0)) | 0; // 785b30: mov ebp, ecx
        pc = 0x785b32; continue;
      case 0x785b32:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 785b32: lea eax, [esp + 0x10]
        R.push((R.eax >>> 0)); // 785b36: push eax
        R.push(0xc8); // 785b37: push 0xc8
        R.api('kernel32.dll!GetLogicalDriveStringsA'); // 785b3c: call dword ptr [0x9670f8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785b42: test eax, eax
        if (R.zf) { pc = 0x785bc4; continue; } // 785b44: je 0x785bc4
        pc = 0x785b46; continue;
      case 0x785b46:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 785b46: mov al, byte ptr [esp + 0x10]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 785b4a: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 785b4c: test al, al
        if (R.zf) { pc = 0x785bc4; continue; } // 785b4e: je 0x785bc4
        pc = 0x785b50; continue;
      case 0x785b50:
        R.esi = (((R.esp + 0x10) | 0)) | 0; // 785b50: lea esi, [esp + 0x10]
        pc = 0x785b54; continue;
      case 0x785b54:
        R.push((R.esi >>> 0)); // 785b54: push esi
        R.callInd((R.edi >>> 0)); // 785b55: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 785b57: cmp eax, 5
        if (!R.zf) { pc = 0x785bb2; continue; } // 785b5a: jne 0x785bb2
        pc = 0x785b5c; continue;
      case 0x785b5c:
        R.push(0x65); // 785b5c: push 0x65
        R.push(0x78); // 785b5e: push 0x78
        R.push(0x65); // 785b60: push 0x65
        R.push(0x2e); // 785b62: push 0x2e
        R.push(0x32); // 785b64: push 0x32
        R.push(0x30); // 785b66: push 0x30
        R.push(0x31); // 785b68: push 0x31
        R.push(0x30); // 785b6a: push 0x30
        R.push(0x6d); // 785b6c: push 0x6d
        R.push(0x63); // 785b6e: push 0x63
        R.push((R.esi >>> 0)); // 785b70: push esi
        R.ecx = (((R.esp + 0x304) | 0)) | 0; // 785b71: lea ecx, [esp + 0x304]
        R.push(0x987e00); // 785b78: push 0x987e00
        R.push((R.ecx >>> 0)); // 785b7d: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 785b7e: call 0x944c9f
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 785b83: xor esi, esi
        R.edx = (((R.esp + 0x410) | 0)) | 0; // 785b85: lea edx, [esp + 0x410]
        R.push((R.esi >>> 0)); // 785b8c: push esi
        R.eax = (((R.esp + 0x310) | 0)) | 0; // 785b8d: lea eax, [esp + 0x310]
        R.push((R.edx >>> 0)); // 785b94: push edx
        R.push((R.eax >>> 0)); // 785b95: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 785b96: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 785b9b: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785b9e: test eax, eax
        if (R.zf) { pc = 0x785c0a; continue; } // 785ba0: je 0x785c0a
        pc = 0x785ba2; continue;
      case 0x785ba2:
        R.ecx = (((R.esp + 0x3dc) | 0)) | 0; // 785ba2: lea ecx, [esp + 0x3dc]
        R.push((R.ecx >>> 0)); // 785ba9: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 785baa: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 785baf: add esp, 4
        pc = 0x785bb2; continue;
      case 0x785bb2:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 785bb2: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 785bb5: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x10) | 0) >>> 0)) & 0xff) << 0)) | 0; // 785bb8: mov al, byte ptr [esp + edx + 0x10]
        R.esi = (((R.esp + R.edx + 0x10) | 0)) | 0; // 785bbc: lea esi, [esp + edx + 0x10]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 785bc0: test al, al
        if (!R.zf) { pc = 0x785b54; continue; } // 785bc2: jne 0x785b54
        pc = 0x785bc4; continue;
      case 0x785bc4:
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 785bc4: lea eax, [esp + 0xd8]
        R.push(0x987df4); // 785bcb: push 0x987df4
        R.push((R.eax >>> 0)); // 785bd0: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 785bd1: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 785bd6: add esp, 8
        R.ecx = (((R.esp + 0x1d8) | 0)) | 0; // 785bd9: lea ecx, [esp + 0x1d8]
        R.push(0x987dc4); // 785be0: push 0x987dc4
        R.push((R.ecx >>> 0)); // 785be5: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 785be6: call 0x66f4e0
        R.edx = (((R.esp + 0x1e0) | 0)) | 0; // 785beb: lea edx, [esp + 0x1e0]
        R.push(0x1); // 785bf2: push 1
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 785bf4: lea eax, [esp + 0xe4]
        R.push((R.edx >>> 0)); // 785bfb: push edx
        R.push((R.eax >>> 0)); // 785bfc: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 785bfd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785c02: add esp, 0x14
        pc = 0x785b32; continue; // 785c05: jmp 0x785b32
      case 0x785c0a:
        R.eax = (R.m.u32(((R.esp + 0x4f4) | 0) >>> 0)) | 0; // 785c0a: mov eax, dword ptr [esp + 0x4f4]
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 785c11: cmp eax, esi
        if (R.zf) { pc = 0x785c25; continue; } // 785c13: je 0x785c25
        pc = 0x785c15; continue;
      case 0x785c15:
        R.push((R.eax >>> 0)); // 785c15: push eax
        R.ecx = ((R.ebp >>> 0)) | 0; // 785c16: mov ecx, ebp
        R.call(0x787780, { n: 1, thisEcx: true, calleeClean: true }); // 785c18: call 0x787780
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 785c1d: test eax, eax
        if (!R.zf) { pc = 0x785ce4; continue; } // 785c1f: jne 0x785ce4
        pc = 0x785c25; continue;
      case 0x785c25:
        R.push(0xc0); // 785c25: push 0xc0
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.esi >>> 0)); // 785c2a: mov dword ptr [ebp + 4], esi
        R.m.w32(((R.ebp) | 0) >>> 0, (R.esi >>> 0)); // 785c2d: mov dword ptr [ebp], esi
        R.m.w32(((R.ebp + 0xc) | 0) >>> 0, 0x10); // 785c30: mov dword ptr [ebp + 0xc], 0x10
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 785c37: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 785c3c: add esp, 4
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 785c3f: cmp eax, esi
        R.m.w32(((R.ebp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 785c41: mov dword ptr [ebp + 8], eax
        if (!R.zf) { pc = 0x785cb9; continue; } // 785c44: jne 0x785cb9
        pc = 0x785c46; continue;
      case 0x785c46:
        R.ecx = (((R.esp + 0xd8) | 0)) | 0; // 785c46: lea ecx, [esp + 0xd8]
        R.edx = (((R.esp + 0x1d8) | 0)) | 0; // 785c4d: lea edx, [esp + 0x1d8]
        R.push((R.ecx >>> 0)); // 785c54: push ecx
        R.push((R.edx >>> 0)); // 785c55: push edx
        R.push((R.esi >>> 0)); // 785c56: push esi
        R.push((R.esi >>> 0)); // 785c57: push esi
        R.push(0xa693ec); // 785c58: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 785c5d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 785c62: add esp, 0x14
        R.eax = (((R.esp + 0xd8) | 0)) | 0; // 785c65: lea eax, [esp + 0xd8]
        R.ecx = (((R.esp + 0x1d8) | 0)) | 0; // 785c6c: lea ecx, [esp + 0x1d8]
        R.push(0x1ef9); // 785c73: push 0x1ef9
        R.push((R.eax >>> 0)); // 785c78: push eax
        R.push((R.ecx >>> 0)); // 785c79: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 785c7a: call 0x90d130
        R.push((R.eax >>> 0)); // 785c7f: push eax
        R.push(0x9870e8); // 785c80: push 0x9870e8
        R.push(0xae24d0); // 785c85: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 785c8a: call 0x944c9f
        R.push((R.esi >>> 0)); // 785c8f: push esi
        R.push(0xae24d0); // 785c90: push 0xae24d0
        R.push(0x9870e0); // 785c95: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 785c9a: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 785c9f: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 785ca2: mov dword ptr [0xb67a34], esi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 785ca8: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 785cad: call 0x5a8f60
        R.push(0xffffffff); // 785cb2: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 785cb4: call 0x945934
        pc = 0x785cb9; continue;
      case 0x785cb9:
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 785cb9: mov eax, dword ptr [ebp + 0xc]
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 785cbc: xor ecx, ecx
        R.sub((R.eax >>> 0), (R.esi >>> 0), 32); // 785cbe: cmp eax, esi
        if (R.cLE) { pc = 0x785ce1; continue; } // 785cc0: jle 0x785ce1
        pc = 0x785cc2; continue;
      case 0x785cc2:
        R.edx = (R.logic((R.edx >>> 0) ^ (R.edx >>> 0), 32)) | 0; // 785cc2: xor edx, edx
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 785cc4: or edi, 0xffffffff
        pc = 0x785cc7; continue;
      case 0x785cc7:
        R.ebx = (R.m.u32(((R.ebp + 0x8) | 0) >>> 0)) | 0; // 785cc7: mov ebx, dword ptr [ebp + 8]
        R.eax = ((R.edx >>> 0)) | 0; // 785cca: mov eax, edx
        R.eax = (R.add((R.eax >>> 0), (R.ebx >>> 0), 32)) | 0; // 785ccc: add eax, ebx
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 785cce: inc ecx
        R.edx = (R.add((R.edx >>> 0), 0xc, 32)) | 0; // 785ccf: add edx, 0xc
        R.m.w32(((R.eax) | 0) >>> 0, (R.edi >>> 0)); // 785cd2: mov dword ptr [eax], edi
        R.m.w32(((R.eax + 0x4) | 0) >>> 0, (R.edi >>> 0)); // 785cd4: mov dword ptr [eax + 4], edi
        R.m.w32(((R.eax + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 785cd7: mov dword ptr [eax + 8], esi
        R.eax = (R.m.u32(((R.ebp + 0xc) | 0) >>> 0)) | 0; // 785cda: mov eax, dword ptr [ebp + 0xc]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 785cdd: cmp ecx, eax
        if (R.cL) { pc = 0x785cc7; continue; } // 785cdf: jl 0x785cc7
        pc = 0x785ce1; continue;
      case 0x785ce1:
        R.m.w32(((R.ebp + 0x10) | 0) >>> 0, (R.esi >>> 0)); // 785ce1: mov dword ptr [ebp + 0x10], esi
        pc = 0x785ce4; continue;
      case 0x785ce4:
        R.edi = (R.pop()) | 0; // 785ce4: pop edi
        R.eax = ((R.ebp >>> 0)) | 0; // 785ce5: mov eax, ebp
        R.esi = (R.pop()) | 0; // 785ce7: pop esi
        R.ebp = (R.pop()) | 0; // 785ce8: pop ebp
        R.ebx = (R.pop()) | 0; // 785ce9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x4e0, 32)) | 0; // 785cea: add esp, 0x4e0
        return R.ret(1); // 785cf0: ret 4
      default: throw new Error(`f_785b20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
