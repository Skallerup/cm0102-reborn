// 0x7a81a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7a81a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7a81a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7a81a0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7a81a0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7a81a6: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7a81a7: mov esi, ecx
        R.eax = (R.m.u32(((R.esi + 0x44) | 0) >>> 0)) | 0; // 7a81a9: mov eax, dword ptr [esi + 0x44]
        R.ecx = (R.m.u32(((R.esi + 0x40) | 0) >>> 0)) | 0; // 7a81ac: mov ecx, dword ptr [esi + 0x40]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 7a81af: dec eax
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7a81b0: cmp ecx, eax
        if (!R.zf) { pc = 0x7a8258; continue; } // 7a81b2: jne 0x7a8258
        pc = 0x7a81b8; continue;
      case 0x7a81b8:
        R.ecx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 7a81b8: mov ecx, dword ptr [esi + 0x24]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7a81bb: mov edx, dword ptr [esi + 0x1c]
        R.ecx = (R.add((R.ecx >>> 0), 0xfa, 32)) | 0; // 7a81be: add ecx, 0xfa
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a81c4: shl ecx, 4
        R.push((R.ecx >>> 0)); // 7a81c7: push ecx
        R.push((R.edx >>> 0)); // 7a81c8: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 7a81c9: call 0x945667
        R.edx = (R.m.u32(((R.esi + 0x24) | 0) >>> 0)) | 0; // 7a81ce: mov edx, dword ptr [esi + 0x24]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7a81d1: add esp, 8
        R.edx = (R.add((R.edx >>> 0), 0xfa, 32)) | 0; // 7a81d4: add edx, 0xfa
        R.m.w32(((R.esi + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 7a81da: mov dword ptr [esi + 0x1c], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7a81dd: test eax, eax
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edx >>> 0)); // 7a81df: mov dword ptr [esi + 0x24], edx
        if (!R.zf) { pc = 0x7a8258; continue; } // 7a81e2: jne 0x7a8258
        pc = 0x7a81e4; continue;
      case 0x7a81e4:
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7a81e4: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7a81e8: lea ecx, [esp + 0x104]
        R.push((R.eax >>> 0)); // 7a81ef: push eax
        R.push((R.ecx >>> 0)); // 7a81f0: push ecx
        R.push(0x0); // 7a81f1: push 0
        R.push(0x0); // 7a81f3: push 0
        R.push(0xa6bf9c); // 7a81f5: push 0xa6bf9c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7a81fa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7a81ff: add esp, 0x14
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 7a8202: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 7a8206: lea eax, [esp + 0x104]
        R.push(0x9c4); // 7a820d: push 0x9c4
        R.push((R.edx >>> 0)); // 7a8212: push edx
        R.push((R.eax >>> 0)); // 7a8213: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7a8214: call 0x90d130
        R.push((R.eax >>> 0)); // 7a8219: push eax
        R.push(0x9870e8); // 7a821a: push 0x9870e8
        R.push(0xae24d0); // 7a821f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7a8224: call 0x944c9f
        R.push(0x0); // 7a8229: push 0
        R.push(0xae24d0); // 7a822b: push 0xae24d0
        R.push(0x9870e0); // 7a8230: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7a8235: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7a823a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7a823d: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 7a8247: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 7a824c: call 0x5a8f60
        R.push(0xffffffff); // 7a8251: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 7a8253: call 0x945934
        pc = 0x7a8258; continue;
      case 0x7a8258:
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7a8258: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7a825b: mov edx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7a825e: mov eax, dword ptr [esp + 0x208]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a8265: shl ecx, 4
        R.m.w32(((R.ecx + R.edx) | 0) >>> 0, (R.eax >>> 0)); // 7a8268: mov dword ptr [ecx + edx], eax
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7a826b: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7a826e: mov edx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 7a8271: mov eax, dword ptr [esp + 0x20c]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a8278: shl ecx, 4
        R.m.w32(((R.ecx + R.edx + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 7a827b: mov dword ptr [ecx + edx + 4], eax
        R.ecx = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7a827f: mov ecx, dword ptr [esi + 0x20]
        R.edx = (R.m.u32(((R.esi + 0x1c) | 0) >>> 0)) | 0; // 7a8282: mov edx, dword ptr [esi + 0x1c]
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 7a8285: mov eax, dword ptr [esp + 0x210]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 7a828c: shl ecx, 4
        R.m.w32(((R.ecx + R.edx + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7a828f: mov dword ptr [ecx + edx + 8], eax
        R.eax = (R.m.u32(((R.esi + 0x20) | 0) >>> 0)) | 0; // 7a8293: mov eax, dword ptr [esi + 0x20]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7a8296: inc eax
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.eax >>> 0)); // 7a8297: mov dword ptr [esi + 0x20], eax
        R.esi = (R.pop()) | 0; // 7a829a: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7a829b: add esp, 0x200
        return R.ret(3); // 7a82a1: ret 0xc
      default: throw new Error(`f_7a81a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
