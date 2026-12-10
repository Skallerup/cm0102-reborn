// 0x8e8a60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 4cf6d0=1tc, 53b900=1, 5c6710=1tc, 7e6f20=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e8a60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e8a60;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e8a60:
        R.eax = (R.m.u32(((R.ecx + 0x15) | 0) >>> 0)) | 0; // 8e8a60: mov eax, dword ptr [ecx + 0x15]
        R.push((R.ebx >>> 0)); // 8e8a63: push ebx
        R.ebx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8e8a64: mov ebx, dword ptr [esp + 0xc]
        R.push((R.esi >>> 0)); // 8e8a68: push esi
        R.push((R.edi >>> 0)); // 8e8a69: push edi
        R.edi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8e8a6a: mov edi, dword ptr [esp + 0x10]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8a6e: test eax, eax
        if (!R.zf) { pc = 0x8e8ac7; continue; } // 8e8a70: jne 0x8e8ac7
        pc = 0x8e8a72; continue;
      case 0x8e8a72:
        R.eax = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8e8a72: mov eax, dword ptr [ebx + 0x14]
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 8e8a75: mov ecx, dword ptr [0xb74434]
        R.push((R.eax >>> 0)); // 8e8a7b: push eax
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 8e8a7c: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8a81: test eax, eax
        if (!R.zf) { pc = 0x8e8ac7; continue; } // 8e8a83: jne 0x8e8ac7
        pc = 0x8e8a85; continue;
      case 0x8e8a85:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8e8a85: mov ecx, dword ptr [ebx + 0x14]
        R.push((R.ecx >>> 0)); // 8e8a88: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8e8a89: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 8e8a8f: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8a94: test eax, eax
        if (!R.zf) { pc = 0x8e8ac7; continue; } // 8e8a96: jne 0x8e8ac7
        pc = 0x8e8a98; continue;
      case 0x8e8a98:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8a98: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e8a9e: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8a9f: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8aa4: test eax, eax
        if (R.zf) { pc = 0x8e8ac7; continue; } // 8e8aa6: je 0x8e8ac7
        pc = 0x8e8aa8; continue;
      case 0x8e8aa8:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8aa8: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e8aae: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8aaf: call 0x4cf5a0
        R.edx = ((R.edx & 0xffffff00) | (((R.m.u8(((R.eax + 0x35) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8ab4: mov dl, byte ptr [eax + 0x35]
        R.edx = ((R.edx & 0xffffff00) | (((R.logic(((R.edx >>> 0) & 0xff) & 0x3f, 8)) & 0xff) << 0)) | 0; // 8e8ab7: and dl, 0x3f
        R.sub(((R.edx >>> 0) & 0xff), 0x5, 8); // 8e8aba: cmp dl, 5
        if (!R.zf) { pc = 0x8e8ac7; continue; } // 8e8abd: jne 0x8e8ac7
        pc = 0x8e8abf; continue;
      case 0x8e8abf:
        R.edi = (R.pop()) | 0; // 8e8abf: pop edi
        R.esi = (R.pop()) | 0; // 8e8ac0: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 8e8ac1: mov al, 3
        R.ebx = (R.pop()) | 0; // 8e8ac3: pop ebx
        return R.ret(2); // 8e8ac4: ret 8
      case 0x8e8ac7:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8ac7: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e8acd: push edi
        R.call(0x4cf6d0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8ace: call 0x4cf6d0
        R.esi = ((R.eax >>> 0)) | 0; // 8e8ad3: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 8e8ad5: test esi, esi
        if (R.zf) { pc = 0x8e8bbc; continue; } // 8e8ad7: je 0x8e8bbc
        pc = 0x8e8add; continue;
      case 0x8e8add:
        R.eax = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 8e8add: mov eax, dword ptr [ebx + 0x1c]
        R.push((R.eax >>> 0)); // 8e8ae0: push eax
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 8e8ae1: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8e8ae6: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8ae9: test eax, eax
        if (!R.zf) { pc = 0x8e8bbc; continue; } // 8e8aeb: jne 0x8e8bbc
        pc = 0x8e8af1; continue;
      case 0x8e8af1:
        R.eax = (R.m.u32(((R.edi + 0x39) | 0) >>> 0)) | 0; // 8e8af1: mov eax, dword ptr [edi + 0x39]
        R.ecx = (R.m.u32(((R.ebx + 0x1c) | 0) >>> 0)) | 0; // 8e8af4: mov ecx, dword ptr [ebx + 0x1c]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 8e8af7: cmp eax, ecx
        if (R.zf) { pc = 0x8e8b04; continue; } // 8e8af9: je 0x8e8b04
        pc = 0x8e8afb; continue;
      case 0x8e8afb:
        R.sub((R.eax >>> 0), R.m.u32(((R.ebx + 0x20) | 0) >>> 0), 32); // 8e8afb: cmp eax, dword ptr [ebx + 0x20]
        if (!R.zf) { pc = 0x8e8bbc; continue; } // 8e8afe: jne 0x8e8bbc
        pc = 0x8e8b04; continue;
      case 0x8e8b04:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x1c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8b04: mov cl, byte ptr [esi + 0x1c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 8e8b07: test cl, cl
        if (!R.zf) { pc = 0x8e8b45; continue; } // 8e8b09: jne 0x8e8b45
        pc = 0x8e8b0b; continue;
      case 0x8e8b0b:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8e8b0b: mov ecx, dword ptr [ebx + 0x14]
        R.edx = (R.m.u32(((R.eax + 0x57) | 0) >>> 0)) | 0; // 8e8b0e: mov edx, dword ptr [eax + 0x57]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8e8b11: cmp ecx, edx
        if (R.zf) { pc = 0x8e8b45; continue; } // 8e8b13: je 0x8e8b45
        pc = 0x8e8b15; continue;
      case 0x8e8b15:
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x5b) | 0) >>> 0), 32); // 8e8b15: cmp ecx, dword ptr [eax + 0x5b]
        if (R.zf) { pc = 0x8e8b45; continue; } // 8e8b18: je 0x8e8b45
        pc = 0x8e8b1a; continue;
      case 0x8e8b1a:
        R.push((R.ecx >>> 0)); // 8e8b1a: push ecx
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8e8b1b: mov ecx, dword ptr [0xae2c74]
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 8e8b21: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8b26: test eax, eax
        if (!R.zf) { pc = 0x8e8b45; continue; } // 8e8b28: jne 0x8e8b45
        pc = 0x8e8b2a; continue;
      case 0x8e8b2a:
        R.ecx = (R.m.u32(((R.ebx + 0x14) | 0) >>> 0)) | 0; // 8e8b2a: mov ecx, dword ptr [ebx + 0x14]
        R.push((R.ecx >>> 0)); // 8e8b2d: push ecx
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 8e8b2e: mov ecx, dword ptr [0xb74434]
        R.call(0x7e6f20, { n: 1, thisEcx: false, calleeClean: true }); // 8e8b34: call 0x7e6f20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8b39: test eax, eax
        if (!R.zf) { pc = 0x8e8b45; continue; } // 8e8b3b: jne 0x8e8b45
        pc = 0x8e8b3d; continue;
      case 0x8e8b3d:
        R.edi = (R.pop()) | 0; // 8e8b3d: pop edi
        R.esi = (R.pop()) | 0; // 8e8b3e: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 8e8b3f: mov al, 0xa
        R.ebx = (R.pop()) | 0; // 8e8b41: pop ebx
        return R.ret(2); // 8e8b42: ret 8
      case 0x8e8b45:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x1d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8e8b45: mov al, byte ptr [esi + 0x1d]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8e8b48: test al, al
        if (!R.zf) { pc = 0x8e8bbc; continue; } // 8e8b4a: jne 0x8e8bbc
        pc = 0x8e8b4c; continue;
      case 0x8e8b4c:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8b4c: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e8b52: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8b53: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8b58: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e8b5a: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e8b79; continue; } // 8e8b5f: je 0x8e8b79
        pc = 0x8e8b61; continue;
      case 0x8e8b61:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e8b61: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e8b64: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e8b6a: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e8b6d: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e8b70: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e8b72: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e8b74: lea eax, [ecx + edx*4]
        pc = 0x8e8b7b; continue; // 8e8b77: jmp 0x8e8b7b
      case 0x8e8b79:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e8b79: xor eax, eax
        pc = 0x8e8b7b; continue;
      case 0x8e8b7b:
        R.sub(R.m.u32(((R.ebx + 0x1c) | 0) >>> 0), (R.eax >>> 0), 32); // 8e8b7b: cmp dword ptr [ebx + 0x1c], eax
        if (R.zf) { pc = 0x8e8bb4; continue; } // 8e8b7e: je 0x8e8bb4
        pc = 0x8e8b80; continue;
      case 0x8e8b80:
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8e8b80: mov ecx, dword ptr [0xae1050]
        R.push((R.edi >>> 0)); // 8e8b86: push edi
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8e8b87: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e8b8c: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8e8b8e: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8e8bad; continue; } // 8e8b93: je 0x8e8bad
        pc = 0x8e8b95; continue;
      case 0x8e8b95:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8e8b95: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8e8b98: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e8b9e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e8ba1: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e8ba4: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e8ba6: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8e8ba8: lea eax, [ecx + edx*4]
        pc = 0x8e8baf; continue; // 8e8bab: jmp 0x8e8baf
      case 0x8e8bad:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8e8bad: xor eax, eax
        pc = 0x8e8baf; continue;
      case 0x8e8baf:
        R.sub(R.m.u32(((R.ebx + 0x20) | 0) >>> 0), (R.eax >>> 0), 32); // 8e8baf: cmp dword ptr [ebx + 0x20], eax
        if (!R.zf) { pc = 0x8e8bbc; continue; } // 8e8bb2: jne 0x8e8bbc
        pc = 0x8e8bb4; continue;
      case 0x8e8bb4:
        R.edi = (R.pop()) | 0; // 8e8bb4: pop edi
        R.esi = (R.pop()) | 0; // 8e8bb5: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((0xb) & 0xff) << 0)) | 0; // 8e8bb6: mov al, 0xb
        R.ebx = (R.pop()) | 0; // 8e8bb8: pop ebx
        return R.ret(2); // 8e8bb9: ret 8
      case 0x8e8bbc:
        R.edi = (R.pop()) | 0; // 8e8bbc: pop edi
        R.esi = (R.pop()) | 0; // 8e8bbd: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 8e8bbe: xor al, al
        R.ebx = (R.pop()) | 0; // 8e8bc0: pop ebx
        return R.ret(2); // 8e8bc1: ret 8
      default: throw new Error(`f_8e8a60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
