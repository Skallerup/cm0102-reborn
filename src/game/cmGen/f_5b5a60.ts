// 0x5b5a60 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';
import { ROT } from './x86';

const RO_5b5c4c_1u = [0x0, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x1, 0x7, 0x2, 0x7, 0x7, 0x7, 0x3, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x4, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x5, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x7, 0x6, 0x90, 0x90, 0x90, 0x90, 0x81, 0xec, 0x8, 0x4, 0x0, 0x0, 0x53, 0x8b, 0x9c, 0x24, 0x10, 0x4, 0x0, 0x0, 0x55, 0x56, 0x57, 0x33, 0xff, 0x3b, 0xdf, 0x8b, 0xe9, 0xf, 0x85, 0x8b, 0x0, 0x0, 0x0, 0x39, 0xbc, 0x24, 0x20, 0x4, 0x0, 0x0, 0xf, 0x85, 0xa9, 0xb, 0x0, 0x0, 0x57, 0x8d, 0x84, 0x24, 0x20, 0x2, 0x0, 0x0, 0x68, 0x9c, 0xc7, 0x9c, 0x0, 0x50, 0xe8, 0x52, 0xef, 0x38];

export function f_5b5a60(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5b5a60;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5b5a60:
        R.eax = (((R.m.u16(((R.esp + 0x4) | 0) >>> 0)) << 16 >> 16)) | 0; // 5b5a60: movsx eax, word ptr [esp + 4]
        R.sub((R.eax >>> 0), 0x208, 32); // 5b5a65: cmp eax, 0x208
        if (!R.cLE) { pc = 0x5b5b4f; continue; } // 5b5a6a: jg 0x5b5b4f
        pc = 0x5b5a70; continue;
      case 0x5b5a70:
        if (R.zf) { pc = 0x5b5b47; continue; } // 5b5a70: je 0x5b5b47
        pc = 0x5b5a76; continue;
      case 0x5b5a76:
        R.sub((R.eax >>> 0), 0x102, 32); // 5b5a76: cmp eax, 0x102
        if (!R.cLE) { pc = 0x5b5ada; continue; } // 5b5a7b: jg 0x5b5ada
        pc = 0x5b5a7d; continue;
      case 0x5b5a7d:
        if (R.zf) { pc = 0x5b5ad2; continue; } // 5b5a7d: je 0x5b5ad2
        pc = 0x5b5a7f; continue;
      case 0x5b5a7f:
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5b5a7f: dec eax
        R.sub((R.eax >>> 0), 0xbf, 32); // 5b5a80: cmp eax, 0xbf
        if (!R.cBE) { pc = 0x5b5c0c; continue; } // 5b5a85: ja 0x5b5c0c
        pc = 0x5b5a8b; continue;
      case 0x5b5a8b:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5b5a8b: xor ecx, ecx
        R.ecx = ((R.ecx & 0xffffff00) | (((ROT(RO_5b5c4c_1u, 0x5b5c4c, 1, ((R.eax + 0x5b5c4c) | 0))) & 0xff) << 0)) | 0; // 5b5a8d: mov cl, byte ptr [eax + 0x5b5c4c]
        pc = [0x5b5a9a, 0x5b5aa2, 0x5b5aaa, 0x5b5ab2, 0x5b5aba, 0x5b5ac2, 0x5b5aca, 0x5b5c0c][R.ecx >>> 0]; continue; // 5b5a93: jmp dword ptr [ecx*4 + 0x5b5c2c]
      case 0x5b5a9a:
        R.eax = (0x1) | 0; // 5b5a9a: mov eax, 1
        return R.ret(1); // 5b5a9f: ret 4
      case 0x5b5aa2:
        R.eax = (0x2) | 0; // 5b5aa2: mov eax, 2
        return R.ret(1); // 5b5aa7: ret 4
      case 0x5b5aaa:
        R.eax = (0x40) | 0; // 5b5aaa: mov eax, 0x40
        return R.ret(1); // 5b5aaf: ret 4
      case 0x5b5ab2:
        R.eax = (0x800) | 0; // 5b5ab2: mov eax, 0x800
        return R.ret(1); // 5b5ab7: ret 4
      case 0x5b5aba:
        R.eax = (0x10000) | 0; // 5b5aba: mov eax, 0x10000
        return R.ret(1); // 5b5abf: ret 4
      case 0x5b5ac2:
        R.eax = (0x200000) | 0; // 5b5ac2: mov eax, 0x200000
        return R.ret(1); // 5b5ac7: ret 4
      case 0x5b5aca:
        R.eax = (0x4000000) | 0; // 5b5aca: mov eax, 0x4000000
        return R.ret(1); // 5b5acf: ret 4
      case 0x5b5ad2:
        R.eax = (0x4) | 0; // 5b5ad2: mov eax, 4
        return R.ret(1); // 5b5ad7: ret 4
      case 0x5b5ada:
        R.sub((R.eax >>> 0), 0x120, 32); // 5b5ada: cmp eax, 0x120
        if (!R.cLE) { pc = 0x5b5b18; continue; } // 5b5adf: jg 0x5b5b18
        pc = 0x5b5ae1; continue;
      case 0x5b5ae1:
        if (R.zf) { pc = 0x5b5b10; continue; } // 5b5ae1: je 0x5b5b10
        pc = 0x5b5ae3; continue;
      case 0x5b5ae3:
        R.eax = (R.sub((R.eax >>> 0), 0x104, 32)) | 0; // 5b5ae3: sub eax, 0x104
        if (R.zf) { pc = 0x5b5b08; continue; } // 5b5ae8: je 0x5b5b08
        pc = 0x5b5aea; continue;
      case 0x5b5aea:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5b5aea: sub eax, 4
        if (R.zf) { pc = 0x5b5b00; continue; } // 5b5aed: je 0x5b5b00
        pc = 0x5b5aef; continue;
      case 0x5b5aef:
        R.eax = (R.sub((R.eax >>> 0), 0x8, 32)) | 0; // 5b5aef: sub eax, 8
        if (!R.zf) { pc = 0x5b5c0c; continue; } // 5b5af2: jne 0x5b5c0c
        pc = 0x5b5af8; continue;
      case 0x5b5af8:
        R.eax = (0x20000) | 0; // 5b5af8: mov eax, 0x20000
        return R.ret(1); // 5b5afd: ret 4
      case 0x5b5b00:
        R.eax = (0x1000) | 0; // 5b5b00: mov eax, 0x1000
        return R.ret(1); // 5b5b05: ret 4
      case 0x5b5b08:
        R.eax = (0x80) | 0; // 5b5b08: mov eax, 0x80
        return R.ret(1); // 5b5b0d: ret 4
      case 0x5b5b10:
        R.eax = (0x400000) | 0; // 5b5b10: mov eax, 0x400000
        return R.ret(1); // 5b5b15: ret 4
      case 0x5b5b18:
        R.eax = (R.sub((R.eax >>> 0), 0x140, 32)) | 0; // 5b5b18: sub eax, 0x140
        if (R.zf) { pc = 0x5b5b3f; continue; } // 5b5b1d: je 0x5b5b3f
        pc = 0x5b5b1f; continue;
      case 0x5b5b1f:
        R.eax = (R.sub((R.eax >>> 0), 0xc2, 32)) | 0; // 5b5b1f: sub eax, 0xc2
        if (R.zf) { pc = 0x5b5b37; continue; } // 5b5b24: je 0x5b5b37
        pc = 0x5b5b26; continue;
      case 0x5b5b26:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 5b5b26: sub eax, 2
        if (!R.zf) { pc = 0x5b5c0c; continue; } // 5b5b29: jne 0x5b5c0c
        pc = 0x5b5b2f; continue;
      case 0x5b5b2f:
        R.eax = (0x100) | 0; // 5b5b2f: mov eax, 0x100
        return R.ret(1); // 5b5b34: ret 4
      case 0x5b5b37:
        R.eax = (0x8) | 0; // 5b5b37: mov eax, 8
        return R.ret(1); // 5b5b3c: ret 4
      case 0x5b5b3f:
        R.eax = (0x8000000) | 0; // 5b5b3f: mov eax, 0x8000000
        return R.ret(1); // 5b5b44: ret 4
      case 0x5b5b47:
        R.eax = (0x2000) | 0; // 5b5b47: mov eax, 0x2000
        return R.ret(1); // 5b5b4c: ret 4
      case 0x5b5b4f:
        R.sub((R.eax >>> 0), 0x420, 32); // 5b5b4f: cmp eax, 0x420
        if (!R.cLE) { pc = 0x5b5bc7; continue; } // 5b5b54: jg 0x5b5bc7
        pc = 0x5b5b56; continue;
      case 0x5b5b56:
        if (R.zf) { pc = 0x5b5bbf; continue; } // 5b5b56: je 0x5b5bbf
        pc = 0x5b5b58; continue;
      case 0x5b5b58:
        R.sub((R.eax >>> 0), 0x402, 32); // 5b5b58: cmp eax, 0x402
        if (!R.cLE) { pc = 0x5b5b96; continue; } // 5b5b5d: jg 0x5b5b96
        pc = 0x5b5b5f; continue;
      case 0x5b5b5f:
        if (R.zf) { pc = 0x5b5b8e; continue; } // 5b5b5f: je 0x5b5b8e
        pc = 0x5b5b61; continue;
      case 0x5b5b61:
        R.eax = (R.sub((R.eax >>> 0), 0x210, 32)) | 0; // 5b5b61: sub eax, 0x210
        if (R.zf) { pc = 0x5b5b86; continue; } // 5b5b66: je 0x5b5b86
        pc = 0x5b5b68; continue;
      case 0x5b5b68:
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 5b5b68: sub eax, 0x10
        if (R.zf) { pc = 0x5b5b7e; continue; } // 5b5b6b: je 0x5b5b7e
        pc = 0x5b5b6d; continue;
      case 0x5b5b6d:
        R.eax = (R.sub((R.eax >>> 0), 0x20, 32)) | 0; // 5b5b6d: sub eax, 0x20
        if (!R.zf) { pc = 0x5b5c0c; continue; } // 5b5b70: jne 0x5b5c0c
        pc = 0x5b5b76; continue;
      case 0x5b5b76:
        R.eax = (0x10000000) | 0; // 5b5b76: mov eax, 0x10000000
        return R.ret(1); // 5b5b7b: ret 4
      case 0x5b5b7e:
        R.eax = (0x800000) | 0; // 5b5b7e: mov eax, 0x800000
        return R.ret(1); // 5b5b83: ret 4
      case 0x5b5b86:
        R.eax = (0x40000) | 0; // 5b5b86: mov eax, 0x40000
        return R.ret(1); // 5b5b8b: ret 4
      case 0x5b5b8e:
        R.eax = (0x10) | 0; // 5b5b8e: mov eax, 0x10
        return R.ret(1); // 5b5b93: ret 4
      case 0x5b5b96:
        R.eax = (R.sub((R.eax >>> 0), 0x404, 32)) | 0; // 5b5b96: sub eax, 0x404
        if (R.zf) { pc = 0x5b5bb7; continue; } // 5b5b9b: je 0x5b5bb7
        pc = 0x5b5b9d; continue;
      case 0x5b5b9d:
        R.eax = (R.sub((R.eax >>> 0), 0x4, 32)) | 0; // 5b5b9d: sub eax, 4
        if (R.zf) { pc = 0x5b5baf; continue; } // 5b5ba0: je 0x5b5baf
        pc = 0x5b5ba2; continue;
      case 0x5b5ba2:
        R.eax = (R.sub((R.eax >>> 0), 0x8, 32)) | 0; // 5b5ba2: sub eax, 8
        if (!R.zf) { pc = 0x5b5c0c; continue; } // 5b5ba5: jne 0x5b5c0c
        pc = 0x5b5ba7; continue;
      case 0x5b5ba7:
        R.eax = (0x80000) | 0; // 5b5ba7: mov eax, 0x80000
        return R.ret(1); // 5b5bac: ret 4
      case 0x5b5baf:
        R.eax = (0x4000) | 0; // 5b5baf: mov eax, 0x4000
        return R.ret(1); // 5b5bb4: ret 4
      case 0x5b5bb7:
        R.eax = (0x200) | 0; // 5b5bb7: mov eax, 0x200
        return R.ret(1); // 5b5bbc: ret 4
      case 0x5b5bbf:
        R.eax = (0x1000000) | 0; // 5b5bbf: mov eax, 0x1000000
        return R.ret(1); // 5b5bc4: ret 4
      case 0x5b5bc7:
        R.sub((R.eax >>> 0), 0x808, 32); // 5b5bc7: cmp eax, 0x808
        if (!R.cLE) { pc = 0x5b5bfb; continue; } // 5b5bcc: jg 0x5b5bfb
        pc = 0x5b5bce; continue;
      case 0x5b5bce:
        if (R.zf) { pc = 0x5b5bf3; continue; } // 5b5bce: je 0x5b5bf3
        pc = 0x5b5bd0; continue;
      case 0x5b5bd0:
        R.eax = (R.sub((R.eax >>> 0), 0x440, 32)) | 0; // 5b5bd0: sub eax, 0x440
        if (R.zf) { pc = 0x5b5beb; continue; } // 5b5bd5: je 0x5b5beb
        pc = 0x5b5bd7; continue;
      case 0x5b5bd7:
        R.eax = (R.sub((R.eax >>> 0), 0x3c2, 32)) | 0; // 5b5bd7: sub eax, 0x3c2
        if (R.zf) { pc = 0x5b5be3; continue; } // 5b5bdc: je 0x5b5be3
        pc = 0x5b5bde; continue;
      case 0x5b5bde:
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 5b5bde: sub eax, 2
        if (!R.zf) { pc = 0x5b5c0c; continue; } // 5b5be1: jne 0x5b5c0c
        pc = 0x5b5be3; continue;
      case 0x5b5be3:
        R.eax = (0x400) | 0; // 5b5be3: mov eax, 0x400
        return R.ret(1); // 5b5be8: ret 4
      case 0x5b5beb:
        R.eax = (0x20000000) | 0; // 5b5beb: mov eax, 0x20000000
        return R.ret(1); // 5b5bf0: ret 4
      case 0x5b5bf3:
        R.eax = (0x8000) | 0; // 5b5bf3: mov eax, 0x8000
        return R.ret(1); // 5b5bf8: ret 4
      case 0x5b5bfb:
        R.eax = (R.sub((R.eax >>> 0), 0x810, 32)) | 0; // 5b5bfb: sub eax, 0x810
        if (R.zf) { pc = 0x5b5c21; continue; } // 5b5c00: je 0x5b5c21
        pc = 0x5b5c02; continue;
      case 0x5b5c02:
        R.eax = (R.sub((R.eax >>> 0), 0x10, 32)) | 0; // 5b5c02: sub eax, 0x10
        if (R.zf) { pc = 0x5b5c19; continue; } // 5b5c05: je 0x5b5c19
        pc = 0x5b5c07; continue;
      case 0x5b5c07:
        R.eax = (R.sub((R.eax >>> 0), 0x20, 32)) | 0; // 5b5c07: sub eax, 0x20
        if (R.zf) { pc = 0x5b5c11; continue; } // 5b5c0a: je 0x5b5c11
        pc = 0x5b5c0c; continue;
      case 0x5b5c0c:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5b5c0c: xor eax, eax
        return R.ret(1); // 5b5c0e: ret 4
      case 0x5b5c11:
        R.eax = (0x40000000) | 0; // 5b5c11: mov eax, 0x40000000
        return R.ret(1); // 5b5c16: ret 4
      case 0x5b5c19:
        R.eax = (0x2000000) | 0; // 5b5c19: mov eax, 0x2000000
        return R.ret(1); // 5b5c1e: ret 4
      case 0x5b5c21:
        R.eax = (0x100000) | 0; // 5b5c21: mov eax, 0x100000
        return R.ret(1); // 5b5c26: ret 4
      default: throw new Error(`f_5b5a60: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
