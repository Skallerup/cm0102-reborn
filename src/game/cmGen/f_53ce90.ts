// 0x53ce90 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5f0=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53ce90(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53ce90;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x53ce90:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 53ce90: mov eax, dword ptr [esp + 8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53ce94: test eax, eax
        if (R.zf) { pc = 0x53cedc; continue; } // 53ce96: je 0x53cedc
        pc = 0x53ce98; continue;
      case 0x53ce98:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 53ce98: mov ecx, dword ptr [0xae2350]
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 53ce9e: lea edx, [ecx + ecx]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 53cea1: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 53cea7: sub ecx, edx
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53cea9: mov edx, dword ptr [eax]
        R.sub((R.edx >>> 0), (R.ecx >>> 0), 32); // 53ceab: cmp edx, ecx
        if (!R.cL) { pc = 0x53cedc; continue; } // 53cead: jge 0x53cedc
        pc = 0x53ceaf; continue;
      case 0x53ceaf:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53ceaf: mov ecx, dword ptr [esp + 4]
        R.push((R.esi >>> 0)); // 53ceb3: push esi
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 53ceb4: mov esi, dword ptr [0xae2364]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 53ceba: mov edx, dword ptr [ecx]
        R.sub((R.edx >>> 0), (R.esi >>> 0), 32); // 53cebc: cmp edx, esi
        R.esi = (R.pop()) | 0; // 53cebe: pop esi
        if (!R.cL) { pc = 0x53cedc; continue; } // 53cebf: jge 0x53cedc
        pc = 0x53cec1; continue;
      case 0x53cec1:
        R.push((R.eax >>> 0)); // 53cec1: push eax
        R.push((R.ecx >>> 0)); // 53cec2: push ecx
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 53cec3: mov ecx, dword ptr [0xae1050]
        R.call(0x4cf5f0, { n: 2, thisEcx: true, calleeClean: true }); // 53cec9: call 0x4cf5f0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53cece: test eax, eax
        if (R.zf) { pc = 0x53cedc; continue; } // 53ced0: je 0x53cedc
        pc = 0x53ced2; continue;
      case 0x53ced2:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + 0x4f) | 0) >>> 0)) & 0xff) << 0)) | 0; // 53ced2: mov al, byte ptr [eax + 0x4f]
        R.eax = (R.logic((R.eax >>> 0) & 0xf, 32)) | 0; // 53ced5: and eax, 0xf
        R.eax = (R.sub((R.eax >>> 0), 0xa, 32)) | 0; // 53ced8: sub eax, 0xa
        return R.ret(0); // 53cedb: ret 
      case 0x53cedc:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 53cedc: xor al, al
        return R.ret(0); // 53cede: ret 
      default: throw new Error(`f_53ce90: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
