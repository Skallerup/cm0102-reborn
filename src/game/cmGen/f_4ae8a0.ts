// 0x4ae8a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 68d020=0t, 68d0d0=2tc, 68d1b0=0t, 90d130=0, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ae8a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ae8a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ae8a0:
        R.eax = (0) | 0; // 4ae8a0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 4ae8a6: push -1
        R.push(0x9568ee); // 4ae8a8: push 0x9568ee
        R.push((R.eax >>> 0)); // 4ae8ad: push eax
        /* fs */ // 4ae8ae: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x4d4, 32)) | 0; // 4ae8b5: sub esp, 0x4d4
        R.push((R.ebx >>> 0)); // 4ae8bb: push ebx
        R.push((R.ebp >>> 0)); // 4ae8bc: push ebp
        R.push((R.esi >>> 0)); // 4ae8bd: push esi
        R.esi = (R.m.u32(((R.esp + 0x4f0) | 0) >>> 0)) | 0; // 4ae8be: mov esi, dword ptr [esp + 0x4f0]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 4ae8c5: xor ebx, ebx
        R.push((R.edi >>> 0)); // 4ae8c7: push edi
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 4ae8c8: cmp esi, ebx
        R.ebp = ((R.ecx >>> 0)) | 0; // 4ae8ca: mov ebp, ecx
        if (!R.zf) { pc = 0x4ae907; continue; } // 4ae8cc: jne 0x4ae907
        pc = 0x4ae8ce; continue;
      case 0x4ae8ce:
        R.eax = (((R.esp + 0xe4) | 0)) | 0; // 4ae8ce: lea eax, [esp + 0xe4]
        R.ecx = (((R.esp + 0x1e4) | 0)) | 0; // 4ae8d5: lea ecx, [esp + 0x1e4]
        R.push((R.eax >>> 0)); // 4ae8dc: push eax
        R.push((R.ecx >>> 0)); // 4ae8dd: push ecx
        R.push((R.ebx >>> 0)); // 4ae8de: push ebx
        R.push((R.ebx >>> 0)); // 4ae8df: push ebx
        R.push(0x99ebd8); // 4ae8e0: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ae8e5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae8ea: add esp, 0x14
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4ae8ed: lea edx, [esp + 0xe4]
        R.eax = (((R.esp + 0x1e4) | 0)) | 0; // 4ae8f4: lea eax, [esp + 0x1e4]
        R.push(0xe3); // 4ae8fb: push 0xe3
        R.push((R.edx >>> 0)); // 4ae900: push edx
        R.push((R.eax >>> 0)); // 4ae901: push eax
        pc = 0x4ae9c3; continue; // 4ae902: jmp 0x4ae9c3
      case 0x4ae907:
        R.edi = ((R.esi >>> 0)) | 0; // 4ae907: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4ae909: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae90c: xor eax, eax
        R.str('repne scasb'); // 4ae90e: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4ae910: not ecx
        R.sub((R.ecx >>> 0), 0xc8, 32); // 4ae912: cmp ecx, 0xc8
        if (R.cBE) { pc = 0x4ae950; continue; } // 4ae918: jbe 0x4ae950
        pc = 0x4ae91a; continue;
      case 0x4ae91a:
        R.ecx = (((R.esp + 0x1e4) | 0)) | 0; // 4ae91a: lea ecx, [esp + 0x1e4]
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 4ae921: lea edx, [esp + 0xe4]
        R.push((R.ecx >>> 0)); // 4ae928: push ecx
        R.push((R.edx >>> 0)); // 4ae929: push edx
        R.push((R.ebx >>> 0)); // 4ae92a: push ebx
        R.push((R.ebx >>> 0)); // 4ae92b: push ebx
        R.push(0x99ebd8); // 4ae92c: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ae931: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae936: add esp, 0x14
        R.eax = (((R.esp + 0x1e4) | 0)) | 0; // 4ae939: lea eax, [esp + 0x1e4]
        R.ecx = (((R.esp + 0xe4) | 0)) | 0; // 4ae940: lea ecx, [esp + 0xe4]
        R.push(0xeb); // 4ae947: push 0xeb
        R.push((R.eax >>> 0)); // 4ae94c: push eax
        R.push((R.ecx >>> 0)); // 4ae94d: push ecx
        pc = 0x4ae9c3; continue; // 4ae94e: jmp 0x4ae9c3
      case 0x4ae950:
        R.sub(R.m.u32(((R.ebp + 0x4) | 0) >>> 0), (R.ebx >>> 0), 32); // 4ae950: cmp dword ptr [ebp + 4], ebx
        if (!R.zf) { pc = 0x4ae9f8; continue; } // 4ae953: jne 0x4ae9f8
        pc = 0x4ae959; continue;
      case 0x4ae959:
        R.push(0xe); // 4ae959: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4ae95b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae960: add esp, 4
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4ae963: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4ae967: cmp eax, ebx
        R.m.w32(((R.esp + 0x4ec) | 0) >>> 0, (R.ebx >>> 0)); // 4ae969: mov dword ptr [esp + 0x4ec], ebx
        if (R.zf) { pc = 0x4ae97b; continue; } // 4ae970: je 0x4ae97b
        pc = 0x4ae972; continue;
      case 0x4ae972:
        R.ecx = ((R.eax >>> 0)) | 0; // 4ae972: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4ae974: call 0x68d020
        pc = 0x4ae97d; continue; // 4ae979: jmp 0x4ae97d
      case 0x4ae97b:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae97b: xor eax, eax
        pc = 0x4ae97d; continue;
      case 0x4ae97d:
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4ae97d: cmp eax, ebx
        R.m.w32(((R.esp + 0x4ec) | 0) >>> 0, 0xffffffff); // 4ae97f: mov dword ptr [esp + 0x4ec], 0xffffffff
        R.m.w32(((R.ebp + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4ae98a: mov dword ptr [ebp + 4], eax
        if (!R.zf) { pc = 0x4ae9f8; continue; } // 4ae98d: jne 0x4ae9f8
        pc = 0x4ae98f; continue;
      case 0x4ae98f:
        R.edx = (((R.esp + 0x2e4) | 0)) | 0; // 4ae98f: lea edx, [esp + 0x2e4]
        R.eax = (((R.esp + 0x3e4) | 0)) | 0; // 4ae996: lea eax, [esp + 0x3e4]
        R.push((R.edx >>> 0)); // 4ae99d: push edx
        R.push((R.eax >>> 0)); // 4ae99e: push eax
        R.push((R.ebx >>> 0)); // 4ae99f: push ebx
        R.push((R.ebx >>> 0)); // 4ae9a0: push ebx
        R.push(0x99ebd8); // 4ae9a1: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ae9a6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae9ab: add esp, 0x14
        R.ecx = (((R.esp + 0x2e4) | 0)) | 0; // 4ae9ae: lea ecx, [esp + 0x2e4]
        R.edx = (((R.esp + 0x3e4) | 0)) | 0; // 4ae9b5: lea edx, [esp + 0x3e4]
        R.push(0xf7); // 4ae9bc: push 0xf7
        R.push((R.ecx >>> 0)); // 4ae9c1: push ecx
        R.push((R.edx >>> 0)); // 4ae9c2: push edx
        pc = 0x4ae9c3; continue;
      case 0x4ae9c3:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ae9c3: call 0x90d130
        R.push((R.eax >>> 0)); // 4ae9c8: push eax
        R.push(0x9870e8); // 4ae9c9: push 0x9870e8
        R.push(0xae24d0); // 4ae9ce: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ae9d3: call 0x944c9f
        R.push((R.ebx >>> 0)); // 4ae9d8: push ebx
        R.push(0xae24d0); // 4ae9d9: push 0xae24d0
        R.push(0x9870e0); // 4ae9de: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ae9e3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ae9e8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 4ae9eb: mov dword ptr [0xb67a34], ebx
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae9f1: xor eax, eax
        pc = 0x4aeaad; continue; // 4ae9f3: jmp 0x4aeaad
      case 0x4ae9f8:
        R.eax = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4ae9f8: mov eax, dword ptr [ebp + 4]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 4ae9fb: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 4ae9fe: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4aea01: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4aea04: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 4aea09: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 4aea0b: cmp edi, ebx
        if (R.zf) { pc = 0x4aea57; continue; } // 4aea0d: je 0x4aea57
        pc = 0x4aea0f; continue;
      case 0x4aea0f:
        R.ecx = ((R.edi >>> 0)) | 0; // 4aea0f: mov ecx, edi
        pc = 0x4aea11; continue;
      case 0x4aea11:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4aea11: mov al, byte ptr [ecx]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aea13: mov dl, al
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi) | 0) >>> 0), 8); // 4aea15: cmp al, byte ptr [esi]
        if (!R.zf) { pc = 0x4aea35; continue; } // 4aea17: jne 0x4aea35
        pc = 0x4aea19; continue;
      case 0x4aea19:
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4aea19: cmp dl, bl
        if (R.zf) { pc = 0x4aea31; continue; } // 4aea1b: je 0x4aea31
        pc = 0x4aea1d; continue;
      case 0x4aea1d:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x1) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4aea1d: mov al, byte ptr [ecx + 1]
        R.edx = ((R.edx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4aea20: mov dl, al
        R.sub(((R.eax >>> 0) & 0xff), R.m.u8(((R.esi + 0x1) | 0) >>> 0), 8); // 4aea22: cmp al, byte ptr [esi + 1]
        if (!R.zf) { pc = 0x4aea35; continue; } // 4aea25: jne 0x4aea35
        pc = 0x4aea27; continue;
      case 0x4aea27:
        R.ecx = (R.add((R.ecx >>> 0), 0x2, 32)) | 0; // 4aea27: add ecx, 2
        R.esi = (R.add((R.esi >>> 0), 0x2, 32)) | 0; // 4aea2a: add esi, 2
        R.sub(((R.edx >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 4aea2d: cmp dl, bl
        if (!R.zf) { pc = 0x4aea11; continue; } // 4aea2f: jne 0x4aea11
        pc = 0x4aea31; continue;
      case 0x4aea31:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 4aea31: xor ecx, ecx
        pc = 0x4aea3a; continue; // 4aea33: jmp 0x4aea3a
      case 0x4aea35:
        R.ecx = (R.sub((R.ecx >>> 0), (R.ecx >>> 0), 32, R.cf ? 1 : 0)) | 0; // 4aea35: sbb ecx, ecx
        R.ecx = (R.sub((R.ecx >>> 0), 0xffffffff, 32, R.cf ? 1 : 0)) | 0; // 4aea37: sbb ecx, -1
        pc = 0x4aea3a; continue;
      case 0x4aea3a:
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 4aea3a: cmp ecx, ebx
        if (R.zf) { pc = 0x4aeac8; continue; } // 4aea3c: je 0x4aeac8
        pc = 0x4aea42; continue;
      case 0x4aea42:
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4aea42: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 4aea45: call 0x68d1b0
        R.esi = (R.m.u32(((R.esp + 0x4f4) | 0) >>> 0)) | 0; // 4aea4a: mov esi, dword ptr [esp + 0x4f4]
        R.edi = ((R.eax >>> 0)) | 0; // 4aea51: mov edi, eax
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 4aea53: cmp edi, ebx
        if (!R.zf) { pc = 0x4aea0f; continue; } // 4aea55: jne 0x4aea0f
        pc = 0x4aea57; continue;
      case 0x4aea57:
        R.edi = ((R.esi >>> 0)) | 0; // 4aea57: mov edi, esi
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4aea59: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aea5c: xor eax, eax
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 4aea5e: lea edx, [esp + 0x14]
        R.str('repne scasb'); // 4aea62: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4aea64: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4aea66: sub edi, ecx
        R.push(0xd0); // 4aea68: push 0xd0
        R.eax = ((R.ecx >>> 0)) | 0; // 4aea6d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4aea6f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 4aea71: mov edi, edx
        R.edx = (R.m.u32(((R.esp + 0x500) | 0) >>> 0)) | 0; // 4aea73: mov edx, dword ptr [esp + 0x500]
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4aea7a: shr ecx, 2
        R.str('rep movsd'); // 4aea7d: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4aea7f: mov ecx, eax
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 4aea81: lea eax, [esp + 0x18]
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4aea85: and ecx, 3
        R.push((R.eax >>> 0)); // 4aea88: push eax
        R.str('rep movsb'); // 4aea89: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.ecx = (R.m.u32(((R.esp + 0x500) | 0) >>> 0)) | 0; // 4aea8b: mov ecx, dword ptr [esp + 0x500]
        R.m.w32(((R.esp + 0xe8) | 0) >>> 0, (R.edx >>> 0)); // 4aea92: mov dword ptr [esp + 0xe8], edx
        R.m.w32(((R.esp + 0xe4) | 0) >>> 0, (R.ecx >>> 0)); // 4aea99: mov dword ptr [esp + 0xe4], ecx
        R.ecx = (R.m.u32(((R.ebp + 0x4) | 0) >>> 0)) | 0; // 4aeaa0: mov ecx, dword ptr [ebp + 4]
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 4aeaa3: call 0x68d0d0
        pc = 0x4aeaa8; continue;
      case 0x4aeaa8:
        R.eax = (0x1) | 0; // 4aeaa8: mov eax, 1
        pc = 0x4aeaad; continue;
      case 0x4aeaad:
        R.ecx = (R.m.u32(((R.esp + 0x4e4) | 0) >>> 0)) | 0; // 4aeaad: mov ecx, dword ptr [esp + 0x4e4]
        R.edi = (R.pop()) | 0; // 4aeab4: pop edi
        R.esi = (R.pop()) | 0; // 4aeab5: pop esi
        R.ebp = (R.pop()) | 0; // 4aeab6: pop ebp
        R.ebx = (R.pop()) | 0; // 4aeab7: pop ebx
        /* fs */ // 4aeab8: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x4e0, 32)) | 0; // 4aeabf: add esp, 0x4e0
        return R.ret(3); // 4aeac5: ret 0xc
      case 0x4aeac8:
        R.ecx = (R.m.u32(((R.edi + 0xc8) | 0) >>> 0)) | 0; // 4aeac8: mov ecx, dword ptr [edi + 0xc8]
        R.eax = (R.m.u32(((R.esp + 0x4f8) | 0) >>> 0)) | 0; // 4aeace: mov eax, dword ptr [esp + 0x4f8]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4aead5: cmp ecx, eax
        if (!R.zf) { pc = 0x4aeaea; continue; } // 4aead7: jne 0x4aeaea
        pc = 0x4aead9; continue;
      case 0x4aead9:
        R.edx = (R.m.u32(((R.edi + 0xcc) | 0) >>> 0)) | 0; // 4aead9: mov edx, dword ptr [edi + 0xcc]
        R.eax = (R.m.u32(((R.esp + 0x4fc) | 0) >>> 0)) | 0; // 4aeadf: mov eax, dword ptr [esp + 0x4fc]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 4aeae6: cmp edx, eax
        if (R.zf) { pc = 0x4aeaa8; continue; } // 4aeae8: je 0x4aeaa8
        pc = 0x4aeaea; continue;
      case 0x4aeaea:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4aeaea: xor eax, eax
        pc = 0x4aeaad; continue; // 4aeaec: jmp 0x4aeaad
      default: throw new Error(`f_4ae8a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
