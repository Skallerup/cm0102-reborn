// 0x8c7470 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 68d1b0=0t, 8c7560=3tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8c7470(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8c7470;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8c7470:
        R.push((R.ebx >>> 0)); // 8c7470: push ebx
        R.push((R.esi >>> 0)); // 8c7471: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 8c7472: mov esi, dword ptr [esp + 0xc]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c7476: mov edx, dword ptr [0xae23b4]
        R.ebx = ((R.ecx >>> 0)) | 0; // 8c747c: mov ebx, ecx
        R.push((R.edi >>> 0)); // 8c747e: push edi
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 8c747f: mov eax, dword ptr [esi + 8]
        R.push(0x0); // 8c7482: push 0
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c7484: add edx, eax
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c7486: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8c7489: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c748c: add ecx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 8c748e: lea eax, [edx + ecx*4]
        R.push((R.eax >>> 0)); // 8c7491: push eax
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c7492: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c7495: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c7498: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c749b: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c749e: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c74a3: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c74a6: push ecx
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c74a7: mov ecx, ebx
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c74a9: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c74ae: test eax, eax
        if (R.zf) { pc = 0x8c74bd; continue; } // 8c74b0: je 0x8c74bd
        pc = 0x8c74b2; continue;
      case 0x8c74b2:
        R.edi = (R.pop()) | 0; // 8c74b2: pop edi
        R.esi = (R.pop()) | 0; // 8c74b3: pop esi
        R.eax = (0x1) | 0; // 8c74b4: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8c74b9: pop ebx
        return R.ret(1); // 8c74ba: ret 4
      case 0x8c74bd:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c74bd: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c74c0: test eax, eax
        if (R.zf) { pc = 0x8c7554; continue; } // 8c74c2: je 0x8c7554
        pc = 0x8c74c8; continue;
      case 0x8c74c8:
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 8c74c8: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 8c74cb: mov dword ptr [eax + 0xa], edx
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c74ce: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c74d1: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c74d6: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c74d8: test edi, edi
        if (R.zf) { pc = 0x8c7554; continue; } // 8c74da: je 0x8c7554
        pc = 0x8c74dc; continue;
      case 0x8c74dc:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 8c74dc: mov eax, dword ptr [esi + 0xc]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c74df: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 8c74e2: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c74e5: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c74e8: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8c74ed: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8c74f0: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 8c74f1: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 8c74f7: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c74fc: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 8c74fe: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x8c751d; continue; } // 8c7503: je 0x8c751d
        pc = 0x8c7505; continue;
      case 0x8c7505:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 8c7505: mov eax, dword ptr [eax + 4]
        R.ecx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 8c7508: mov ecx, dword ptr [0xae23b4]
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8c750e: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8c7511: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c7514: add edx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8c7516: add ecx, eax
        R.eax = (((R.ecx + R.edx * 4) | 0)) | 0; // 8c7518: lea eax, [ecx + edx*4]
        pc = 0x8c751f; continue; // 8c751b: jmp 0x8c751f
      case 0x8c751d:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c751d: xor eax, eax
        pc = 0x8c751f; continue;
      case 0x8c751f:
        R.push(0x0); // 8c751f: push 0
        R.push((R.eax >>> 0)); // 8c7521: push eax
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 8c7522: mov eax, dword ptr [edi]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 8c7524: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 8c752a: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 8c752d: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 8c7530: lea eax, [eax + eax*4]
        R.edx = (((R.ecx + R.eax * 2) | 0)) | 0; // 8c7533: lea edx, [ecx + eax*2]
        R.ecx = ((R.ebx >>> 0)) | 0; // 8c7536: mov ecx, ebx
        R.push((R.edx >>> 0)); // 8c7538: push edx
        R.call(0x8c7560, { n: 3, thisEcx: true, calleeClean: true }); // 8c7539: call 0x8c7560
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8c753e: test eax, eax
        if (!R.zf) { pc = 0x8c74b2; continue; } // 8c7540: jne 0x8c74b2
        pc = 0x8c7546; continue;
      case 0x8c7546:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 8c7546: mov ecx, dword ptr [esi + 4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 8c7549: call 0x68d1b0
        R.edi = ((R.eax >>> 0)) | 0; // 8c754e: mov edi, eax
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 8c7550: test edi, edi
        if (!R.zf) { pc = 0x8c74dc; continue; } // 8c7552: jne 0x8c74dc
        pc = 0x8c7554; continue;
      case 0x8c7554:
        R.edi = (R.pop()) | 0; // 8c7554: pop edi
        R.esi = (R.pop()) | 0; // 8c7555: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 8c7556: xor eax, eax
        R.ebx = (R.pop()) | 0; // 8c7558: pop ebx
        return R.ret(1); // 8c7559: ret 4
      default: throw new Error(`f_8c7470: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
