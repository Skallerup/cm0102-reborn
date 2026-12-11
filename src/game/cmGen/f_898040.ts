// 0x898040 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_898040(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x898040;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x898040:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 898040: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 898044: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89804a: test eax, eax
        R.push((R.ebx >>> 0)); // 89804c: push ebx
        R.push((R.esi >>> 0)); // 89804d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 89804e: mov esi, ecx
        if (!R.zf) { pc = 0x898084; continue; } // 898050: jne 0x898084
        pc = 0x898052; continue;
      case 0x898052:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 898052: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 898056: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 89805d: push eax
        R.push((R.ecx >>> 0)); // 89805e: push ecx
        R.push(0x0); // 89805f: push 0
        R.push(0x0); // 898061: push 0
        R.push(0xa8b908); // 898063: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 898068: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89806d: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 898070: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 898074: lea eax, [esp + 0x108]
        R.push(0x6a9); // 89807b: push 0x6a9
        R.push((R.edx >>> 0)); // 898080: push edx
        R.push((R.eax >>> 0)); // 898081: push eax
        pc = 0x898102; continue; // 898082: jmp 0x898102
      case 0x898084:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 898084: mov bl, byte ptr [esp + 0x210]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 89808b: test bl, bl
        if (R.cL) { pc = 0x8980d2; continue; } // 89808d: jl 0x8980d2
        pc = 0x89808f; continue;
      case 0x89808f:
        R.sub(((R.ebx >>> 0) & 0xff), 0xa, 8); // 89808f: cmp bl, 0xa
        if (!R.cLE) { pc = 0x8980d2; continue; } // 898092: jg 0x8980d2
        pc = 0x898094; continue;
      case 0x898094:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 898094: mov ecx, dword ptr [esp + 0x214]
        R.push((R.ecx >>> 0)); // 89809b: push ecx
        R.push((R.eax >>> 0)); // 89809c: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 89809d: mov ecx, esi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 89809f: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8980a4: cmp eax, -1
        if (R.zf) { pc = 0x898135; continue; } // 8980a7: je 0x898135
        pc = 0x8980ad; continue;
      case 0x8980ad:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8980ad: lea edx, [eax + eax*8]
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8980b0: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8980b3: add edx, eax
        R.eax = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 8980b5: mov eax, dword ptr [esi + 0x601]
        R.ecx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8980bb: movsx ecx, bl
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 8980be: add eax, edx
        R.esi = (R.pop()) | 0; // 8980c0: pop esi
        R.ebx = (R.pop()) | 0; // 8980c1: pop ebx
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.eax + R.ecx + 0x86) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8980c2: mov al, byte ptr [eax + ecx + 0x86]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8980c9: add esp, 0x200
        return R.ret(3); // 8980cf: ret 0xc
      case 0x8980d2:
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 8980d2: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 8980d9: lea eax, [esp + 8]
        R.push((R.edx >>> 0)); // 8980dd: push edx
        R.push((R.eax >>> 0)); // 8980de: push eax
        R.push(0x0); // 8980df: push 0
        R.push(0x0); // 8980e1: push 0
        R.push(0xa8b908); // 8980e3: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 8980e8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8980ed: add esp, 0x14
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 8980f0: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8980f7: lea edx, [esp + 8]
        R.push(0x6b1); // 8980fb: push 0x6b1
        R.push((R.ecx >>> 0)); // 898100: push ecx
        R.push((R.edx >>> 0)); // 898101: push edx
        pc = 0x898102; continue;
      case 0x898102:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 898102: call 0x90d130
        R.push((R.eax >>> 0)); // 898107: push eax
        R.push(0x9870e8); // 898108: push 0x9870e8
        R.push(0xae24d0); // 89810d: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 898112: call 0x944c9f
        R.push(0x0); // 898117: push 0
        R.push(0xae24d0); // 898119: push 0xae24d0
        R.push(0x9870e0); // 89811e: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 898123: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 898128: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89812b: mov dword ptr [0xb67a34], 0
        pc = 0x898135; continue;
      case 0x898135:
        R.esi = (R.pop()) | 0; // 898135: pop esi
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 898136: xor al, al
        R.ebx = (R.pop()) | 0; // 898138: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 898139: add esp, 0x200
        return R.ret(3); // 89813f: ret 0xc
      default: throw new Error(`f_898040: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
