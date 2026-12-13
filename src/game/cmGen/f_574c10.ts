// 0x574c10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 574a20=0t, 574e60=0t, 5750a0=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 687970=1tc, 68a980=4tc, 68aa80=0t, 79cee0=1tc, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_574c10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x574c10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x574c10:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 574c10: sub esp, 0x200
        R.push((R.esi >>> 0)); // 574c16: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 574c17: mov esi, ecx
        R.push((R.edi >>> 0)); // 574c19: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 574c1a: xor edi, edi
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 574c1c: mov eax, dword ptr [esi]
        R.push(0x1); // 574c1e: push 1
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.edi >>> 0)); // 574c20: mov dword ptr [esi + 0x4c], edi
        R.callInd(R.m.u32(((R.eax + 0xb0) | 0) >>> 0)); // 574c23: call dword ptr [eax + 0xb0]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574c29: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 574c2f: mov edx, dword ptr [0x9cf69c]
        R.eax = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 574c35: mov eax, dword ptr [ecx + edx*4]
        R.ecx = ((R.esi >>> 0)) | 0; // 574c38: mov ecx, esi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 574c3a: cmp eax, edi
        if (R.zf) { pc = 0x574c45; continue; } // 574c3c: je 0x574c45
        pc = 0x574c3e; continue;
      case 0x574c3e:
        R.call(0x5750a0, { n: 0, thisEcx: true, calleeClean: false }); // 574c3e: call 0x5750a0
        pc = 0x574c4a; continue; // 574c43: jmp 0x574c4a
      case 0x574c45:
        R.call(0x574e60, { n: 0, thisEcx: true, calleeClean: false }); // 574c45: call 0x574e60
        pc = 0x574c4a; continue;
      case 0x574c4a:
        R.push((R.edi >>> 0)); // 574c4a: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 574c4b: mov ecx, esi
        R.call(0x687970, { n: 1, thisEcx: true, calleeClean: true }); // 574c4d: call 0x687970
        R.eax = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 574c52: mov eax, dword ptr [esi + 0xba]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 574c58: cmp eax, edi
        if (R.zf) { pc = 0x574c6b; continue; } // 574c5a: je 0x574c6b
        pc = 0x574c5c; continue;
      case 0x574c5c:
        R.push((R.eax >>> 0)); // 574c5c: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 574c5d: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 574c62: add esp, 4
        R.m.w32(((R.esi + 0xba) | 0) >>> 0, (R.edi >>> 0)); // 574c65: mov dword ptr [esi + 0xba], edi
        pc = 0x574c6b; continue;
      case 0x574c6b:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 574c6b: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 574c6e: cmp ecx, edi
        if (R.zf) { pc = 0x574c79; continue; } // 574c70: je 0x574c79
        pc = 0x574c72; continue;
      case 0x574c72:
        R.push(0x1); // 574c72: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 574c74: call 0x4a1c50
        pc = 0x574c79; continue;
      case 0x574c79:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 574c79: mov eax, dword ptr [esi]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 574c7b: inc word ptr [esi + 0x40]
        R.ecx = ((R.esi >>> 0)) | 0; // 574c7f: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 574c81: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 574c87: test eax, eax
        if (!R.zf) { pc = 0x574cbd; continue; } // 574c89: jne 0x574cbd
        pc = 0x574c8b; continue;
      case 0x574c8b:
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 574c8b: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 574c8f: lea edx, [esp + 0x108]
        R.push((R.ecx >>> 0)); // 574c96: push ecx
        R.push((R.edx >>> 0)); // 574c97: push edx
        R.push((R.edi >>> 0)); // 574c98: push edi
        R.push((R.edi >>> 0)); // 574c99: push edi
        R.push(0x9c43b0); // 574c9a: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574c9f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574ca4: add esp, 0x14
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 574ca7: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 574cab: lea ecx, [esp + 0x108]
        R.push(0x267); // 574cb2: push 0x267
        R.push((R.eax >>> 0)); // 574cb7: push eax
        pc = 0x574d6c; continue; // 574cb8: jmp 0x574d6c
      case 0x574cbd:
        R.ecx = ((R.esi >>> 0)) | 0; // 574cbd: mov ecx, esi
        R.call(0x574a20, { n: 0, thisEcx: true, calleeClean: false }); // 574cbf: call 0x574a20
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 574cc4: test eax, eax
        if (!R.zf) { pc = 0x574cf8; continue; } // 574cc6: jne 0x574cf8
        pc = 0x574cc8; continue;
      case 0x574cc8:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 574cc8: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 574ccf: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 574cd3: push edx
        R.push((R.eax >>> 0)); // 574cd4: push eax
        R.push((R.edi >>> 0)); // 574cd5: push edi
        R.push((R.edi >>> 0)); // 574cd6: push edi
        R.push(0x9c43b0); // 574cd7: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574cdc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574ce1: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 574ce4: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 574ceb: lea edx, [esp + 8]
        R.push(0x26e); // 574cef: push 0x26e
        R.push((R.ecx >>> 0)); // 574cf4: push ecx
        R.push((R.edx >>> 0)); // 574cf5: push edx
        pc = 0x574d6d; continue; // 574cf6: jmp 0x574d6d
      case 0x574cf8:
        R.ecx = ((R.esi >>> 0)) | 0; // 574cf8: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 574cfa: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 574cff: test eax, eax
        if (!R.zf) { pc = 0x574d33; continue; } // 574d01: jne 0x574d33
        pc = 0x574d03; continue;
      case 0x574d03:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 574d03: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 574d0a: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 574d0e: push eax
        R.push((R.ecx >>> 0)); // 574d0f: push ecx
        R.push((R.edi >>> 0)); // 574d10: push edi
        R.push((R.edi >>> 0)); // 574d11: push edi
        R.push(0x9c43b0); // 574d12: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574d17: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574d1c: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 574d1f: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 574d26: lea eax, [esp + 8]
        R.push(0x274); // 574d2a: push 0x274
        R.push((R.edx >>> 0)); // 574d2f: push edx
        R.push((R.eax >>> 0)); // 574d30: push eax
        pc = 0x574d6d; continue; // 574d31: jmp 0x574d6d
      case 0x574d33:
        R.push((R.edi >>> 0)); // 574d33: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 574d34: mov ecx, esi
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 574d36: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 574d3b: test eax, eax
        if (!R.zf) { pc = 0x574da4; continue; } // 574d3d: jne 0x574da4
        pc = 0x574d3f; continue;
      case 0x574d3f:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 574d3f: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 574d46: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 574d4a: push ecx
        R.push((R.edx >>> 0)); // 574d4b: push edx
        R.push((R.edi >>> 0)); // 574d4c: push edi
        R.push((R.edi >>> 0)); // 574d4d: push edi
        R.push(0x9c43b0); // 574d4e: push 0x9c43b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 574d53: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 574d58: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 574d5b: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 574d62: lea ecx, [esp + 8]
        R.push(0x27b); // 574d66: push 0x27b
        R.push((R.eax >>> 0)); // 574d6b: push eax
        pc = 0x574d6c; continue;
      case 0x574d6c:
        R.push((R.ecx >>> 0)); // 574d6c: push ecx
        pc = 0x574d6d; continue;
      case 0x574d6d:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 574d6d: call 0x90d130
        R.push((R.eax >>> 0)); // 574d72: push eax
        R.push(0x9870e8); // 574d73: push 0x9870e8
        R.push(0xae24d0); // 574d78: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 574d7d: call 0x944c9f
        R.push((R.edi >>> 0)); // 574d82: push edi
        R.push(0xae24d0); // 574d83: push 0xae24d0
        R.push(0x9870e0); // 574d88: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 574d8d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 574d92: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 574d95: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 574d9b: pop edi
        R.esi = (R.pop()) | 0; // 574d9c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 574d9d: add esp, 0x200
        return R.ret(0); // 574da3: ret 
      case 0x574da4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 574da4: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 574da6: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x5c) | 0) >>> 0)); // 574da8: call dword ptr [edx + 0x5c]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574dab: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 574db0: mov ecx, dword ptr [0x9cf5c8]
        R.push(0x1); // 574db6: push 1
        R.push(0xfffffffd); // 574db8: push -3
        R.ecx = (R.m.u32(((R.eax + R.ecx * 4) | 0) >>> 0)) | 0; // 574dba: mov ecx, dword ptr [eax + ecx*4]
        R.push(0x3); // 574dbd: push 3
        R.push(0x1); // 574dbf: push 1
        R.call(0x68a980, { n: 4, thisEcx: true, calleeClean: true }); // 574dc1: call 0x68a980
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 574dc6: mov edx, dword ptr [0x9cf69c]
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574dcc: mov eax, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 574dd1: mov ecx, dword ptr [eax + edx*4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 574dd4: cmp ecx, edi
        if (R.zf) { pc = 0x574de4; continue; } // 574dd6: je 0x574de4
        pc = 0x574dd8; continue;
      case 0x574dd8:
        R.push(0x1); // 574dd8: push 1
        R.push(0xfffffffd); // 574dda: push -3
        R.push((R.edi >>> 0)); // 574ddc: push edi
        R.push(0x2); // 574ddd: push 2
        R.call(0x68a980, { n: 4, thisEcx: true, calleeClean: true }); // 574ddf: call 0x68a980
        pc = 0x574de4; continue;
      case 0x574de4:
        R.ecx = (R.m.u32(((0x9cf5c0) | 0) >>> 0)) | 0; // 574de4: mov ecx, dword ptr [0x9cf5c0]
        R.edx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574dea: mov edx, dword ptr [0xadadfc]
        R.ecx = (R.m.u32(((R.edx + R.ecx * 4) | 0) >>> 0)) | 0; // 574df0: mov ecx, dword ptr [edx + ecx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 574df3: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x8) | 0) >>> 0)); // 574df5: call dword ptr [eax + 8]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574df8: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf5c4) | 0) >>> 0)) | 0; // 574dfe: mov edx, dword ptr [0x9cf5c4]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 574e04: mov ecx, dword ptr [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 574e07: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x8) | 0) >>> 0)); // 574e09: call dword ptr [eax + 8]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574e0c: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf5c8) | 0) >>> 0)) | 0; // 574e12: mov edx, dword ptr [0x9cf5c8]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 574e18: mov ecx, dword ptr [ecx + edx*4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 574e1b: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x8) | 0) >>> 0)); // 574e1d: call dword ptr [eax + 8]
        R.ecx = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 574e20: mov ecx, dword ptr [0xadadfc]
        R.edx = (R.m.u32(((0x9cf69c) | 0) >>> 0)) | 0; // 574e26: mov edx, dword ptr [0x9cf69c]
        R.ecx = (R.m.u32(((R.ecx + R.edx * 4) | 0) >>> 0)) | 0; // 574e2c: mov ecx, dword ptr [ecx + edx*4]
        R.sub((R.ecx >>> 0), (R.edi >>> 0), 32); // 574e2f: cmp ecx, edi
        if (R.zf) { pc = 0x574e38; continue; } // 574e31: je 0x574e38
        pc = 0x574e33; continue;
      case 0x574e33:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 574e33: mov eax, dword ptr [ecx]
        R.callInd(R.m.u32(((R.eax + 0x8) | 0) >>> 0)); // 574e35: call dword ptr [eax + 8]
        pc = 0x574e38; continue;
      case 0x574e38:
        R.ecx = ((R.esi >>> 0)) | 0; // 574e38: mov ecx, esi
        R.call(0x68aa80, { n: 0, thisEcx: true, calleeClean: false }); // 574e3a: call 0x68aa80
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 574e3f: mov ecx, dword ptr [esi + 4]
        R.push((R.ecx >>> 0)); // 574e42: push ecx
        R.ecx = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 574e43: mov ecx, dword ptr [0xb74340]
        R.call(0x79cee0, { n: 1, thisEcx: true, calleeClean: true }); // 574e49: call 0x79cee0
        R.edi = (R.pop()) | 0; // 574e4e: pop edi
        R.esi = (R.pop()) | 0; // 574e4f: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 574e50: add esp, 0x200
        return R.ret(0); // 574e56: ret 
      default: throw new Error(`f_574c10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
