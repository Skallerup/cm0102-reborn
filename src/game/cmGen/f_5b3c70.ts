// 0x5b3c70 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5b3c70(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b3c70;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b3c70:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5b3c70: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5b3c76: push esi
        R.push((R.edi >>> 0)); // 5b3c77: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5b3c78: mov edi, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3c7a: mov cl, byte ptr [esp + 0x20c]
        R.logic(((R.ecx >>> 0) & 0xff) & ((R.ecx >>> 0) & 0xff), 8); // 5b3c81: test cl, cl
        if (R.cL) { pc = 0x5b3d69; continue; } // 5b3c83: jl 0x5b3d69
        pc = 0x5b3c89; continue;
      case 0x5b3c89:
        R.sub(((R.ecx >>> 0) & 0xff), 0xa, 8); // 5b3c89: cmp cl, 0xa
        if (!R.cLE) { pc = 0x5b3d69; continue; } // 5b3c8c: jg 0x5b3d69
        pc = 0x5b3c92; continue;
      case 0x5b3c92:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5b3c92: mov al, byte ptr [esp + 0x210]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5b3c99: test al, al
        if (R.cL) { pc = 0x5b3d37; continue; } // 5b3c9b: jl 0x5b3d37
        pc = 0x5b3ca1; continue;
      case 0x5b3ca1:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 5b3ca1: cmp al, 1
        if (!R.cLE) { pc = 0x5b3d37; continue; } // 5b3ca3: jg 0x5b3d37
        pc = 0x5b3ca9; continue;
      case 0x5b3ca9:
        R.esi = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5b3ca9: mov esi, dword ptr [esp + 0x214]
        R.logic(((R.esi >>> 0) & 0xffff) & ((R.esi >>> 0) & 0xffff), 16); // 5b3cb0: test si, si
        if (R.cL) { pc = 0x5b3d05; continue; } // 5b3cb3: jl 0x5b3d05
        pc = 0x5b3cb5; continue;
      case 0x5b3cb5:
        R.sub(((R.esi >>> 0) & 0xffff), 0x2, 16); // 5b3cb5: cmp si, 2
        if (!R.cLE) { pc = 0x5b3d05; continue; } // 5b3cb9: jg 0x5b3d05
        pc = 0x5b3cbb; continue;
      case 0x5b3cbb:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esp + 0x216) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5b3cbb: mov dx, word ptr [esp + 0x216]
        R.logic(((R.edx >>> 0) & 0xffff) & ((R.edx >>> 0) & 0xffff), 16); // 5b3cc3: test dx, dx
        if (R.cL) { pc = 0x5b3d05; continue; } // 5b3cc6: jl 0x5b3d05
        pc = 0x5b3cc8; continue;
      case 0x5b3cc8:
        R.sub(((R.edx >>> 0) & 0xffff), 0x3, 16); // 5b3cc8: cmp dx, 3
        if (!R.cLE) { pc = 0x5b3d05; continue; } // 5b3ccc: jg 0x5b3d05
        pc = 0x5b3cce; continue;
      case 0x5b3cce:
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3cce: movsx ecx, cl
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 5b3cd1: movsx eax, al
        R.edx = (((((R.edx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b3cd4: movsx edx, dx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 5b3cd7: lea eax, [eax + ecx*2]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 5b3cda: lea ecx, [eax + eax*2]
        R.eax = (((((R.esi >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 5b3cdd: movsx eax, si
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 5b3ce0: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 5b3ce2: lea eax, [edx + ecx*4]
        R.edx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5b3ce5: mov edx, dword ptr [esp + 0x218]
        R.ecx = (R.m.u32(((R.edi + R.eax * 4 + 0x164) | 0) >>> 0)) | 0; // 5b3cec: mov ecx, dword ptr [edi + eax*4 + 0x164]
        R.edi = (R.pop()) | 0; // 5b3cf3: pop edi
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 5b3cf4: mov dword ptr [edx], ecx
        R.eax = (0x1) | 0; // 5b3cf6: mov eax, 1
        R.esi = (R.pop()) | 0; // 5b3cfb: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b3cfc: add esp, 0x200
        return R.ret(4); // 5b3d02: ret 0x10
      case 0x5b3d05:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5b3d05: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5b3d09: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5b3d10: push eax
        R.push((R.ecx >>> 0)); // 5b3d11: push ecx
        R.push(0x0); // 5b3d12: push 0
        R.push(0x0); // 5b3d14: push 0
        R.push(0x9cc3dc); // 5b3d16: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3d1b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3d20: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5b3d23: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5b3d27: lea eax, [esp + 0x108]
        R.push(0x367); // 5b3d2e: push 0x367
        R.push((R.edx >>> 0)); // 5b3d33: push edx
        R.push((R.eax >>> 0)); // 5b3d34: push eax
        pc = 0x5b3d99; continue; // 5b3d35: jmp 0x5b3d99
      case 0x5b3d37:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5b3d37: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5b3d3e: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 5b3d42: push ecx
        R.push((R.edx >>> 0)); // 5b3d43: push edx
        R.push(0x0); // 5b3d44: push 0
        R.push(0x0); // 5b3d46: push 0
        R.push(0x9cc3dc); // 5b3d48: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3d4d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3d52: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5b3d55: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5b3d5c: lea ecx, [esp + 8]
        R.push(0x35e); // 5b3d60: push 0x35e
        R.push((R.eax >>> 0)); // 5b3d65: push eax
        R.push((R.ecx >>> 0)); // 5b3d66: push ecx
        pc = 0x5b3d99; continue; // 5b3d67: jmp 0x5b3d99
      case 0x5b3d69:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5b3d69: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5b3d70: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 5b3d74: push edx
        R.push((R.eax >>> 0)); // 5b3d75: push eax
        R.push(0x0); // 5b3d76: push 0
        R.push(0x0); // 5b3d78: push 0
        R.push(0x9cc3dc); // 5b3d7a: push 0x9cc3dc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5b3d7f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5b3d84: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5b3d87: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5b3d8e: lea edx, [esp + 8]
        R.push(0x356); // 5b3d92: push 0x356
        R.push((R.ecx >>> 0)); // 5b3d97: push ecx
        R.push((R.edx >>> 0)); // 5b3d98: push edx
        pc = 0x5b3d99; continue;
      case 0x5b3d99:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5b3d99: call 0x90d130
        R.push((R.eax >>> 0)); // 5b3d9e: push eax
        R.push(0x9870e8); // 5b3d9f: push 0x9870e8
        R.push(0xae24d0); // 5b3da4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5b3da9: call 0x944c9f
        R.push(0x0); // 5b3dae: push 0
        R.push(0xae24d0); // 5b3db0: push 0xae24d0
        R.push(0x9870e0); // 5b3db5: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5b3dba: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5b3dbf: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5b3dc2: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b3dcc: xor eax, eax
        R.edi = (R.pop()) | 0; // 5b3dce: pop edi
        R.esi = (R.pop()) | 0; // 5b3dcf: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5b3dd0: add esp, 0x200
        return R.ret(4); // 5b3dd6: ret 0x10
      default: throw new Error(`f_5b3c70: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
