// 0x523300 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 518690=4tc, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_523300(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x523300;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x523300:
        R.push((R.esi >>> 0)); // 523300: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 523301: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 523303: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi) | 0) >>> 0, 0x969468); // 523309: mov dword ptr [esi], 0x969468
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52330f: test eax, eax
        if (R.zf) { pc = 0x52331c; continue; } // 523311: je 0x52331c
        pc = 0x523313; continue;
      case 0x523313:
        R.push((R.eax >>> 0)); // 523313: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 523314: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 523319: add esp, 4
        pc = 0x52331c; continue;
      case 0x52331c:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 52331c: mov eax, dword ptr [esi + 0xa3]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 523322: test eax, eax
        if (R.zf) { pc = 0x52332f; continue; } // 523324: je 0x52332f
        pc = 0x523326; continue;
      case 0x523326:
        R.push((R.eax >>> 0)); // 523326: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 523327: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52332c: add esp, 4
        pc = 0x52332f; continue;
      case 0x52332f:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 52332f: mov eax, dword ptr [esi + 0xad]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 523335: test eax, eax
        if (R.zf) { pc = 0x523371; continue; } // 523337: je 0x523371
        pc = 0x523339; continue;
      case 0x523339:
        R.push((R.edi >>> 0)); // 523339: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 52333a: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.edi >>> 0) & 0xffff), 16); // 52333c: cmp word ptr [esi + 0x3c], di
        if (R.cLE) { pc = 0x523361; continue; } // 523340: jle 0x523361
        pc = 0x523342; continue;
      case 0x523342:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 523342: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 523348: mov eax, dword ptr [eax + edi*4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 52334b: test eax, eax
        if (R.zf) { pc = 0x523358; continue; } // 52334d: je 0x523358
        pc = 0x52334f; continue;
      case 0x52334f:
        R.push((R.eax >>> 0)); // 52334f: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 523350: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 523355: add esp, 4
        pc = 0x523358; continue;
      case 0x523358:
        R.ecx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 523358: movsx ecx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 52335c: inc edi
        R.sub((R.edi >>> 0), (R.ecx >>> 0), 32); // 52335d: cmp edi, ecx
        if (R.cL) { pc = 0x523342; continue; } // 52335f: jl 0x523342
        pc = 0x523361; continue;
      case 0x523361:
        R.edx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 523361: mov edx, dword ptr [esi + 0xad]
        R.push((R.edx >>> 0)); // 523367: push edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 523368: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 52336d: add esp, 4
        R.edi = (R.pop()) | 0; // 523370: pop edi
        pc = 0x523371; continue;
      case 0x523371:
        R.ecx = ((R.esi >>> 0)) | 0; // 523371: mov ecx, esi
        R.call(0x518690, { n: 4, thisEcx: true, calleeClean: true }); // 523373: call 0x518690
        R.esi = (R.pop()) | 0; // 523378: pop esi
        return R.ret(0); // 523379: ret 
      default: throw new Error(`f_523300: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
