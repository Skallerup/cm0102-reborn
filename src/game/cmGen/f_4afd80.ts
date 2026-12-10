// 0x4afd80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 540780=2, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945333=0, 946464=9
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4afd80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4afd80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4afd80:
        R.esp = (R.sub((R.esp >>> 0), 0x21c, 32)) | 0; // 4afd80: sub esp, 0x21c
        R.eax = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 4afd86: mov eax, dword ptr [0xae237c]
        R.ecx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 4afd8b: mov ecx, dword ptr [0xae23d4]
        R.push((R.esi >>> 0)); // 4afd91: push esi
        R.push(0x540780); // 4afd92: push 0x540780
        R.push(0x1a); // 4afd97: push 0x1a
        R.push((R.eax >>> 0)); // 4afd99: push eax
        R.push((R.ecx >>> 0)); // 4afd9a: push ecx
        R.call(0x945333, { n: 0, thisEcx: false, calleeClean: false }); // 4afd9b: call 0x945333
        R.edx = (R.m.u32(((R.esp + 0x234) | 0) >>> 0)) | 0; // 4afda0: mov edx, dword ptr [esp + 0x234]
        R.eax = (R.m.u32(((0xae237c) | 0) >>> 0)) | 0; // 4afda7: mov eax, dword ptr [0xae237c]
        R.ecx = (R.m.u32(((0xae23d4) | 0) >>> 0)) | 0; // 4afdac: mov ecx, dword ptr [0xae23d4]
        R.push(0x540780); // 4afdb2: push 0x540780
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.edx >>> 0)); // 4afdb7: mov dword ptr [esp + 0x1c], edx
        R.push(0x1a); // 4afdbb: push 0x1a
        R.push((R.eax >>> 0)); // 4afdbd: push eax
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 4afdbe: lea edx, [esp + 0x20]
        R.push((R.ecx >>> 0)); // 4afdc2: push ecx
        R.push((R.edx >>> 0)); // 4afdc3: push edx
        R.m.w16(((R.esp + 0x30) | 0) >>> 0, 0xffff); // 4afdc4: mov word ptr [esp + 0x30], 0xffff
        R.call(0x946464, { n: 9, thisEcx: false, calleeClean: false }); // 4afdcb: call 0x946464
        R.esi = ((R.eax >>> 0)) | 0; // 4afdd0: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4afdd2: add esp, 0x24
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 4afdd5: test esi, esi
        if (R.zf) { pc = 0x4afe9e; continue; } // 4afdd7: je 0x4afe9e
        pc = 0x4afddd; continue;
      case 0x4afddd:
        R.sub((R.esi >>> 0), R.m.u32(((0xae23d4) | 0) >>> 0), 32); // 4afddd: cmp esi, dword ptr [0xae23d4]
        if (R.cBE) { pc = 0x4afe07; continue; } // 4afde3: jbe 0x4afe07
        pc = 0x4afde5; continue;
      case 0x4afde5:
        R.esi = (R.sub((R.esi >>> 0), 0x1a, 32)) | 0; // 4afde5: sub esi, 0x1a
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 4afde8: lea eax, [esp + 4]
        R.push((R.esi >>> 0)); // 4afdec: push esi
        R.push((R.eax >>> 0)); // 4afded: push eax
        R.call(0x540780, { n: 2, thisEcx: false, calleeClean: false }); // 4afdee: call 0x540780
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4afdf3: add esp, 8
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4afdf6: test eax, eax
        if (!R.zf) { pc = 0x4afe04; continue; } // 4afdf8: jne 0x4afe04
        pc = 0x4afdfa; continue;
      case 0x4afdfa:
        R.sub((R.esi >>> 0), R.m.u32(((0xae23d4) | 0) >>> 0), 32); // 4afdfa: cmp esi, dword ptr [0xae23d4]
        if (!R.cBE) { pc = 0x4afde5; continue; } // 4afe00: ja 0x4afde5
        pc = 0x4afe02; continue;
      case 0x4afe02:
        pc = 0x4afe07; continue; // 4afe02: jmp 0x4afe07
      case 0x4afe04:
        R.esi = (R.add((R.esi >>> 0), 0x1a, 32)) | 0; // 4afe04: add esi, 0x1a
        pc = 0x4afe07; continue;
      case 0x4afe07:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4afe07: mov al, byte ptr [esp + 0x228]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 4afe0e: test al, al
        if (!R.zf) { pc = 0x4afe1d; continue; } // 4afe10: jne 0x4afe1d
        pc = 0x4afe12; continue;
      case 0x4afe12:
        R.eax = (R.m.u32(((R.esi + 0xa) | 0) >>> 0)) | 0; // 4afe12: mov eax, dword ptr [esi + 0xa]
        R.esi = (R.pop()) | 0; // 4afe15: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 4afe16: add esp, 0x21c
        return R.ret(0); // 4afe1c: ret 
      case 0x4afe1d:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 4afe1d: cmp al, 1
        if (!R.zf) { pc = 0x4afe2c; continue; } // 4afe1f: jne 0x4afe2c
        pc = 0x4afe21; continue;
      case 0x4afe21:
        R.eax = (R.m.u32(((R.esi + 0xe) | 0) >>> 0)) | 0; // 4afe21: mov eax, dword ptr [esi + 0xe]
        R.esi = (R.pop()) | 0; // 4afe24: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 4afe25: add esp, 0x21c
        return R.ret(0); // 4afe2b: ret 
      case 0x4afe2c:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 4afe2c: cmp al, 2
        if (!R.zf) { pc = 0x4afe3b; continue; } // 4afe2e: jne 0x4afe3b
        pc = 0x4afe30; continue;
      case 0x4afe30:
        R.eax = (R.m.u32(((R.esi + 0x12) | 0) >>> 0)) | 0; // 4afe30: mov eax, dword ptr [esi + 0x12]
        R.esi = (R.pop()) | 0; // 4afe33: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 4afe34: add esp, 0x21c
        return R.ret(0); // 4afe3a: ret 
      case 0x4afe3b:
        R.ecx = (((R.esp + 0x20) | 0)) | 0; // 4afe3b: lea ecx, [esp + 0x20]
        R.edx = (((R.esp + 0x120) | 0)) | 0; // 4afe3f: lea edx, [esp + 0x120]
        R.push((R.ecx >>> 0)); // 4afe46: push ecx
        R.push((R.edx >>> 0)); // 4afe47: push edx
        R.push(0x0); // 4afe48: push 0
        R.push(0x0); // 4afe4a: push 0
        R.push(0x99ec20); // 4afe4c: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4afe51: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4afe56: add esp, 0x14
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 4afe59: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 4afe5d: lea ecx, [esp + 0x120]
        R.push(0x196); // 4afe64: push 0x196
        R.push((R.eax >>> 0)); // 4afe69: push eax
        R.push((R.ecx >>> 0)); // 4afe6a: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4afe6b: call 0x90d130
        R.push((R.eax >>> 0)); // 4afe70: push eax
        R.push(0x9870e8); // 4afe71: push 0x9870e8
        R.push(0xae24d0); // 4afe76: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4afe7b: call 0x944c9f
        R.push(0x0); // 4afe80: push 0
        R.push(0xae24d0); // 4afe82: push 0xae24d0
        R.push(0x9870e0); // 4afe87: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4afe8c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4afe91: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4afe94: mov dword ptr [0xb67a34], 0
        pc = 0x4afe9e; continue;
      case 0x4afe9e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4afe9e: xor eax, eax
        R.esi = (R.pop()) | 0; // 4afea0: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x21c, 32)) | 0; // 4afea1: add esp, 0x21c
        return R.ret(0); // 4afea7: ret 
      default: throw new Error(`f_4afd80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
