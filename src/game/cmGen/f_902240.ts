// 0x902240 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4cf5a0=1tc, 6181d0=4t, 66f4e0=5, 8e8e50=2tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_902240(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x902240;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x902240:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 902240: sub esp, 0x64
        R.push((R.esi >>> 0)); // 902243: push esi
        R.push(0x0); // 902244: push 0
        R.esi = ((R.ecx >>> 0)) | 0; // 902246: mov esi, ecx
        R.push(0xae2c90); // 902248: push 0xae2c90
        R.call(0x8e8e50, { n: 2, thisEcx: true, calleeClean: true }); // 90224d: call 0x8e8e50
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902252: test eax, eax
        if (!R.zf) { pc = 0x9022a2; continue; } // 902254: jne 0x9022a2
        pc = 0x902256; continue;
      case 0x902256:
        R.push((R.edi >>> 0)); // 902256: push edi
        R.edi = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 902257: mov edi, dword ptr [esp + 0x78]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 90225b: test edi, edi
        if (R.zf) { pc = 0x90228b; continue; } // 90225d: je 0x90228b
        pc = 0x90225f; continue;
      case 0x90225f:
        R.ecx = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 90225f: mov ecx, dword ptr [esi + 0xa]
        R.push(0x2); // 902262: push 2
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 902264: lea eax, [esp + 0xc]
        R.push(0x64); // 902268: push 0x64
        R.push((R.eax >>> 0)); // 90226a: push eax
        R.push((R.ecx >>> 0)); // 90226b: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 90226c: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 902271: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 902274: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 902278: push edx
        R.push(0x64); // 902279: push 0x64
        R.push(0x64); // 90227b: push 0x64
        R.push(0x987d38); // 90227d: push 0x987d38
        R.push((R.edi >>> 0)); // 902282: push edi
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 902283: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 902288: add esp, 0x14
        pc = 0x90228b; continue;
      case 0x90228b:
        R.eax = (R.m.u32(((R.esp + 0x7c) | 0) >>> 0)) | 0; // 90228b: mov eax, dword ptr [esp + 0x7c]
        R.edi = (R.pop()) | 0; // 90228f: pop edi
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 902290: test eax, eax
        if (R.zf) { pc = 0x902299; continue; } // 902292: je 0x902299
        pc = 0x902294; continue;
      case 0x902294:
        R.m.w16(((R.eax) | 0) >>> 0, 0x9); // 902294: mov word ptr [eax], 9
        pc = 0x902299; continue;
      case 0x902299:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 902299: xor eax, eax
        R.esi = (R.pop()) | 0; // 90229b: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 90229c: add esp, 0x64
        return R.ret(4); // 90229f: ret 0x10
      case 0x9022a2:
        R.eax = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 9022a2: mov eax, dword ptr [esp + 0x70]
        R.ecx = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 9022a6: mov ecx, dword ptr [0xae1050]
        R.push((R.eax >>> 0)); // 9022ac: push eax
        R.call(0x4cf5a0, { n: 1, thisEcx: true, calleeClean: true }); // 9022ad: call 0x4cf5a0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9022b2: test eax, eax
        R.m.w32(((0xae1080) | 0) >>> 0, (R.eax >>> 0)); // 9022b4: mov dword ptr [0xae1080], eax
        if (R.zf) { pc = 0x9022d1; continue; } // 9022b9: je 0x9022d1
        pc = 0x9022bb; continue;
      case 0x9022bb:
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 9022bb: mov eax, dword ptr [eax + 4]
        R.edx = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 9022be: mov edx, dword ptr [0xae23b4]
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 9022c4: lea ecx, [eax + eax*8]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 9022c7: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 9022ca: add ecx, eax
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 9022cc: add edx, eax
        R.eax = (((R.edx + R.ecx * 4) | 0)) | 0; // 9022ce: lea eax, [edx + ecx*4]
        pc = 0x9022d1; continue;
      case 0x9022d1:
        R.eax = (0x1) | 0; // 9022d1: mov eax, 1
        R.esi = (R.pop()) | 0; // 9022d6: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 9022d7: add esp, 0x64
        return R.ret(4); // 9022da: ret 0x10
      default: throw new Error(`f_902240: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
