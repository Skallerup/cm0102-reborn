// 0x775520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5409b0=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_775520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x775520;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x775520:
        R.push((R.ebx >>> 0)); // 775520: push ebx
        R.push((R.esi >>> 0)); // 775521: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 775522: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 775526: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 775527: mov edi, ecx
        R.push((R.esi >>> 0)); // 775529: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 77552a: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 77552f: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775532: test eax, eax
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 775534: mov eax, dword ptr [esp + 0x14]
        if (!R.zf) { pc = 0x775542; continue; } // 775538: jne 0x775542
        pc = 0x77553a; continue;
      case 0x77553a:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 77553a: test eax, eax
        if (!R.zf) { pc = 0x775546; continue; } // 77553c: jne 0x775546
        pc = 0x77553e; continue;
      case 0x77553e:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 77553e: xor bl, bl
        pc = 0x77554c; continue; // 775540: jmp 0x77554c
      case 0x775542:
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775542: test eax, eax
        if (R.zf) { pc = 0x77554a; continue; } // 775544: je 0x77554a
        pc = 0x775546; continue;
      case 0x775546:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 775546: mov bl, 1
        pc = 0x77554c; continue; // 775548: jmp 0x77554c
      case 0x77554a:
        R.ebx = ((R.ebx & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 77554a: mov bl, 2
        pc = 0x77554c; continue;
      case 0x77554c:
        R.push((R.esi >>> 0)); // 77554c: push esi
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 77554d: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 775552: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 775555: test eax, eax
        R.eax = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 775557: mov eax, dword ptr [esi + 0x53]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 77555a: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 77555c: lea ecx, [eax + eax*4]
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 77555f: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 775562: lea edx, [eax + eax*4]
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 775565: movsx eax, bl
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 775568: lea eax, [eax + eax*4]
        R.eax = (R.shl((R.eax >>> 0), 0x2, 32)) | 0; // 77556b: shl eax, 2
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 77556e: lea ecx, [eax + edx*2]
        R.edx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 775571: mov edx, dword ptr [edi + 4]
        R.edi = (R.pop()) | 0; // 775574: pop edi
        R.esi = (R.pop()) | 0; // 775575: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.ecx + R.edx + 0x43) | 0) >>> 0)) & 0xff) << 0)) | 0; // 775576: mov al, byte ptr [ecx + edx + 0x43]
        R.ebx = (R.pop()) | 0; // 77557a: pop ebx
        return R.ret(2); // 77557b: ret 8
      default: throw new Error(`f_775520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
