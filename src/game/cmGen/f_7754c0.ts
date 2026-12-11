// 0x7754c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5409b0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7754c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7754c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7754c0:
        R.push((R.ebx >>> 0)); // 7754c0: push ebx
        R.push((R.esi >>> 0)); // 7754c1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 7754c2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 7754c6: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 7754c7: mov edi, ecx
        R.push((R.esi >>> 0)); // 7754c9: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 7754ca: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7754cf: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7754d2: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7754d4: mov eax, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x7754e2; continue; } // 7754d8: jne 0x7754e2
        pc = 0x7754da; continue;
      case 0x7754da:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7754da: test eax, eax
        if (!R.zf) { pc = 0x7754e6; continue; } // 7754dc: jne 0x7754e6
        pc = 0x7754de; continue;
      case 0x7754de:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 7754de: xor bl, bl
        pc = 0x7754ec; continue; // 7754e0: jmp 0x7754ec
      case 0x7754e2:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7754e2: test eax, eax
        if (R.zf) { pc = 0x7754ea; continue; } // 7754e4: je 0x7754ea
        pc = 0x7754e6; continue;
      case 0x7754e6:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 7754e6: mov bl, 1
        pc = 0x7754ec; continue; // 7754e8: jmp 0x7754ec
      case 0x7754ea:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 7754ea: mov bl, 2
        pc = 0x7754ec; continue;
      case 0x7754ec:
        R.push((R.esi >>> 0)); // 7754ec: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 7754ed: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7754f2: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7754f5: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 7754f7: mov eax, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7754fa: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7754fc: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7754ff: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 775502: lea edx, [eax + eax*4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775505: movsx eax, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775508: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 77550b: shl eax, 2
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 77550e: lea ecx, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 775511: mov edx, dword ptr [edi + 4]
        R.edi = (R.pop()) | 0; // 775514: pop edi
        R.esi = (R.pop()) | 0; // 775515: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x42) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775516: mov al, byte ptr [ecx + edx + 0x42]
        R.ebx = (R.pop()) | 0; // 77551a: pop ebx
        return R.ret(2); // 77551b: ret 8
      default: throw new Error(`f_7754c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
