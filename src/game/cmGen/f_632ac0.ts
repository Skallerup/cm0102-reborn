// 0x632ac0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 632b30=1tc, 768290=0t, 76a280=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_632ac0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x632ac0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x632ac0:
        R.push(0xffffffff); // 632ac0: push -1
        R.push(0x95b258); // 632ac2: push 0x95b258
        R.eax = (0) | 0; // 632ac7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 632acd: push eax
        /* fs */ // 632ace: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 632ad5: push ecx
        R.push((R.esi >>> 0)); // 632ad6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 632ad7: mov esi, ecx
        R.push((R.edi >>> 0)); // 632ad9: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 632ada: mov dword ptr [esp + 8], esi
        R.call(0x768290, { n: 0, thisEcx: true, calleeClean: false }); // 632ade: call 0x768290
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 632ae3: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 632ae7: xor eax, eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 632ae9: cmp edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 632aeb: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x96bb78); // 632aef: mov dword ptr [esi], 0x96bb78
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.eax >>> 0)); // 632af5: mov dword ptr [esi + 0xe], eax
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, 0x1); // 632af8: mov dword ptr [esi + 0x13], 1
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0x4); // 632aff: mov byte ptr [esi + 0x12], 4
        if (R.zf) { pc = 0x632b11; continue; } // 632b03: je 0x632b11
        pc = 0x632b05; continue;
      case 0x632b05:
        R.push((R.edi >>> 0)); // 632b05: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 632b06: mov ecx, esi
        R.call(0x76a280, { n: 1, thisEcx: true, calleeClean: true }); // 632b08: call 0x76a280
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 632b0d: test eax, eax
        if (!R.zf) { pc = 0x632b19; continue; } // 632b0f: jne 0x632b19
        pc = 0x632b11; continue;
      case 0x632b11:
        R.push((R.edi >>> 0)); // 632b11: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 632b12: mov ecx, esi
        R.call(0x632b30, { n: 1, thisEcx: true, calleeClean: true }); // 632b14: call 0x632b30
        pc = 0x632b19; continue;
      case 0x632b19:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 632b19: mov ecx, dword ptr [esp + 0xc]
        R.eax = ((R.esi >>> 0)) | 0; // 632b1d: mov eax, esi
        R.edi = (R.pop()) | 0; // 632b1f: pop edi
        R.esi = (R.pop()) | 0; // 632b20: pop esi
        /* fs */ // 632b21: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 632b28: add esp, 0x10
        return R.ret(1); // 632b2b: ret 4
      default: throw new Error(`f_632ac0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
