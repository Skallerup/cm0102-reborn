// 0x55d270 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 600a50=5, 7e85b0=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_55d270(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x55d270;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x55d270:
        R.push((R.ebx >>> 0)); // 55d270: push ebx
        R.push((R.ebp >>> 0)); // 55d271: push ebp
        R.push((R.esi >>> 0)); // 55d272: push esi
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 55d273: mov esi, dword ptr [esp + 0x10]
        R.push((R.edi >>> 0)); // 55d277: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 55d278: mov edi, ecx
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 55d27a: test esi, esi
        if (R.zf) { pc = 0x55d28e; continue; } // 55d27c: je 0x55d28e
        pc = 0x55d27e; continue;
      case 0x55d27e:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 55d27e: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 55d280: mov ecx, dword ptr [0xae2364]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 55d286: cmp eax, ecx
        if (!R.cL) { pc = 0x55d34d; continue; } // 55d288: jge 0x55d34d
        pc = 0x55d28e; continue;
      case 0x55d28e:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 55d28e: mov eax, dword ptr [0xadadfc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d293: test eax, eax
        if (R.zf) { pc = 0x55d34d; continue; } // 55d295: je 0x55d34d
        pc = 0x55d29b; continue;
      case 0x55d29b:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 55d29b: mov ecx, dword ptr [esp + 0x18]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 55d29f: mov edx, dword ptr [ecx]
        R.eax = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55d2a1: mov eax, dword ptr [eax + edx*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d2a4: test eax, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 55d2a6: mov dword ptr [esp + 0x14], eax
        if (R.zf) { pc = 0x55d34d; continue; } // 55d2aa: je 0x55d34d
        pc = 0x55d2b0; continue;
      case 0x55d2b0:
        R.ebx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 55d2b0: mov ebx, dword ptr [esp + 0x20]
        R.ebp = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 55d2b4: mov ebp, dword ptr [esp + 0x1c]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55d2b8: mov eax, dword ptr [edi]
        R.push((R.ebx >>> 0)); // 55d2ba: push ebx
        R.push((R.ebp >>> 0)); // 55d2bb: push ebp
        R.push(0x1); // 55d2bc: push 1
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 55d2be: mov ecx, dword ptr [eax]
        R.push((R.esi >>> 0)); // 55d2c0: push esi
        R.call(0x7e85b0, { n: 4, thisEcx: true, calleeClean: true }); // 55d2c1: call 0x7e85b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d2c6: test eax, eax
        if (R.zf) { pc = 0x55d2d6; continue; } // 55d2c8: je 0x55d2d6
        pc = 0x55d2ca; continue;
      case 0x55d2ca:
        R.edi = (R.pop()) | 0; // 55d2ca: pop edi
        R.esi = (R.pop()) | 0; // 55d2cb: pop esi
        R.ebp = (R.pop()) | 0; // 55d2cc: pop ebp
        R.eax = (0x1) | 0; // 55d2cd: mov eax, 1
        R.ebx = (R.pop()) | 0; // 55d2d2: pop ebx
        return R.ret(4); // 55d2d3: ret 0x10
      case 0x55d2d6:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 55d2d6: mov ecx, dword ptr [esp + 0x14]
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + 0x50) | 0) >>> 0)) & 0xff) << 0)) | 0; // 55d2da: mov al, byte ptr [ecx + 0x50]
        R.sub(((R.eax >>> 0) & 0xff), 0xff, 8); // 55d2dd: cmp al, 0xff
        if (R.zf) { pc = 0x55d34d; continue; } // 55d2df: je 0x55d34d
        pc = 0x55d2e1; continue;
      case 0x55d2e1:
        R.edx = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 55d2e1: movsx edx, al
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 55d2e4: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((R.eax + R.edx * 4) | 0) >>> 0)) | 0; // 55d2e6: mov ecx, dword ptr [eax + edx*4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 55d2e9: test ecx, ecx
        if (R.zf) { pc = 0x55d34d; continue; } // 55d2eb: je 0x55d34d
        pc = 0x55d2ed; continue;
      case 0x55d2ed:
        R.push((R.ebx >>> 0)); // 55d2ed: push ebx
        R.push((R.ebp >>> 0)); // 55d2ee: push ebp
        R.push(0x0); // 55d2ef: push 0
        R.push((R.esi >>> 0)); // 55d2f1: push esi
        R.call(0x7e85b0, { n: 4, thisEcx: true, calleeClean: true }); // 55d2f2: call 0x7e85b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d2f7: test eax, eax
        if (R.zf) { pc = 0x55d34d; continue; } // 55d2f9: je 0x55d34d
        pc = 0x55d2fb; continue;
      case 0x55d2fb:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 55d2fb: mov eax, dword ptr [esi + 0x39]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d2fe: test eax, eax
        if (R.zf) { pc = 0x55d341; continue; } // 55d300: je 0x55d341
        pc = 0x55d302; continue;
      case 0x55d302:
        R.push(0x0); // 55d302: push 0
        R.push(0x0); // 55d304: push 0
        R.push(0x1); // 55d306: push 1
        R.push(0x0); // 55d308: push 0
        R.push((R.eax >>> 0)); // 55d30a: push eax
        R.call(0x600a50, { n: 5, thisEcx: false, calleeClean: false }); // 55d30b: call 0x600a50
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 55d310: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 55d313: test eax, eax
        if (R.zf) { pc = 0x55d341; continue; } // 55d315: je 0x55d341
        pc = 0x55d317; continue;
      case 0x55d317:
        R.eax = (R.m.u32(((R.esi + 0x39) | 0) >>> 0)) | 0; // 55d317: mov eax, dword ptr [esi + 0x39]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 55d31a: xor cl, cl
        R.eax = (R.add((R.eax >>> 0), 0x1e0, 32)) | 0; // 55d31c: add eax, 0x1e0
        pc = 0x55d321; continue;
      case 0x55d321:
        R.sub(R.m.u32(((R.eax) | 0) >>> 0), (R.esi >>> 0), 32); // 55d321: cmp dword ptr [eax], esi
        if (R.zf) { pc = 0x55d33b; continue; } // 55d323: je 0x55d33b
        pc = 0x55d325; continue;
      case 0x55d325:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 55d325: inc cl
        R.eax = (R.add((R.eax >>> 0), 0x4, 32)) | 0; // 55d327: add eax, 4
        R.sub(((R.ecx >>> 0) & 0xff), 0x14, 8); // 55d32a: cmp cl, 0x14
        if (R.cL) { pc = 0x55d321; continue; } // 55d32d: jl 0x55d321
        pc = 0x55d32f; continue;
      case 0x55d32f:
        R.edi = (R.pop()) | 0; // 55d32f: pop edi
        R.esi = (R.pop()) | 0; // 55d330: pop esi
        R.ebp = (R.pop()) | 0; // 55d331: pop ebp
        R.eax = (0x1) | 0; // 55d332: mov eax, 1
        R.ebx = (R.pop()) | 0; // 55d337: pop ebx
        return R.ret(4); // 55d338: ret 0x10
      case 0x55d33b:
        R.m.w32(((R.eax) | 0) >>> 0, 0x0); // 55d33b: mov dword ptr [eax], 0
        pc = 0x55d341; continue;
      case 0x55d341:
        R.edi = (R.pop()) | 0; // 55d341: pop edi
        R.esi = (R.pop()) | 0; // 55d342: pop esi
        R.ebp = (R.pop()) | 0; // 55d343: pop ebp
        R.eax = (0x1) | 0; // 55d344: mov eax, 1
        R.ebx = (R.pop()) | 0; // 55d349: pop ebx
        return R.ret(4); // 55d34a: ret 0x10
      case 0x55d34d:
        R.edi = (R.pop()) | 0; // 55d34d: pop edi
        R.esi = (R.pop()) | 0; // 55d34e: pop esi
        R.ebp = (R.pop()) | 0; // 55d34f: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 55d350: xor eax, eax
        R.ebx = (R.pop()) | 0; // 55d352: pop ebx
        return R.ret(4); // 55d353: ret 0x10
      default: throw new Error(`f_55d270: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
