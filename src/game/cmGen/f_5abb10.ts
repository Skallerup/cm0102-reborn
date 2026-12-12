// 0x5abb10 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 549ef0=2tc, 54c5b0=2tc, 54c8e0=2tc, 5aa680=2tc, 5aac70=3tc, 5ab510=1tc, 5abc30=1tc, 5acbe0=9tc, 68d020=0t, 68d040=13t, 68d1b0=0t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5abb10(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5abb10;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5abb10:
        R.push(0xffffffff); // 5abb10: push -1
        R.push(0x959740); // 5abb12: push 0x959740
        R.eax = (0) | 0; // 5abb17: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5abb1d: push eax
        /* fs */ // 5abb1e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x28, 32)) | 0; // 5abb25: sub esp, 0x28
        R.push((R.esi >>> 0)); // 5abb28: push esi
        R.push((R.edi >>> 0)); // 5abb29: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5abb2a: mov edi, ecx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5abb2c: lea ecx, [esp + 0x20]
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5abb30: call 0x68d020
        R.esi = (R.m.u32(((R.esp + 0x44) | 0) >>> 0)) | 0; // 5abb35: mov esi, dword ptr [esp + 0x44]
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5abb39: lea eax, [esp + 0x10]
        R.push(0x1); // 5abb3d: push 1
        R.push((R.eax >>> 0)); // 5abb3f: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 5abb40: mov ecx, esi
        R.m.w32(((R.esp + 0x40) | 0) >>> 0, 0x0); // 5abb42: mov dword ptr [esp + 0x40], 0
        R.call(0x54c8e0, { n: 2, thisEcx: true, calleeClean: true }); // 5abb4a: call 0x54c8e0
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5abb4f: lea ecx, [esp + 8]
        R.push(0x1); // 5abb53: push 1
        R.push((R.ecx >>> 0)); // 5abb55: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5abb56: mov ecx, esi
        R.m.w8(((R.esp + 0x40) | 0) >>> 0, 0x1); // 5abb58: mov byte ptr [esp + 0x40], 1
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5abb5d: call 0x54c5b0
        R.eax = (R.m.u32(((R.esp + 0x40) | 0) >>> 0)) | 0; // 5abb62: mov eax, dword ptr [esp + 0x40]
        R.push(0x1); // 5abb66: push 1
        R.push(0xfffffffe); // 5abb68: push -2
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 5abb6a: lea edx, [esp + 0x28]
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5abb6e: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5abb70: mov eax, dword ptr [esp + 0x10]
        R.push(0xffffffff); // 5abb74: push -1
        R.push((R.edx >>> 0)); // 5abb76: push edx
        R.edx = (R.m.u32(((R.esp + 0x1a) | 0) >>> 0)) | 0; // 5abb77: mov edx, dword ptr [esp + 0x1a]
        R.push((R.ecx >>> 0)); // 5abb7b: push ecx
        R.ecx = (R.m.u32(((R.esp + 0x26) | 0) >>> 0)) | 0; // 5abb7c: mov ecx, dword ptr [esp + 0x26]
        R.push((R.edx >>> 0)); // 5abb80: push edx
        R.edx = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 5abb81: mov edx, dword ptr [esp + 0x28]
        R.push((R.eax >>> 0)); // 5abb85: push eax
        R.push((R.ecx >>> 0)); // 5abb86: push ecx
        R.push((R.edx >>> 0)); // 5abb87: push edx
        R.ecx = ((R.edi >>> 0)) | 0; // 5abb88: mov ecx, edi
        R.m.w8(((R.esp + 0x5c) | 0) >>> 0, 0x2); // 5abb8a: mov byte ptr [esp + 0x5c], 2
        R.call(0x5acbe0, { n: 9, thisEcx: true, calleeClean: true }); // 5abb8f: call 0x5acbe0
        R.eax = (R.m.u32(((R.esp + 0x22) | 0) >>> 0)) | 0; // 5abb94: mov eax, dword ptr [esp + 0x22]
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5abb98: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x2a) | 0) >>> 0, (R.eax >>> 0)); // 5abb9c: mov dword ptr [esp + 0x2a], eax
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5abba0: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5abba5: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5abba7: test esi, esi
        if (R.zf) { pc = 0x5abc04; continue; } // 5abba9: je 0x5abc04
        pc = 0x5abbab; continue;
      case 0x5abbab:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x28) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abbab: mov cx, word ptr [esi + 0x28]
        R.edx = ((R.edx & 0xffff0000) | (((R.m.u16(((R.esi + 0x2a) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5abbaf: mov dx, word ptr [esi + 0x2a]
        R.push((R.ecx >>> 0)); // 5abbb3: push ecx
        R.push((R.edx >>> 0)); // 5abbb4: push edx
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5abbb5: lea ecx, [esp + 0x20]
        R.call(0x549ef0, { n: 2, thisEcx: true, calleeClean: true }); // 5abbb9: call 0x549ef0
        R.push((R.esi >>> 0)); // 5abbbe: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5abbbf: mov ecx, edi
        R.m.w8(((R.esp + 0x3c) | 0) >>> 0, 0x3); // 5abbc1: mov byte ptr [esp + 0x3c], 3
        R.call(0x5abc30, { n: 1, thisEcx: true, calleeClean: true }); // 5abbc6: call 0x5abc30
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5abbcb: test eax, eax
        if (R.zf) { pc = 0x5abbf0; continue; } // 5abbcd: je 0x5abbf0
        pc = 0x5abbcf; continue;
      case 0x5abbcf:
        R.push((R.esi >>> 0)); // 5abbcf: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5abbd0: mov ecx, edi
        R.call(0x5ab510, { n: 1, thisEcx: true, calleeClean: true }); // 5abbd2: call 0x5ab510
        R.push(0x1); // 5abbd7: push 1
        R.push((R.esi >>> 0)); // 5abbd9: push esi
        R.ecx = ((R.edi >>> 0)) | 0; // 5abbda: mov ecx, edi
        R.call(0x5aa680, { n: 2, thisEcx: true, calleeClean: true }); // 5abbdc: call 0x5aa680
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 5abbe1: lea eax, [esp + 0x18]
        R.ecx = ((R.edi >>> 0)) | 0; // 5abbe5: mov ecx, edi
        R.push((R.eax >>> 0)); // 5abbe7: push eax
        R.push(0x0); // 5abbe8: push 0
        R.push((R.esi >>> 0)); // 5abbea: push esi
        R.call(0x5aac70, { n: 3, thisEcx: true, calleeClean: true }); // 5abbeb: call 0x5aac70
        pc = 0x5abbf0; continue;
      case 0x5abbf0:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5abbf0: lea ecx, [esp + 0x20]
        R.m.w8(((R.esp + 0x38) | 0) >>> 0, 0x2); // 5abbf4: mov byte ptr [esp + 0x38], 2
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5abbf9: call 0x68d1b0
        R.esi = ((R.eax >>> 0)) | 0; // 5abbfe: mov esi, eax
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5abc00: test esi, esi
        if (!R.zf) { pc = 0x5abbab; continue; } // 5abc02: jne 0x5abbab
        pc = 0x5abc04; continue;
      case 0x5abc04:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 5abc04: lea ecx, [esp + 0x20]
        R.m.w32(((R.esp + 0x38) | 0) >>> 0, 0xffffffff); // 5abc08: mov dword ptr [esp + 0x38], 0xffffffff
        R.call(0x68d040, { n: 13, thisEcx: true, calleeClean: false }); // 5abc10: call 0x68d040
        R.ecx = (R.m.u32(((R.esp + 0x30) | 0) >>> 0)) | 0; // 5abc15: mov ecx, dword ptr [esp + 0x30]
        R.edi = (R.pop()) | 0; // 5abc19: pop edi
        R.esi = (R.pop()) | 0; // 5abc1a: pop esi
        /* fs */ // 5abc1b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x34, 32)) | 0; // 5abc22: add esp, 0x34
        return R.ret(2); // 5abc25: ret 8
      default: throw new Error(`f_5abb10: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
