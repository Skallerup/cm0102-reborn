// 0x4bf850 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4bf850(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4bf850;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x4bf850:
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esp + 0x10) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 4bf850: mov cx, word ptr [esp + 0x10]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4bf855: sub esp, 0x200
        R.sub(((R.ecx >>> 0) & 0xffff), 0x1, 16); // 4bf85b: cmp cx, 1
        R.push((R.ebx >>> 0)); // 4bf85f: push ebx
        if (!R.zf) { pc = 0x4bf87d; continue; } // 4bf860: jne 0x4bf87d
        pc = 0x4bf862; continue;
      case 0x4bf862:
        R.eax = (((R.m.u8(((R.esp + 0x208) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bf862: movsx eax, byte ptr [esp + 0x208]
        R.ecx = (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bf86a: movsx ecx, byte ptr [esp + 0x20c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 4bf872: add eax, ecx
        R.edx = R.eax < 0 ? -1 : 0; // 4bf874: cdq 
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4bf875: sub eax, edx
        R.ebx = ((R.eax >>> 0)) | 0; // 4bf877: mov ebx, eax
        R.ebx = (R.sar((R.ebx >>> 0), 0x1, 32)) | 0; // 4bf879: sar ebx, 1
        pc = 0x4bf8a3; continue; // 4bf87b: jmp 0x4bf8a3
      case 0x4bf87d:
        R.edx = (((R.m.u8(((R.esp + 0x208) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bf87d: movsx edx, byte ptr [esp + 0x208]
        R.eax = (((R.m.u8(((R.esp + 0x20c) | 0) >>> 0)) << 24 >> 24)) | 0; // 4bf885: movsx eax, byte ptr [esp + 0x20c]
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 4bf88d: sub eax, edx
        R.edx = (((R.m.u16(((R.esp + 0x210) | 0) >>> 0)) << 16 >> 16)) | 0; // 4bf88f: movsx edx, word ptr [esp + 0x210]
        { const p = BigInt((((R.edx >>> 0)) | 0)) * BigInt((((R.eax >>> 0)) | 0)); R.cf = R.of = BigInt.asIntN(32, p) !== p; R.eax = (Number(BigInt.asIntN(32, p))) | 0; } // 4bf897: imul eax, edx
        R.ecx = (((((R.ecx >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 4bf89a: movsx ecx, cx
        R.edx = R.eax < 0 ? -1 : 0; // 4bf89d: cdq 
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 4bf89e: dec ecx
        { const n = (BigInt(R.edx | 0) << 32n) | BigInt(R.eax >>> 0); const d = BigInt((((R.ecx >>> 0)) | 0)); const q = n / d, r = n % d; R.eax = Number(BigInt.asIntN(32, q)); R.edx = Number(BigInt.asIntN(32, r)); } // 4bf89f: idiv ecx
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4bf8a1: mov bl, al
        pc = 0x4bf8a3; continue;
      case 0x4bf8a3:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 4bf8a3: test bl, bl
        if (R.cL) { pc = 0x4bf8ac; continue; } // 4bf8a5: jl 0x4bf8ac
        pc = 0x4bf8a7; continue;
      case 0x4bf8a7:
        R.sub(((R.ebx >>> 0) & 0xff), 0x64, 8); // 4bf8a7: cmp bl, 0x64
        if (R.cLE) { pc = 0x4bf924; continue; } // 4bf8aa: jle 0x4bf924
        pc = 0x4bf8ac; continue;
      case 0x4bf8ac:
        R.edx = (((R.esp + 0x4) | 0)) | 0; // 4bf8ac: lea edx, [esp + 4]
        R.eax = (((R.esp + 0x104) | 0)) | 0; // 4bf8b0: lea eax, [esp + 0x104]
        R.push((R.edx >>> 0)); // 4bf8b7: push edx
        R.push((R.eax >>> 0)); // 4bf8b8: push eax
        R.push(0x0); // 4bf8b9: push 0
        R.push(0x0); // 4bf8bb: push 0
        R.push(0x99ec20); // 4bf8bd: push 0x99ec20
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4bf8c2: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4bf8c7: add esp, 0x14
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 4bf8ca: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 4bf8ce: lea edx, [esp + 0x104]
        R.push(0x256e); // 4bf8d5: push 0x256e
        R.push((R.ecx >>> 0)); // 4bf8da: push ecx
        R.push((R.edx >>> 0)); // 4bf8db: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4bf8dc: call 0x90d130
        R.push((R.eax >>> 0)); // 4bf8e1: push eax
        R.push(0x9870e8); // 4bf8e2: push 0x9870e8
        R.push(0xae24d0); // 4bf8e7: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4bf8ec: call 0x944c9f
        R.push(0x0); // 4bf8f1: push 0
        R.push(0xae24d0); // 4bf8f3: push 0xae24d0
        R.push(0x9870e0); // 4bf8f8: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4bf8fd: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4bf902: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4bf905: mov dword ptr [0xb67a34], 0
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 4bf90f: test bl, bl
        if (!R.cL) { pc = 0x4bf91d; continue; } // 4bf911: jge 0x4bf91d
        pc = 0x4bf913; continue;
      case 0x4bf913:
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 4bf913: xor al, al
        R.ebx = (R.pop()) | 0; // 4bf915: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4bf916: add esp, 0x200
        return R.ret(0); // 4bf91c: ret 
      case 0x4bf91d:
        R.sub(((R.ebx >>> 0) & 0xff), 0x64, 8); // 4bf91d: cmp bl, 0x64
        R.eax = ((R.eax & 0xffffff00) | (((0x64) & 0xff) << 0)) | 0; // 4bf920: mov al, 0x64
        if (!R.cLE) { pc = 0x4bf926; continue; } // 4bf922: jg 0x4bf926
        pc = 0x4bf924; continue;
      case 0x4bf924:
        R.eax = ((R.eax & 0xffffff00) | (((((R.ebx >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 4bf924: mov al, bl
        pc = 0x4bf926; continue;
      case 0x4bf926:
        R.ebx = (R.pop()) | 0; // 4bf926: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4bf927: add esp, 0x200
        return R.ret(0); // 4bf92d: ret 
      default: throw new Error(`f_4bf850: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
