// 0x414b40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_414b40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x414b40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x414b40:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 414b40: mov edx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 414b44: push esi
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 414b45: test edx, edx
        R.push((R.edi >>> 0)); // 414b47: push edi
        if (R.zf) { pc = 0x414b65; continue; } // 414b48: je 0x414b65
        pc = 0x414b4a; continue;
      case 0x414b4a:
        R.eax = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 414b4a: mov eax, dword ptr [edx + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414b4d: test eax, eax
        if (R.zf) { pc = 0x414b65; continue; } // 414b4f: je 0x414b65
        pc = 0x414b51; continue;
      case 0x414b51:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 414b51: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf2c0) | 0) >>> 0)) | 0; // 414b53: mov ecx, dword ptr [0x9cf2c0]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 414b59: cmp eax, ecx
        if (!R.zf) { pc = 0x414b65; continue; } // 414b5b: jne 0x414b65
        pc = 0x414b5d; continue;
      case 0x414b5d:
        R.edi = (R.pop()) | 0; // 414b5d: pop edi
        R.eax = (0x1) | 0; // 414b5e: mov eax, 1
        R.esi = (R.pop()) | 0; // 414b63: pop esi
        return R.ret(0); // 414b64: ret 
      case 0x414b65:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 414b65: mov esi, dword ptr [esp + 0x10]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 414b69: test esi, esi
        if (R.zf) { pc = 0x414b8e; continue; } // 414b6b: je 0x414b8e
        pc = 0x414b6d; continue;
      case 0x414b6d:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 414b6d: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414b70: test eax, eax
        if (R.zf) { pc = 0x414b8e; continue; } // 414b72: je 0x414b8e
        pc = 0x414b74; continue;
      case 0x414b74:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 414b74: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414b77: test eax, eax
        if (R.zf) { pc = 0x414b8e; continue; } // 414b79: je 0x414b8e
        pc = 0x414b7b; continue;
      case 0x414b7b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 414b7b: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf244) | 0) >>> 0)) | 0; // 414b7d: mov eax, dword ptr [0x9cf244]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 414b82: cmp ecx, eax
        if (!R.zf) { pc = 0x414b8e; continue; } // 414b84: jne 0x414b8e
        pc = 0x414b86; continue;
      case 0x414b86:
        R.edi = (R.pop()) | 0; // 414b86: pop edi
        R.eax = (0x1) | 0; // 414b87: mov eax, 1
        R.esi = (R.pop()) | 0; // 414b8c: pop esi
        return R.ret(0); // 414b8d: ret 
      case 0x414b8e:
        R.edi = (R.m.u32(((0x9cf300) | 0) >>> 0)) | 0; // 414b8e: mov edi, dword ptr [0x9cf300]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 414b94: test edx, edx
        if (R.zf) { pc = 0x414ba3; continue; } // 414b96: je 0x414ba3
        pc = 0x414b98; continue;
      case 0x414b98:
        R.eax = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 414b98: mov eax, dword ptr [edx + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414b9b: test eax, eax
        if (R.zf) { pc = 0x414ba3; continue; } // 414b9d: je 0x414ba3
        pc = 0x414b9f; continue;
      case 0x414b9f:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.edi >>> 0), 32); // 414b9f: cmp dword ptr [eax], edi
        if (R.zf) { pc = 0x414bbd; continue; } // 414ba1: je 0x414bbd
        pc = 0x414ba3; continue;
      case 0x414ba3:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 414ba3: test esi, esi
        if (R.zf) { pc = 0x414be4; continue; } // 414ba5: je 0x414be4
        pc = 0x414ba7; continue;
      case 0x414ba7:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 414ba7: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414baa: test eax, eax
        if (R.zf) { pc = 0x414be4; continue; } // 414bac: je 0x414be4
        pc = 0x414bae; continue;
      case 0x414bae:
        R.ecx = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 414bae: mov ecx, dword ptr [eax + 0x5d]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 414bb1: test ecx, ecx
        if (R.zf) { pc = 0x414bc5; continue; } // 414bb3: je 0x414bc5
        pc = 0x414bb5; continue;
      case 0x414bb5:
        R.push((R.ebx >>> 0)); // 414bb5: push ebx
        R.ebx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 414bb6: mov ebx, dword ptr [ecx]
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 414bb8: cmp ebx, edi
        R.ebx = (R.pop()) | 0; // 414bba: pop ebx
        if (!R.zf) { pc = 0x414bc5; continue; } // 414bbb: jne 0x414bc5
        pc = 0x414bbd; continue;
      case 0x414bbd:
        R.edi = (R.pop()) | 0; // 414bbd: pop edi
        R.eax = (0x1) | 0; // 414bbe: mov eax, 1
        R.esi = (R.pop()) | 0; // 414bc3: pop esi
        return R.ret(0); // 414bc4: ret 
      case 0x414bc5:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414bc5: test eax, eax
        if (R.zf) { pc = 0x414be4; continue; } // 414bc7: je 0x414be4
        pc = 0x414bc9; continue;
      case 0x414bc9:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 414bc9: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414bcc: test eax, eax
        if (R.zf) { pc = 0x414be4; continue; } // 414bce: je 0x414be4
        pc = 0x414bd0; continue;
      case 0x414bd0:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 414bd0: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((0x9cf338) | 0) >>> 0)) | 0; // 414bd2: mov ecx, dword ptr [0x9cf338]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 414bd8: cmp eax, ecx
        if (!R.zf) { pc = 0x414be4; continue; } // 414bda: jne 0x414be4
        pc = 0x414bdc; continue;
      case 0x414bdc:
        R.edi = (R.pop()) | 0; // 414bdc: pop edi
        R.eax = (0x1) | 0; // 414bdd: mov eax, 1
        R.esi = (R.pop()) | 0; // 414be2: pop esi
        return R.ret(0); // 414be3: ret 
      case 0x414be4:
        R.ecx = (R.m.u32(((0x9cf4a8) | 0) >>> 0)) | 0; // 414be4: mov ecx, dword ptr [0x9cf4a8]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 414bea: test edx, edx
        if (R.zf) { pc = 0x414bf9; continue; } // 414bec: je 0x414bf9
        pc = 0x414bee; continue;
      case 0x414bee:
        R.eax = (R.m.u32(((R.edx + 0x1a) | 0) >>> 0)) | 0; // 414bee: mov eax, dword ptr [edx + 0x1a]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414bf1: test eax, eax
        if (R.zf) { pc = 0x414bf9; continue; } // 414bf3: je 0x414bf9
        pc = 0x414bf5; continue;
      case 0x414bf5:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 414bf5: cmp dword ptr [eax], ecx
        if (R.zf) { pc = 0x414c0f; continue; } // 414bf7: je 0x414c0f
        pc = 0x414bf9; continue;
      case 0x414bf9:
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 414bf9: test esi, esi
        if (R.zf) { pc = 0x414c17; continue; } // 414bfb: je 0x414c17
        pc = 0x414bfd; continue;
      case 0x414bfd:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 414bfd: mov eax, dword ptr [esi + 0x14]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414c00: test eax, eax
        if (R.zf) { pc = 0x414c17; continue; } // 414c02: je 0x414c17
        pc = 0x414c04; continue;
      case 0x414c04:
        R.eax = (R.m.u32(((R.eax + 0x5d) | 0) >>> 0)) | 0; // 414c04: mov eax, dword ptr [eax + 0x5d]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 414c07: test eax, eax
        if (R.zf) { pc = 0x414c17; continue; } // 414c09: je 0x414c17
        pc = 0x414c0b; continue;
      case 0x414c0b:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.ecx >>> 0), 32); // 414c0b: cmp dword ptr [eax], ecx
        if (!R.zf) { pc = 0x414c17; continue; } // 414c0d: jne 0x414c17
        pc = 0x414c0f; continue;
      case 0x414c0f:
        R.edi = (R.pop()) | 0; // 414c0f: pop edi
        R.eax = (0x1) | 0; // 414c10: mov eax, 1
        R.esi = (R.pop()) | 0; // 414c15: pop esi
        return R.ret(0); // 414c16: ret 
      case 0x414c17:
        R.edi = (R.pop()) | 0; // 414c17: pop edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 414c18: xor eax, eax
        R.esi = (R.pop()) | 0; // 414c1a: pop esi
        return R.ret(0); // 414c1b: ret 
      default: throw new Error(`f_414b40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
