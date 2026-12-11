// 0x92fc10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 768290=0t, 76a280=1tc, 92fc80=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_92fc10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x92fc10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x92fc10:
        R.push(0xffffffff); // 92fc10: push -1
        R.push(0x966028); // 92fc12: push 0x966028
        R.eax = (0) | 0; // 92fc17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 92fc1d: push eax
        /* fs */ // 92fc1e: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 92fc25: push ecx
        R.push((R.esi >>> 0)); // 92fc26: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 92fc27: mov esi, ecx
        R.push((R.edi >>> 0)); // 92fc29: push edi
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 92fc2a: mov dword ptr [esp + 8], esi
        R.call(0x768290, { n: 0, thisEcx: true, calleeClean: false }); // 92fc2e: call 0x768290
        R.edi = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 92fc33: mov edi, dword ptr [esp + 0x1c]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 92fc37: xor eax, eax
        R.sub((R.edi >>> 0), (R.eax >>> 0), 32); // 92fc39: cmp edi, eax
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 92fc3b: mov dword ptr [esp + 0x14], eax
        R.m.w32(((R.esi) | 0) >>> 0, 0x9713a4); // 92fc3f: mov dword ptr [esi], 0x9713a4
        R.m.w32(((R.esi + 0xe) | 0) >>> 0, (R.eax >>> 0)); // 92fc45: mov dword ptr [esi + 0xe], eax
        R.m.w32(((R.esi + 0x13) | 0) >>> 0, (R.eax >>> 0)); // 92fc48: mov dword ptr [esi + 0x13], eax
        R.m.w8(((R.esi + 0x12) | 0) >>> 0, 0x4); // 92fc4b: mov byte ptr [esi + 0x12], 4
        if (R.zf) { pc = 0x92fc5d; continue; } // 92fc4f: je 0x92fc5d
        pc = 0x92fc51; continue;
      case 0x92fc51:
        R.push((R.edi >>> 0)); // 92fc51: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 92fc52: mov ecx, esi
        R.call(0x76a280, { n: 1, thisEcx: true, calleeClean: true }); // 92fc54: call 0x76a280
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 92fc59: test eax, eax
        if (!R.zf) { pc = 0x92fc65; continue; } // 92fc5b: jne 0x92fc65
        pc = 0x92fc5d; continue;
      case 0x92fc5d:
        R.push((R.edi >>> 0)); // 92fc5d: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 92fc5e: mov ecx, esi
        R.call(0x92fc80, { n: 1, thisEcx: true, calleeClean: true }); // 92fc60: call 0x92fc80
        pc = 0x92fc65; continue;
      case 0x92fc65:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 92fc65: mov ecx, dword ptr [esp + 0xc]
        R.eax = ((R.esi >>> 0)) | 0; // 92fc69: mov eax, esi
        R.edi = (R.pop()) | 0; // 92fc6b: pop edi
        R.esi = (R.pop()) | 0; // 92fc6c: pop esi
        /* fs */ // 92fc6d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 92fc74: add esp, 0x10
        return R.ret(1); // 92fc77: ret 4
      default: throw new Error(`f_92fc10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
