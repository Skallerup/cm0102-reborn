// 0x68d2f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 68d010=0t, 68d0d0=2tc, 944c94=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_68d2f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x68d2f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x68d2f0:
        R.push((R.esi >>> 0)); // 68d2f0: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 68d2f1: mov esi, ecx
        R.push((R.edi >>> 0)); // 68d2f3: push edi
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 68d2f4: mov eax, dword ptr [esi + 2]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d2f7: test eax, eax
        if (R.zf) { pc = 0x68d320; continue; } // 68d2f9: je 0x68d320
        pc = 0x68d2fb; continue;
      case 0x68d2fb:
        R.push((R.ebx >>> 0)); // 68d2fb: push ebx
        pc = 0x68d2fc; continue;
      case 0x68d2fc:
        R.eax = (R.m.u32(((R.esi + 0x2) | 0) >>> 0)) | 0; // 68d2fc: mov eax, dword ptr [esi + 2]
        R.edi = ((R.eax >>> 0)) | 0; // 68d2ff: mov edi, eax
        R.ebx = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 68d301: mov ebx, dword ptr [eax + 6]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 68d304: test edi, edi
        if (R.zf) { pc = 0x68d318; continue; } // 68d306: je 0x68d318
        pc = 0x68d308; continue;
      case 0x68d308:
        R.ecx = ((R.edi >>> 0)) | 0; // 68d308: mov ecx, edi
        R.call(0x68d010, { n: 0, thisEcx: true, calleeClean: false }); // 68d30a: call 0x68d010
        R.push((R.edi >>> 0)); // 68d30f: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 68d310: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 68d315: add esp, 4
        pc = 0x68d318; continue;
      case 0x68d318:
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 68d318: test ebx, ebx
        R.m.w32(((R.esi + 0x2) | 0) >>> 0, (R.ebx >>> 0)); // 68d31a: mov dword ptr [esi + 2], ebx
        if (!R.zf) { pc = 0x68d2fc; continue; } // 68d31d: jne 0x68d2fc
        pc = 0x68d31f; continue;
      case 0x68d31f:
        R.ebx = (R.pop()) | 0; // 68d31f: pop ebx
        pc = 0x68d320; continue;
      case 0x68d320:
        R.edi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 68d320: mov edi, dword ptr [esp + 0xc]
        R.m.w16(((R.esi) | 0) >>> 0, 0x0); // 68d324: mov word ptr [esi], 0
        R.m.w32(((R.esi + 0x2) | 0) >>> 0, 0x0); // 68d329: mov dword ptr [esi + 2], 0
        R.m.w32(((R.esi + 0x6) | 0) >>> 0, 0x0); // 68d330: mov dword ptr [esi + 6], 0
        R.m.w32(((R.esi + 0xa) | 0) >>> 0, 0x0); // 68d337: mov dword ptr [esi + 0xa], 0
        R.ecx = (R.m.u32(((R.edi + 0x2) | 0) >>> 0)) | 0; // 68d33e: mov ecx, dword ptr [edi + 2]
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 68d341: mov dword ptr [edi + 0xa], ecx
        pc = 0x68d344; continue;
      case 0x68d344:
        R.eax = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 68d344: mov eax, dword ptr [edi + 0xa]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 68d347: test eax, eax
        if (R.zf) { pc = 0x68d36b; continue; } // 68d349: je 0x68d36b
        pc = 0x68d34b; continue;
      case 0x68d34b:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 68d34b: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x6) | 0) >>> 0)) | 0; // 68d34d: mov eax, dword ptr [eax + 6]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 68d350: test edx, edx
        R.m.w32(((R.edi + 0xa) | 0) >>> 0, (R.eax >>> 0)); // 68d352: mov dword ptr [edi + 0xa], eax
        if (R.zf) { pc = 0x68d36b; continue; } // 68d355: je 0x68d36b
        pc = 0x68d357; continue;
      case 0x68d357:
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.ecx + 0x4) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 68d357: mov dx, word ptr [ecx + 4]
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 68d35b: mov eax, dword ptr [ecx]
        R.push((R.edx >>> 0)); // 68d35d: push edx
        R.push((R.eax >>> 0)); // 68d35e: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 68d35f: mov ecx, esi
        R.call(0x68d0d0, { n: 2, thisEcx: true, calleeClean: true }); // 68d361: call 0x68d0d0
        R.ecx = (R.m.u32(((R.edi + 0xa) | 0) >>> 0)) | 0; // 68d366: mov ecx, dword ptr [edi + 0xa]
        pc = 0x68d344; continue; // 68d369: jmp 0x68d344
      case 0x68d36b:
        R.edi = (R.pop()) | 0; // 68d36b: pop edi
        R.esi = (R.pop()) | 0; // 68d36c: pop esi
        return R.ret(1); // 68d36d: ret 4
      default: throw new Error(`f_68d2f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
