// 0x5e2cc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5e2cc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5e2cc0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5e2cc0:
        R.eax = (R.m.u32(((0xaebe18) | 0) >>> 0)) | 0; // 5e2cc0: mov eax, dword ptr [0xaebe18]
        R.push((R.esi >>> 0)); // 5e2cc5: push esi
        R.push((R.edi >>> 0)); // 5e2cc6: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5e2cc7: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2cc9: cmp eax, edi
        if (R.zf) { pc = 0x5e2cd4; continue; } // 5e2ccb: je 0x5e2cd4
        pc = 0x5e2ccd; continue;
      case 0x5e2ccd:
        R.push((R.eax >>> 0)); // 5e2ccd: push eax
        R.api('user32.dll!SetCursor'); // 5e2cce: call dword ptr [0x9671bc]
        pc = 0x5e2cd4; continue;
      case 0x5e2cd4:
        R.eax = (R.m.u32(((0xaebe1c) | 0) >>> 0)) | 0; // 5e2cd4: mov eax, dword ptr [0xaebe1c]
        R.esi = (0x585aea) | 0; // 5e2cd9: mov esi, dword ptr [0x9671d0]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2cdf: cmp eax, edi
        R.m.w32(((0xaebe18) | 0) >>> 0, (R.edi >>> 0)); // 5e2ce1: mov dword ptr [0xaebe18], edi
        if (R.zf) { pc = 0x5e2cec; continue; } // 5e2ce7: je 0x5e2cec
        pc = 0x5e2ce9; continue;
      case 0x5e2ce9:
        R.push((R.eax >>> 0)); // 5e2ce9: push eax
        R.callInd((R.esi >>> 0)); // 5e2cea: call esi
        pc = 0x5e2cec; continue;
      case 0x5e2cec:
        R.eax = (R.m.u32(((0xaebe24) | 0) >>> 0)) | 0; // 5e2cec: mov eax, dword ptr [0xaebe24]
        R.m.w32(((0xaebe1c) | 0) >>> 0, (R.edi >>> 0)); // 5e2cf1: mov dword ptr [0xaebe1c], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2cf7: cmp eax, edi
        if (R.zf) { pc = 0x5e2cfe; continue; } // 5e2cf9: je 0x5e2cfe
        pc = 0x5e2cfb; continue;
      case 0x5e2cfb:
        R.push((R.eax >>> 0)); // 5e2cfb: push eax
        R.callInd((R.esi >>> 0)); // 5e2cfc: call esi
        pc = 0x5e2cfe; continue;
      case 0x5e2cfe:
        R.eax = (R.m.u32(((0xaebe20) | 0) >>> 0)) | 0; // 5e2cfe: mov eax, dword ptr [0xaebe20]
        R.m.w32(((0xaebe24) | 0) >>> 0, (R.edi >>> 0)); // 5e2d03: mov dword ptr [0xaebe24], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2d09: cmp eax, edi
        if (R.zf) { pc = 0x5e2d10; continue; } // 5e2d0b: je 0x5e2d10
        pc = 0x5e2d0d; continue;
      case 0x5e2d0d:
        R.push((R.eax >>> 0)); // 5e2d0d: push eax
        R.callInd((R.esi >>> 0)); // 5e2d0e: call esi
        pc = 0x5e2d10; continue;
      case 0x5e2d10:
        R.eax = (R.m.u32(((0xaebe2c) | 0) >>> 0)) | 0; // 5e2d10: mov eax, dword ptr [0xaebe2c]
        R.m.w32(((0xaebe20) | 0) >>> 0, (R.edi >>> 0)); // 5e2d15: mov dword ptr [0xaebe20], edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2d1b: cmp eax, edi
        if (R.zf) { pc = 0x5e2d2b; continue; } // 5e2d1d: je 0x5e2d2b
        pc = 0x5e2d1f; continue;
      case 0x5e2d1f:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2d1f: mov ecx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 5e2d21: push eax
        R.callInd(R.m.u32(((R.ecx + 0x8) | 0) >>> 0)); // 5e2d22: call dword ptr [ecx + 8]
        R.m.w32(((0xaebe2c) | 0) >>> 0, (R.edi >>> 0)); // 5e2d25: mov dword ptr [0xaebe2c], edi
        pc = 0x5e2d2b; continue;
      case 0x5e2d2b:
        R.eax = (R.m.u32(((0xae3194) | 0) >>> 0)) | 0; // 5e2d2b: mov eax, dword ptr [0xae3194]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2d30: cmp eax, edi
        if (R.zf) { pc = 0x5e2d4b; continue; } // 5e2d32: je 0x5e2d4b
        pc = 0x5e2d34; continue;
      case 0x5e2d34:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2d34: mov edx, dword ptr [eax]
        R.push((R.eax >>> 0)); // 5e2d36: push eax
        R.callInd(R.m.u32(((R.edx + 0x4c) | 0) >>> 0)); // 5e2d37: call dword ptr [edx + 0x4c]
        R.eax = (R.m.u32(((0xae3194) | 0) >>> 0)) | 0; // 5e2d3a: mov eax, dword ptr [0xae3194]
        R.push((R.eax >>> 0)); // 5e2d3f: push eax
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5e2d40: mov ecx, dword ptr [eax]
        R.callInd(R.m.u32(((R.ecx + 0x8) | 0) >>> 0)); // 5e2d42: call dword ptr [ecx + 8]
        R.m.w32(((0xae3194) | 0) >>> 0, (R.edi >>> 0)); // 5e2d45: mov dword ptr [0xae3194], edi
        pc = 0x5e2d4b; continue;
      case 0x5e2d4b:
        R.edx = (R.m.u32(((0xb67a2c) | 0) >>> 0)) | 0; // 5e2d4b: mov edx, dword ptr [0xb67a2c]
        R.push((R.edi >>> 0)); // 5e2d51: push edi
        R.push((R.edx >>> 0)); // 5e2d52: push edx
        R.api('user32.dll!ShowWindow'); // 5e2d53: call dword ptr [0x967204]
        R.eax = (R.m.u32(((0xb67a2c) | 0) >>> 0)) | 0; // 5e2d59: mov eax, dword ptr [0xb67a2c]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2d5e: cmp eax, edi
        if (R.zf) { pc = 0x5e2d6f; continue; } // 5e2d60: je 0x5e2d6f
        pc = 0x5e2d62; continue;
      case 0x5e2d62:
        R.push((R.eax >>> 0)); // 5e2d62: push eax
        R.api('user32.dll!DestroyWindow'); // 5e2d63: call dword ptr [0x9671cc]
        R.m.w32(((0xb67a2c) | 0) >>> 0, (R.edi >>> 0)); // 5e2d69: mov dword ptr [0xb67a2c], edi
        pc = 0x5e2d6f; continue;
      case 0x5e2d6f:
        R.esi = (0xae3444) | 0; // 5e2d6f: mov esi, 0xae3444
        pc = 0x5e2d74; continue;
      case 0x5e2d74:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2d74: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2d76: cmp eax, edi
        if (R.zf) { pc = 0x5e2d83; continue; } // 5e2d78: je 0x5e2d83
        pc = 0x5e2d7a; continue;
      case 0x5e2d7a:
        R.push((R.eax >>> 0)); // 5e2d7a: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2d7b: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2d80: add esp, 4
        pc = 0x5e2d83; continue;
      case 0x5e2d83:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2d83: add esi, 0x14
        R.sub((R.esi >>> 0), 0xae45b0, 32); // 5e2d86: cmp esi, 0xae45b0
        if (R.cLE) { pc = 0x5e2d74; continue; } // 5e2d8c: jle 0x5e2d74
        pc = 0x5e2d8e; continue;
      case 0x5e2d8e:
        R.esi = (0xae4848) | 0; // 5e2d8e: mov esi, 0xae4848
        pc = 0x5e2d93; continue;
      case 0x5e2d93:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2d93: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2d95: cmp eax, edi
        if (R.zf) { pc = 0x5e2da2; continue; } // 5e2d97: je 0x5e2da2
        pc = 0x5e2d99; continue;
      case 0x5e2d99:
        R.push((R.eax >>> 0)); // 5e2d99: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2d9a: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2d9f: add esp, 4
        pc = 0x5e2da2; continue;
      case 0x5e2da2:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2da2: add esi, 0x14
        R.sub((R.esi >>> 0), 0xae59b4, 32); // 5e2da5: cmp esi, 0xae59b4
        if (R.cLE) { pc = 0x5e2d93; continue; } // 5e2dab: jle 0x5e2d93
        pc = 0x5e2dad; continue;
      case 0x5e2dad:
        R.esi = (0xae5c4c) | 0; // 5e2dad: mov esi, 0xae5c4c
        pc = 0x5e2db2; continue;
      case 0x5e2db2:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2db2: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2db4: cmp eax, edi
        if (R.zf) { pc = 0x5e2dc1; continue; } // 5e2db6: je 0x5e2dc1
        pc = 0x5e2db8; continue;
      case 0x5e2db8:
        R.push((R.eax >>> 0)); // 5e2db8: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2db9: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2dbe: add esp, 4
        pc = 0x5e2dc1; continue;
      case 0x5e2dc1:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2dc1: add esi, 0x14
        R.sub((R.esi >>> 0), 0xae6db8, 32); // 5e2dc4: cmp esi, 0xae6db8
        if (R.cLE) { pc = 0x5e2db2; continue; } // 5e2dca: jle 0x5e2db2
        pc = 0x5e2dcc; continue;
      case 0x5e2dcc:
        R.esi = (0xae7050) | 0; // 5e2dcc: mov esi, 0xae7050
        pc = 0x5e2dd1; continue;
      case 0x5e2dd1:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2dd1: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2dd3: cmp eax, edi
        if (R.zf) { pc = 0x5e2de0; continue; } // 5e2dd5: je 0x5e2de0
        pc = 0x5e2dd7; continue;
      case 0x5e2dd7:
        R.push((R.eax >>> 0)); // 5e2dd7: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2dd8: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2ddd: add esp, 4
        pc = 0x5e2de0; continue;
      case 0x5e2de0:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2de0: add esi, 0x14
        R.sub((R.esi >>> 0), 0xae81bc, 32); // 5e2de3: cmp esi, 0xae81bc
        if (R.cLE) { pc = 0x5e2dd1; continue; } // 5e2de9: jle 0x5e2dd1
        pc = 0x5e2deb; continue;
      case 0x5e2deb:
        R.esi = (0xae8454) | 0; // 5e2deb: mov esi, 0xae8454
        pc = 0x5e2df0; continue;
      case 0x5e2df0:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2df0: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2df2: cmp eax, edi
        if (R.zf) { pc = 0x5e2dff; continue; } // 5e2df4: je 0x5e2dff
        pc = 0x5e2df6; continue;
      case 0x5e2df6:
        R.push((R.eax >>> 0)); // 5e2df6: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2df7: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2dfc: add esp, 4
        pc = 0x5e2dff; continue;
      case 0x5e2dff:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2dff: add esi, 0x14
        R.sub((R.esi >>> 0), 0xae95c0, 32); // 5e2e02: cmp esi, 0xae95c0
        if (R.cLE) { pc = 0x5e2df0; continue; } // 5e2e08: jle 0x5e2df0
        pc = 0x5e2e0a; continue;
      case 0x5e2e0a:
        R.esi = (0xae9858) | 0; // 5e2e0a: mov esi, 0xae9858
        pc = 0x5e2e0f; continue;
      case 0x5e2e0f:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2e0f: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2e11: cmp eax, edi
        if (R.zf) { pc = 0x5e2e1e; continue; } // 5e2e13: je 0x5e2e1e
        pc = 0x5e2e15; continue;
      case 0x5e2e15:
        R.push((R.eax >>> 0)); // 5e2e15: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2e16: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2e1b: add esp, 4
        pc = 0x5e2e1e; continue;
      case 0x5e2e1e:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2e1e: add esi, 0x14
        R.sub((R.esi >>> 0), 0xaea9c4, 32); // 5e2e21: cmp esi, 0xaea9c4
        if (R.cLE) { pc = 0x5e2e0f; continue; } // 5e2e27: jle 0x5e2e0f
        pc = 0x5e2e29; continue;
      case 0x5e2e29:
        R.esi = (0xaeac5c) | 0; // 5e2e29: mov esi, 0xaeac5c
        pc = 0x5e2e2e; continue;
      case 0x5e2e2e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5e2e2e: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 5e2e30: cmp eax, edi
        if (R.zf) { pc = 0x5e2e3d; continue; } // 5e2e32: je 0x5e2e3d
        pc = 0x5e2e34; continue;
      case 0x5e2e34:
        R.push((R.eax >>> 0)); // 5e2e34: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5e2e35: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5e2e3a: add esp, 4
        pc = 0x5e2e3d; continue;
      case 0x5e2e3d:
        R.esi = (R.add((R.esi >>> 0), 0x14, 32)) | 0; // 5e2e3d: add esi, 0x14
        R.sub((R.esi >>> 0), 0xaebdc8, 32); // 5e2e40: cmp esi, 0xaebdc8
        if (R.cLE) { pc = 0x5e2e2e; continue; } // 5e2e46: jle 0x5e2e2e
        pc = 0x5e2e48; continue;
      case 0x5e2e48:
        R.edi = (R.pop()) | 0; // 5e2e48: pop edi
        R.esi = (R.pop()) | 0; // 5e2e49: pop esi
        return R.ret(0); // 5e2e4a: ret 
      default: throw new Error(`f_5e2cc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
