// 0x8d2fa0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6710=1tc, 669470=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8d2fa0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8d2fa0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x8d2fa0:
        R.edx = (R.m.u32(((0x9cf684) | 0) >>> 0)) | 0; // 8d2fa0: mov edx, dword ptr [0x9cf684]
        R.push((R.esi >>> 0)); // 8d2fa6: push esi
        R.esi = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8d2fa7: mov esi, dword ptr [esp + 8]
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 8d2fab: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 8d2fae: mov ecx, dword ptr [eax]
        R.sub((R.ecx >>> 0), (R.edx >>> 0), 32); // 8d2fb0: cmp ecx, edx
        if (!R.zf) { pc = 0x8d2feb; continue; } // 8d2fb2: jne 0x8d2feb
        pc = 0x8d2fb4; continue;
      case 0x8d2fb4:
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 8d2fb4: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d2fb7: mov ecx, dword ptr [esp + 0x10]
        R.eax = (R.m.u32(((R.edx + 0x53) | 0) >>> 0)) | 0; // 8d2fbb: mov eax, dword ptr [edx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2fbe: test eax, eax
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 8d2fc0: mov dword ptr [ecx], eax
        if (R.zf) { pc = 0x8d2fd8; continue; } // 8d2fc2: je 0x8d2fd8
        pc = 0x8d2fc4; continue;
      case 0x8d2fc4:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d2fc4: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.eax + 0x71) | 0) >>> 0)) | 0; // 8d2fc8: mov eax, dword ptr [eax + 0x71]
        R.esi = (R.pop()) | 0; // 8d2fcb: pop esi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 8d2fcc: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8d2fce: mov eax, dword ptr [esp + 8]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 8d2fd2: mov byte ptr [eax], 1
        return R.ret(4); // 8d2fd5: ret 0x10
      case 0x8d2fd8:
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d2fd8: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8d2fdc: xor eax, eax
        R.esi = (R.pop()) | 0; // 8d2fde: pop esi
        R.m.w32(((R.edx) | 0) >>> 0, (R.eax >>> 0)); // 8d2fdf: mov dword ptr [edx], eax
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 8d2fe1: mov eax, dword ptr [esp + 8]
        R.m.w8(((R.eax) | 0) >>> 0, 0x1); // 8d2fe5: mov byte ptr [eax], 1
        return R.ret(4); // 8d2fe8: ret 0x10
      case 0x8d2feb:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8d2feb: mov ecx, dword ptr [0xae2c74]
        R.push((R.eax >>> 0)); // 8d2ff1: push eax
        R.call(0x5c6710, { n: 1, thisEcx: true, calleeClean: true }); // 8d2ff2: call 0x5c6710
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8d2ff7: test eax, eax
        if (R.zf) { pc = 0x8d301a; continue; } // 8d2ff9: je 0x8d301a
        pc = 0x8d2ffb; continue;
      case 0x8d2ffb:
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d2ffb: mov ecx, dword ptr [esp + 0x10]
        R.edx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d2fff: mov edx, dword ptr [esp + 0x14]
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8d3003: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 8d3007: pop esi
        R.m.w32(((R.ecx) | 0) >>> 0, 0x0); // 8d3008: mov dword ptr [ecx], 0
        R.m.w32(((R.edx) | 0) >>> 0, 0x0); // 8d300e: mov dword ptr [edx], 0
        R.m.w8(((R.eax) | 0) >>> 0, 0xff); // 8d3014: mov byte ptr [eax], 0xff
        return R.ret(4); // 8d3017: ret 0x10
      case 0x8d301a:
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 8d301a: mov ecx, dword ptr [esi + 0x14]
        R.push((R.ecx >>> 0)); // 8d301d: push ecx
        R.call(0x669470, { n: 1, thisEcx: true, calleeClean: false }); // 8d301e: call 0x669470
        R.ecx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8d3023: movsx ecx, al
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8d3026: add esp, 4
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 8d3029: cmp al, 1
        R.edx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 8d302b: lea edx, [ecx + ecx*8]
        R.ecx = (R.m.u32(((R.edx * 8 + 0xb63d60) | 0) >>> 0)) | 0; // 8d302e: mov ecx, dword ptr [edx*8 + 0xb63d60]
        R.edx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 8d3035: mov edx, dword ptr [esp + 0x10]
        R.m.w32(((R.edx) | 0) >>> 0, (R.ecx >>> 0)); // 8d3039: mov dword ptr [edx], ecx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 8d303b: mov ecx, dword ptr [esi + 0x14]
        R.edx = (R.m.u32(((R.ecx + 0x59) | 0) >>> 0)) | 0; // 8d303e: mov edx, dword ptr [ecx + 0x59]
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 8d3041: mov ecx, dword ptr [esp + 0x14]
        R.m.w32(((R.ecx) | 0) >>> 0, (R.edx >>> 0)); // 8d3045: mov dword ptr [ecx], edx
        if (R.zf) { pc = 0x8d3077; continue; } // 8d3047: je 0x8d3077
        pc = 0x8d3049; continue;
      case 0x8d3049:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 8d3049: test al, al
        if (R.zf) { pc = 0x8d3077; continue; } // 8d304b: je 0x8d3077
        pc = 0x8d304d; continue;
      case 0x8d304d:
        R.sub(((R.eax >>> 0) & 0xff), 0x3, 8); // 8d304d: cmp al, 3
        if (R.zf) { pc = 0x8d306c; continue; } // 8d304f: je 0x8d306c
        pc = 0x8d3051; continue;
      case 0x8d3051:
        R.sub(((R.eax >>> 0) & 0xff), 0x4, 8); // 8d3051: cmp al, 4
        if (R.zf) { pc = 0x8d306c; continue; } // 8d3053: je 0x8d306c
        pc = 0x8d3055; continue;
      case 0x8d3055:
        R.sub(((R.eax >>> 0) & 0xff), 0x5, 8); // 8d3055: cmp al, 5
        if (R.zf) { pc = 0x8d306c; continue; } // 8d3057: je 0x8d306c
        pc = 0x8d3059; continue;
      case 0x8d3059:
        R.sub(((R.eax >>> 0) & 0xff), 0x6, 8); // 8d3059: cmp al, 6
        if (R.zf) { pc = 0x8d306c; continue; } // 8d305b: je 0x8d306c
        pc = 0x8d305d; continue;
      case 0x8d305d:
        R.sub(((R.eax >>> 0) & 0xff), 0x7, 8); // 8d305d: cmp al, 7
        if (R.zf) { pc = 0x8d306c; continue; } // 8d305f: je 0x8d306c
        pc = 0x8d3061; continue;
      case 0x8d3061:
        R.edx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8d3061: mov edx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 8d3065: pop esi
        R.m.w8(((R.edx) | 0) >>> 0, 0x1); // 8d3066: mov byte ptr [edx], 1
        return R.ret(4); // 8d3069: ret 0x10
      case 0x8d306c:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8d306c: mov eax, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 8d3070: pop esi
        R.m.w8(((R.eax) | 0) >>> 0, 0x2); // 8d3071: mov byte ptr [eax], 2
        return R.ret(4); // 8d3074: ret 0x10
      case 0x8d3077:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8d3077: mov ecx, dword ptr [esp + 0xc]
        R.esi = (R.pop()) | 0; // 8d307b: pop esi
        R.m.w8(((R.ecx) | 0) >>> 0, 0x4); // 8d307c: mov byte ptr [ecx], 4
        return R.ret(4); // 8d307f: ret 0x10
      default: throw new Error(`f_8d2fa0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
