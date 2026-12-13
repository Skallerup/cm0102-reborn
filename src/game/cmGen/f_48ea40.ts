// 0x48ea40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 77bbe0=2tc, 785790=2tc, 7861e0=2c, 7875e0=1c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_48ea40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x48ea40;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x48ea40:
        R.eax = (0) | 0; // 48ea40: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 48ea46: push -1
        R.push(0x9560ab); // 48ea48: push 0x9560ab
        R.push((R.eax >>> 0)); // 48ea4d: push eax
        /* fs */ // 48ea4e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0xe0, 32)) | 0; // 48ea55: sub esp, 0xe0
        R.push((R.esi >>> 0)); // 48ea5b: push esi
        R.push((R.edi >>> 0)); // 48ea5c: push edi
        R.edi = (R.m.u32(((R.esp + 0xf8) | 0) >>> 0)) | 0; // 48ea5d: mov edi, dword ptr [esp + 0xf8]
        R.esi = ((R.ecx >>> 0)) | 0; // 48ea64: mov esi, ecx
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 48ea66: mov ecx, dword ptr [0xb7431c]
        R.push((R.edi >>> 0)); // 48ea6c: push edi
        R.call(0x7875e0, { n: 1, thisEcx: false, calleeClean: true }); // 48ea6d: call 0x7875e0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 48ea72: test eax, eax
        if (R.zf) { pc = 0x48eae1; continue; } // 48ea74: je 0x48eae1
        pc = 0x48ea76; continue;
      case 0x48ea76:
        R.push(0x0); // 48ea76: push 0
        R.push(0x1f); // 48ea78: push 0x1f
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 48ea7a: lea ecx, [esp + 0x10]
        R.call(0x77bbe0, { n: 2, thisEcx: true, calleeClean: true }); // 48ea7e: call 0x77bbe0
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 48ea83: mov eax, dword ptr [edi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 48ea85: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 48ea89: push eax
        R.push(0x0); // 48ea8a: push 0
        R.m.w32(((R.esp + 0xf8) | 0) >>> 0, 0x0); // 48ea8c: mov dword ptr [esp + 0xf8], 0
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48ea97: call 0x785790
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 48ea9c: mov ecx, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 48ea9f: mov edx, dword ptr [ecx]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 48eaa1: lea ecx, [esp + 8]
        R.push((R.edx >>> 0)); // 48eaa5: push edx
        R.push(0x1); // 48eaa6: push 1
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48eaa8: call 0x785790
        R.eax = (R.m.u32(((R.esp + 0xfc) | 0) >>> 0)) | 0; // 48eaad: mov eax, dword ptr [esp + 0xfc]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 48eab4: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 48eab8: push eax
        R.push(0x2); // 48eab9: push 2
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48eabb: call 0x785790
        R.ecx = (((R.m.u16(((R.esi + 0x40) | 0) >>> 0)) << 16 >> 16)) | 0; // 48eac0: movsx ecx, word ptr [esi + 0x40]
        R.push((R.ecx >>> 0)); // 48eac4: push ecx
        R.push(0x3); // 48eac5: push 3
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 48eac7: lea ecx, [esp + 0x10]
        R.call(0x785790, { n: 2, thisEcx: true, calleeClean: true }); // 48eacb: call 0x785790
        R.ecx = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 48ead0: mov ecx, dword ptr [0xb7431c]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 48ead6: lea edx, [esp + 8]
        R.push((R.edi >>> 0)); // 48eada: push edi
        R.push((R.edx >>> 0)); // 48eadb: push edx
        R.call(0x7861e0, { n: 2, thisEcx: false, calleeClean: true }); // 48eadc: call 0x7861e0
        pc = 0x48eae1; continue;
      case 0x48eae1:
        R.ecx = (R.m.u32(((R.esp + 0xe8) | 0) >>> 0)) | 0; // 48eae1: mov ecx, dword ptr [esp + 0xe8]
        R.edi = (R.pop()) | 0; // 48eae8: pop edi
        R.esi = (R.pop()) | 0; // 48eae9: pop esi
        /* fs */ // 48eaea: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0xec, 32)) | 0; // 48eaf1: add esp, 0xec
        return R.ret(2); // 48eaf7: ret 8
      default: throw new Error(`f_48ea40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
