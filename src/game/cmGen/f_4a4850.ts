// 0x4a4850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 448670=0t, 54a110=0t, 5a53c0=162, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945333=4, 946464=5
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE, type X86 } from './x86';

// (delt af scripts/split-cmgen.py)
const AD = new Int32Array([0x4a4850, 0x4a48f8, 0x4a4908, 0x4a4913, 0x4a4977, 0x4a497e, 0x4a4994, 0x4a499d, 0x4a49bd, 0x4a4a0d]);
const CH = new Uint8Array([0, 0, 0, 1, 1, 1, 1, 1, 2, 2]);
function f_4a4850_0(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 0: // 4a4850
        R.push(0xffffffff); // 4a4850: push -1
        R.push(0x956788); // 4a4852: push 0x956788
        R.eax = (0) | 0; // 4a4857: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 4a485d: push eax
        /* fs */ // 4a485e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x27c, 32)) | 0; // 4a4865: sub esp, 0x27c
        R.push((R.esi >>> 0)); // 4a486b: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 4a486c: mov esi, ecx
        R.eax = (((R.esp + 0x21) | 0)) | 0; // 4a486e: lea eax, [esp + 0x21]
        R.push((R.edi >>> 0)); // 4a4872: push edi
        R.ecx = (((R.esp + 0x29) | 0)) | 0; // 4a4873: lea ecx, [esp + 0x29]
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4a4877: mov dword ptr [esp + 8], eax
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4a487b: call 0x54a110
        R.ecx = (((R.esp + 0x31) | 0)) | 0; // 4a4880: lea ecx, [esp + 0x31]
        R.m.w32(((R.esp + 0x28c) | 0) >>> 0, 0x0); // 4a4884: mov dword ptr [esp + 0x28c], 0
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4a488f: call 0x54a110
        R.ecx = (((R.esp + 0x39) | 0)) | 0; // 4a4894: lea ecx, [esp + 0x39]
        R.m.w32(((R.esp + 0x28c) | 0) >>> 0, 0x1); // 4a4898: mov dword ptr [esp + 0x28c], 1
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 4a48a3: mov dword ptr [esp + 8], ecx
        R.ecx = (((R.esp + 0x3d) | 0)) | 0; // 4a48a7: lea ecx, [esp + 0x3d]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4a48ab: call 0x54a110
        R.ecx = (((R.esp + 0x45) | 0)) | 0; // 4a48b0: lea ecx, [esp + 0x45]
        R.m.w8(((R.esp + 0x28c) | 0) >>> 0, 0x2); // 4a48b4: mov byte ptr [esp + 0x28c], 2
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 4a48bc: call 0x54a110
        R.ecx = (((R.esp + 0x4d) | 0)) | 0; // 4a48c1: lea ecx, [esp + 0x4d]
        R.m.w8(((R.esp + 0x28c) | 0) >>> 0, 0x3); // 4a48c5: mov byte ptr [esp + 0x28c], 3
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 4a48cd: call 0x448670
        R.ecx = (((R.esp + 0x61) | 0)) | 0; // 4a48d2: lea ecx, [esp + 0x61]
        R.m.w8(((R.esp + 0x28c) | 0) >>> 0, 0x4); // 4a48d6: mov byte ptr [esp + 0x28c], 4
        R.call(0x448670, { n: 0, thisEcx: true, calleeClean: false }); // 4a48de: call 0x448670
        R.edi = (R.m.u32(((R.esi + 0x566) | 0) >>> 0)) | 0; // 4a48e3: mov edi, dword ptr [esi + 0x566]
        R.m.w32(((R.esp + 0x28c) | 0) >>> 0, 0x5); // 4a48e9: mov dword ptr [esp + 0x28c], 5
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4a48f4: test edi, edi
        if (R.zf) { pc = 2; continue; } // 4a48f6: je 0x4a4908
        pc = 1; continue;
      case 1: // 4a48f8
        R.ecx = (((R.esp + 0x25) | 0)) | 0; // 4a48f8: lea ecx, [esp + 0x25]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a48fc: call 0x5a53c0
        R.eax = ((R.edi >>> 0)) | 0; // 4a4901: mov eax, edi
        pc = 9; continue; // 4a4903: jmp 0x4a4a0d
      case 2: // 4a4908
        R.edi = (R.m.u32(((R.esp + 0x294) | 0) >>> 0)) | 0; // 4a4908: mov edi, dword ptr [esp + 0x294]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 4a490f: test edi, edi
        if (!R.zf) { pc = 4; continue; } // 4a4911: jne 0x4a4977
        pc = 3; continue;
      default: return pc;
    }
  }
}
function f_4a4850_1(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 3: // 4a4913
        R.edx = (((R.esp + 0x84) | 0)) | 0; // 4a4913: lea edx, [esp + 0x84]
        R.eax = (((R.esp + 0x184) | 0)) | 0; // 4a491a: lea eax, [esp + 0x184]
        R.push((R.edx >>> 0)); // 4a4921: push edx
        R.push((R.eax >>> 0)); // 4a4922: push eax
        R.push((R.edi >>> 0)); // 4a4923: push edi
        R.push((R.edi >>> 0)); // 4a4924: push edi
        R.push(0x99ca94); // 4a4925: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4a492a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a492f: add esp, 0x14
        R.ecx = (((R.esp + 0x84) | 0)) | 0; // 4a4932: lea ecx, [esp + 0x84]
        R.edx = (((R.esp + 0x184) | 0)) | 0; // 4a4939: lea edx, [esp + 0x184]
        R.push(0xce1); // 4a4940: push 0xce1
        R.push((R.ecx >>> 0)); // 4a4945: push ecx
        R.push((R.edx >>> 0)); // 4a4946: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4a4947: call 0x90d130
        R.push((R.eax >>> 0)); // 4a494c: push eax
        R.push(0x9870e8); // 4a494d: push 0x9870e8
        R.push(0xae24d0); // 4a4952: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4a4957: call 0x944c9f
        R.push((R.edi >>> 0)); // 4a495c: push edi
        R.push(0xae24d0); // 4a495d: push 0xae24d0
        R.push(0x9870e0); // 4a4962: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4a4967: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4a496c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4a496f: mov dword ptr [0xb67a34], edi
        pc = 5; continue; // 4a4975: jmp 0x4a497e
      case 4: // 4a4977
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a4977: mov eax, dword ptr [esi + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4a497a: test eax, eax
        if (!R.zf) { pc = 6; continue; } // 4a497c: jne 0x4a4994
        pc = 5; continue;
      case 5: // 4a497e
        R.ecx = (((R.esp + 0x39) | 0)) | 0; // 4a497e: lea ecx, [esp + 0x39]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a4982: call 0x5a53c0
        R.ecx = (((R.esp + 0x25) | 0)) | 0; // 4a4987: lea ecx, [esp + 0x25]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a498b: call 0x5a53c0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4a4990: xor eax, eax
        pc = 9; continue; // 4a4992: jmp 0x4a4a0d
      case 6: // 4a4994
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0x18) | 0) >>> 0)) & 0xff) << 0)) | 0; // 4a4994: mov cl, byte ptr [esi + 0x18]
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) | 0xff, 8)) & 0xff) << 0)) | 0; // 4a4997: or al, 0xff
        R.sub(((R.ecx >>> 0) & 0xff), ((R.eax >>> 0) & 0xff), 8); // 4a4999: cmp cl, al
        if (R.zf) { pc = 8; continue; } // 4a499b: je 0x4a49bd
        pc = 7; continue;
      case 7: // 4a499d
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 4a499d: mov byte ptr [esi + 0x18], al
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4a49a0: mov dword ptr [0xadae10], esi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a49a6: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a49a9: mov ecx, dword ptr [esi + 0xc]
        R.push(0x4ad1a0); // 4a49ac: push 0x4ad1a0
        R.push(0x76); // 4a49b1: push 0x76
        R.push((R.eax >>> 0)); // 4a49b3: push eax
        R.push((R.ecx >>> 0)); // 4a49b4: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 4a49b5: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 4a49ba: add esp, 0x10
        pc = 8; continue;
      default: return pc;
    }
  }
}
function f_4a4850_2(R: X86, pc: number): number {
  for (;;) {
    if (TRACE.on) TRACE.f!(AD[pc], R);
    switch (pc) {
      case 8: // 4a49bd
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 4a49bd: mov edx, dword ptr [edi]
        R.m.w32(((0xadae10) | 0) >>> 0, (R.esi >>> 0)); // 4a49bf: mov dword ptr [0xadae10], esi
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4a49c5: mov eax, dword ptr [esi + 0x14]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4a49c8: mov ecx, dword ptr [esi + 0xc]
        R.push(0x4ad1a0); // 4a49cb: push 0x4ad1a0
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 4a49d0: mov dword ptr [esp + 0x10], edx
        R.push(0x76); // 4a49d4: push 0x76
        R.push((R.eax >>> 0)); // 4a49d6: push eax
        R.edx = (((R.esp + 0x18) | 0)) | 0; // 4a49d7: lea edx, [esp + 0x18]
        R.push((R.ecx >>> 0)); // 4a49db: push ecx
        R.push((R.edx >>> 0)); // 4a49dc: push edx
        R.call(0x946464, { n: 5, thisEcx: false, calleeClean: false }); // 4a49dd: call 0x946464
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4a49e2: add esp, 0x14
        R.ecx = (((R.esp + 0x61) | 0)) | 0; // 4a49e5: lea ecx, [esp + 0x61]
        R.esi = ((R.eax >>> 0)) | 0; // 4a49e9: mov esi, eax
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a49eb: call 0x5a53c0
        R.ecx = (((R.esp + 0x4d) | 0)) | 0; // 4a49f0: lea ecx, [esp + 0x4d]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a49f4: call 0x5a53c0
        R.ecx = (((R.esp + 0x39) | 0)) | 0; // 4a49f9: lea ecx, [esp + 0x39]
        R.call(0x5a53c0, { n: 0, thisEcx: false, calleeClean: false }); // 4a49fd: call 0x5a53c0
        R.ecx = (((R.esp + 0x25) | 0)) | 0; // 4a4a02: lea ecx, [esp + 0x25]
        R.call(0x5a53c0, { n: 162, thisEcx: false, calleeClean: false }); // 4a4a06: call 0x5a53c0
        R.eax = ((R.esi >>> 0)) | 0; // 4a4a0b: mov eax, esi
        pc = 9; continue;
      case 9: // 4a4a0d
        R.ecx = (R.m.u32(((R.esp + 0x284) | 0) >>> 0)) | 0; // 4a4a0d: mov ecx, dword ptr [esp + 0x284]
        R.edi = (R.pop()) | 0; // 4a4a14: pop edi
        R.esi = (R.pop()) | 0; // 4a4a15: pop esi
        /* fs */ // 4a4a16: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x288, 32)) | 0; // 4a4a1d: add esp, 0x288
        R.rv = R.ret(1); return -1; // 4a4a23: ret 4
      default: return pc;
    }
  }
}
export function f_4a4850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0;
  for (;;) {
    let np: number;
    if (pc < 0 || pc >= 10) throw new Error(`f_4a4850: ukendt adresse (spring nr. ${pc})`);
    switch (CH[pc]) {
      case 0: np = f_4a4850_0(R, pc); break;
      case 1: np = f_4a4850_1(R, pc); break;
      case 2: np = f_4a4850_2(R, pc); break;
      default: throw new Error(`f_4a4850: ukendt stykke`);
    }
    if (np === -1) return R.rv;
    if (CH[np] === CH[pc]) throw new Error(`f_4a4850: ukendt adresse ${AD[np].toString(16)}`);
    pc = np;
  }
}
f_4a4850.shared = true;
