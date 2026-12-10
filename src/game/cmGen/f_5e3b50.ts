// 0x5e3b50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e3680=5t, 5e3730=6
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e3b50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e3b50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e3b50:
        R.eax = (R.m.u32(((0xaebe0c) | 0) >>> 0)) | 0; // 5e3b50: mov eax, dword ptr [0xaebe0c]
        R.esp = (R.sub((R.esp >>> 0), 0x74, 32)) | 0; // 5e3b55: sub esp, 0x74
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3b58: test eax, eax
        R.push((R.ebx >>> 0)); // 5e3b5a: push ebx
        R.push((R.ebp >>> 0)); // 5e3b5b: push ebp
        R.push((R.esi >>> 0)); // 5e3b5c: push esi
        R.push((R.edi >>> 0)); // 5e3b5d: push edi
        if (!R.zf) { pc = 0x5e3cd3; continue; } // 5e3b5e: jne 0x5e3cd3
        pc = 0x5e3b64; continue;
      case 0x5e3b64:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x98) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5e3b64: mov al, byte ptr [esp + 0x98]
        R.logic(((R.eax >>> 0) & 0xff) & 0x1, 8); // 5e3b6b: test al, 1
        if (R.zf) { pc = 0x5e3bde; continue; } // 5e3b6d: je 0x5e3bde
        pc = 0x5e3b6f; continue;
      case 0x5e3b6f:
        R.esi = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e3b6f: mov esi, dword ptr [esp + 0x9c]
        R.edi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 5e3b76: mov edi, dword ptr [esp + 0x8c]
        R.ebx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3b7d: mov ebx, dword ptr [esp + 0x90]
        R.ebp = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5e3b84: mov ebp, dword ptr [esp + 0x88]
        R.push((R.esi >>> 0)); // 5e3b8b: push esi
        R.push(0x1); // 5e3b8c: push 1
        R.push((R.edi >>> 0)); // 5e3b8e: push edi
        R.push((R.ebx >>> 0)); // 5e3b8f: push ebx
        R.push((R.edi >>> 0)); // 5e3b90: push edi
        R.push((R.ebp >>> 0)); // 5e3b91: push ebp
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e3b92: call 0x5e3730
        R.eax = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e3b97: mov eax, dword ptr [esp + 0xac]
        R.push((R.esi >>> 0)); // 5e3b9e: push esi
        R.push(0x1); // 5e3b9f: push 1
        R.push((R.eax >>> 0)); // 5e3ba1: push eax
        R.push((R.ebx >>> 0)); // 5e3ba2: push ebx
        R.push((R.edi >>> 0)); // 5e3ba3: push edi
        R.push((R.ebx >>> 0)); // 5e3ba4: push ebx
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e3ba5: call 0x5e3730
        R.eax = (R.m.u32(((R.esp + 0xc4) | 0) >>> 0)) | 0; // 5e3baa: mov eax, dword ptr [esp + 0xc4]
        R.push((R.esi >>> 0)); // 5e3bb1: push esi
        R.push(0x1); // 5e3bb2: push 1
        R.push((R.eax >>> 0)); // 5e3bb4: push eax
        R.push((R.ebp >>> 0)); // 5e3bb5: push ebp
        R.push((R.eax >>> 0)); // 5e3bb6: push eax
        R.push((R.ebx >>> 0)); // 5e3bb7: push ebx
        R.call(0x5e3730, { n: 18, thisEcx: false, calleeClean: false }); // 5e3bb8: call 0x5e3730
        R.ecx = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e3bbd: mov ecx, dword ptr [esp + 0xdc]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5e3bc4: add esp, 0x48
        R.push((R.esi >>> 0)); // 5e3bc7: push esi
        R.push(0x1); // 5e3bc8: push 1
        R.push((R.edi >>> 0)); // 5e3bca: push edi
        R.push((R.ebp >>> 0)); // 5e3bcb: push ebp
        R.push((R.ecx >>> 0)); // 5e3bcc: push ecx
        R.push((R.ebp >>> 0)); // 5e3bcd: push ebp
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e3bce: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e3bd3: add esp, 0x18
        R.edi = (R.pop()) | 0; // 5e3bd6: pop edi
        R.esi = (R.pop()) | 0; // 5e3bd7: pop esi
        R.ebp = (R.pop()) | 0; // 5e3bd8: pop ebp
        R.ebx = (R.pop()) | 0; // 5e3bd9: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x74, 32)) | 0; // 5e3bda: add esp, 0x74
        return R.ret(0); // 5e3bdd: ret 
      case 0x5e3bde:
        R.logic(((R.eax >>> 0) & 0xff) & 0x2, 8); // 5e3bde: test al, 2
        if (R.zf) { pc = 0x5e3c51; continue; } // 5e3be0: je 0x5e3c51
        pc = 0x5e3be2; continue;
      case 0x5e3be2:
        R.esi = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e3be2: mov esi, dword ptr [esp + 0x9c]
        R.edi = (R.m.u32(((R.esp + 0x8c) | 0) >>> 0)) | 0; // 5e3be9: mov edi, dword ptr [esp + 0x8c]
        R.ebx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3bf0: mov ebx, dword ptr [esp + 0x90]
        R.ebp = (R.m.u32(((R.esp + 0x88) | 0) >>> 0)) | 0; // 5e3bf7: mov ebp, dword ptr [esp + 0x88]
        R.push((R.esi >>> 0)); // 5e3bfe: push esi
        R.push(0x2); // 5e3bff: push 2
        R.push((R.edi >>> 0)); // 5e3c01: push edi
        R.push((R.ebx >>> 0)); // 5e3c02: push ebx
        R.push((R.edi >>> 0)); // 5e3c03: push edi
        R.push((R.ebp >>> 0)); // 5e3c04: push ebp
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e3c05: call 0x5e3730
        R.edx = (R.m.u32(((R.esp + 0xac) | 0) >>> 0)) | 0; // 5e3c0a: mov edx, dword ptr [esp + 0xac]
        R.push((R.esi >>> 0)); // 5e3c11: push esi
        R.push(0x2); // 5e3c12: push 2
        R.push((R.edx >>> 0)); // 5e3c14: push edx
        R.push((R.ebx >>> 0)); // 5e3c15: push ebx
        R.push((R.edi >>> 0)); // 5e3c16: push edi
        R.push((R.ebx >>> 0)); // 5e3c17: push ebx
        R.call(0x5e3730, { n: 0, thisEcx: false, calleeClean: false }); // 5e3c18: call 0x5e3730
        R.eax = (R.m.u32(((R.esp + 0xc4) | 0) >>> 0)) | 0; // 5e3c1d: mov eax, dword ptr [esp + 0xc4]
        R.push((R.esi >>> 0)); // 5e3c24: push esi
        R.push(0x2); // 5e3c25: push 2
        R.push((R.eax >>> 0)); // 5e3c27: push eax
        R.push((R.ebp >>> 0)); // 5e3c28: push ebp
        R.push((R.eax >>> 0)); // 5e3c29: push eax
        R.push((R.ebx >>> 0)); // 5e3c2a: push ebx
        R.call(0x5e3730, { n: 18, thisEcx: false, calleeClean: false }); // 5e3c2b: call 0x5e3730
        R.eax = (R.m.u32(((R.esp + 0xdc) | 0) >>> 0)) | 0; // 5e3c30: mov eax, dword ptr [esp + 0xdc]
        R.esp = (R.add((R.esp >>> 0), 0x48, 32)) | 0; // 5e3c37: add esp, 0x48
        R.push((R.esi >>> 0)); // 5e3c3a: push esi
        R.push(0x2); // 5e3c3b: push 2
        R.push((R.edi >>> 0)); // 5e3c3d: push edi
        R.push((R.ebp >>> 0)); // 5e3c3e: push ebp
        R.push((R.eax >>> 0)); // 5e3c3f: push eax
        R.push((R.ebp >>> 0)); // 5e3c40: push ebp
        R.call(0x5e3730, { n: 6, thisEcx: false, calleeClean: false }); // 5e3c41: call 0x5e3730
        R.esp = (R.add((R.esp >>> 0), 0x18, 32)) | 0; // 5e3c46: add esp, 0x18
        R.edi = (R.pop()) | 0; // 5e3c49: pop edi
        R.esi = (R.pop()) | 0; // 5e3c4a: pop esi
        R.ebp = (R.pop()) | 0; // 5e3c4b: pop ebp
        R.ebx = (R.pop()) | 0; // 5e3c4c: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x74, 32)) | 0; // 5e3c4d: add esp, 0x74
        return R.ret(0); // 5e3c50: ret 
      case 0x5e3c51:
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3c51: mov eax, dword ptr [0xaebde4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3c56: test eax, eax
        if (R.zf) { pc = 0x5e3cd3; continue; } // 5e3c58: je 0x5e3cd3
        pc = 0x5e3c5a; continue;
      case 0x5e3c5a:
        R.edx = (R.m.u32(((R.esp + 0x94) | 0) >>> 0)) | 0; // 5e3c5a: mov edx, dword ptr [esp + 0x94]
        R.eax = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3c61: mov eax, dword ptr [esp + 0x90]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 5e3c68: lea ecx, [esp + 0x10]
        R.push((R.ecx >>> 0)); // 5e3c6c: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3c6d: mov ecx, dword ptr [esp + 0x90]
        R.push((R.edx >>> 0)); // 5e3c74: push edx
        R.edx = (R.m.u32(((R.esp + 0x90) | 0) >>> 0)) | 0; // 5e3c75: mov edx, dword ptr [esp + 0x90]
        R.push((R.eax >>> 0)); // 5e3c7c: push eax
        R.push((R.ecx >>> 0)); // 5e3c7d: push ecx
        R.push((R.edx >>> 0)); // 5e3c7e: push edx
        R.call(0x5e3680, { n: 5, thisEcx: true, calleeClean: false }); // 5e3c7f: call 0x5e3680
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5e3c84: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5e3c87: test eax, eax
        if (R.zf) { pc = 0x5e3cd3; continue; } // 5e3c89: je 0x5e3cd3
        pc = 0x5e3c8b; continue;
      case 0x5e3c8b:
        R.eax = (R.m.u32(((R.esp + 0x9c) | 0) >>> 0)) | 0; // 5e3c8b: mov eax, dword ptr [esp + 0x9c]
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5e3c92: mov ebx, dword ptr [esp + 0x18]
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 5e3c96: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) & 0xffff, 32)) | 0; // 5e3c9a: and eax, 0xffff
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5e3c9f: lea edx, [esp + 0x20]
        R.m.w32(((R.esp + 0x70) | 0) >>> 0, (R.eax >>> 0)); // 5e3ca3: mov dword ptr [esp + 0x70], eax
        R.eax = (R.m.u32(((0xaebde4) | 0) >>> 0)) | 0; // 5e3ca7: mov eax, dword ptr [0xaebde4]
        R.ebx = (R.incdec((R.ebx >>> 0), 1, 32)) | 0; // 5e3cac: inc ebx
        R.push((R.edx >>> 0)); // 5e3cad: push edx
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 5e3cae: inc edi
        R.push(0x1000400); // 5e3caf: push 0x1000400
        R.push(0x0); // 5e3cb4: push 0
        R.edx = (((R.esp + 0x1c) | 0)) | 0; // 5e3cb6: lea edx, [esp + 0x1c]
        R.m.w32(((R.esp + 0x2c) | 0) >>> 0, 0x64); // 5e3cba: mov dword ptr [esp + 0x2c], 0x64
        R.m.w32(((R.esp + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 5e3cc2: mov dword ptr [esp + 0x24], ebx
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 5e3cc6: mov dword ptr [esp + 0x28], edi
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e3cca: mov ecx, dword ptr [eax]
        R.push(0x0); // 5e3ccc: push 0
        R.push((R.edx >>> 0)); // 5e3cce: push edx
        R.push((R.eax >>> 0)); // 5e3ccf: push eax
        R.callInd(R.m.u32(((R.ecx + 0x14) | 0) >>> 0)); // 5e3cd0: call dword ptr [ecx + 0x14]
        pc = 0x5e3cd3; continue;
      case 0x5e3cd3:
        R.edi = (R.pop()) | 0; // 5e3cd3: pop edi
        R.esi = (R.pop()) | 0; // 5e3cd4: pop esi
        R.ebp = (R.pop()) | 0; // 5e3cd5: pop ebp
        R.ebx = (R.pop()) | 0; // 5e3cd6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x74, 32)) | 0; // 5e3cd7: add esp, 0x74
        return R.ret(0); // 5e3cda: ret 
      default: throw new Error(`f_5e3b50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
