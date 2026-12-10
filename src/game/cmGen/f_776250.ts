// 0x776250 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 53b3d0=1, 53b4f0=0, 540980=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_776250(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x776250;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x776250:
        R.esp = (R.sub((R.esp >>> 0), 0x8, 32)) | 0; // 776250: sub esp, 8
        R.push((R.ebx >>> 0)); // 776253: push ebx
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 776254: mov bl, byte ptr [esp + 0x14]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 776258: test bl, bl
        R.push((R.esi >>> 0)); // 77625a: push esi
        if (R.zf) { pc = 0x77626e; continue; } // 77625b: je 0x77626e
        pc = 0x77625d; continue;
      case 0x77625d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 77625d: cmp bl, 1
        if (R.zf) { pc = 0x77626e; continue; } // 776260: je 0x77626e
        pc = 0x776262; continue;
      case 0x776262:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 776262: mov eax, dword ptr [esp + 0x14]
        R.push((R.eax >>> 0)); // 776266: push eax
        R.call(0x53b4f0, { n: 0, thisEcx: false, calleeClean: false }); // 776267: call 0x53b4f0
        pc = 0x776278; continue; // 77626c: jmp 0x776278
      case 0x77626e:
        R.ecx = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 77626e: mov ecx, dword ptr [esp + 0x14]
        R.push((R.ecx >>> 0)); // 776272: push ecx
        R.call(0x53b3d0, { n: 1, thisEcx: false, calleeClean: false }); // 776273: call 0x53b3d0
        pc = 0x776278; continue;
      case 0x776278:
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 776278: add esp, 4
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 77627b: test bl, bl
        if (R.zf) { pc = 0x776289; continue; } // 77627d: je 0x776289
        pc = 0x77627f; continue;
      case 0x77627f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 77627f: cmp bl, 2
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x8); // 776282: mov byte ptr [esp + 0x18], 8
        if (!R.zf) { pc = 0x77628e; continue; } // 776287: jne 0x77628e
        pc = 0x776289; continue;
      case 0x776289:
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 776289: mov byte ptr [esp + 0x18], 4
        pc = 0x77628e; continue;
      case 0x77628e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) ^ ((R.ecx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 77628e: xor cl, cl
        pc = 0x776290; continue;
      case 0x776290:
        R.edx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 776290: movsx edx, cl
        R.esi = (R.m.u32(((R.eax + R.edx * 4 + 0xd7) | 0) >>> 0)) | 0; // 776293: mov esi, dword ptr [eax + edx*4 + 0xd7]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 77629a: test esi, esi
        if (R.zf) { pc = 0x7762ad; continue; } // 77629c: je 0x7762ad
        pc = 0x77629e; continue;
      case 0x77629e:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.incdec(((R.ecx >>> 0) & 0xff), 1, 8)) & 0xff) << 0)) | 0; // 77629e: inc cl
        R.sub(((R.ecx >>> 0) & 0xff), 0x32, 8); // 7762a0: cmp cl, 0x32
        if (R.cL) { pc = 0x776290; continue; } // 7762a3: jl 0x776290
        pc = 0x7762a5; continue;
      case 0x7762a5:
        R.esi = (R.pop()) | 0; // 7762a5: pop esi
        R.ebx = (R.pop()) | 0; // 7762a6: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7762a7: add esp, 8
        return R.ret(3); // 7762aa: ret 0xc
      case 0x7762ad:
        R.esi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7762ad: mov esi, dword ptr [esp + 0x1c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 7762b1: lea edx, [esp + 8]
        R.ecx = (((((R.ecx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7762b5: movsx ecx, cl
        R.push(0xae2c90); // 7762b8: push 0xae2c90
        R.push((R.edx >>> 0)); // 7762bd: push edx
        R.m.w32(((R.eax + R.ecx * 4 + 0xd7) | 0) >>> 0, (R.esi >>> 0)); // 7762be: mov dword ptr [eax + ecx*4 + 0xd7], esi
        R.ecx = (((R.esi + 0x29) | 0)) | 0; // 7762c5: lea ecx, [esi + 0x29]
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.eax >>> 0)); // 7762c8: mov dword ptr [esi + 0x24], eax
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 7762cb: call 0x417c10
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7762d0: mov eax, dword ptr [esp + 0x18]
        R.m.w8(((R.esi + 0x28) | 0) >>> 0, 0xb); // 7762d4: mov byte ptr [esi + 0x28], 0xb
        R.push((R.eax >>> 0)); // 7762d8: push eax
        R.push((R.esi >>> 0)); // 7762d9: push esi
        R.call(0x540980, { n: 2, thisEcx: false, calleeClean: false }); // 7762da: call 0x540980
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7762df: add esp, 8
        R.esi = (R.pop()) | 0; // 7762e2: pop esi
        R.ebx = (R.pop()) | 0; // 7762e3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7762e4: add esp, 8
        return R.ret(3); // 7762e7: ret 0xc
      default: throw new Error(`f_776250: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
