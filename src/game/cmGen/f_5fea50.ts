// 0x5fea50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fea50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fea50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fea50:
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5fea50: mov eax, dword ptr [esp + 8]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fea54: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fea5a: test eax, eax
        if (!R.zf) { pc = 0x5feaa5; continue; } // 5fea5c: jne 0x5feaa5
        pc = 0x5fea5e; continue;
      case 0x5fea5e:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fea5e: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fea65: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fea68: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fea6b: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fea71: test eax, eax
        if (!R.zf) { pc = 0x5feaa5; continue; } // 5fea73: jne 0x5feaa5
        pc = 0x5fea75; continue;
      case 0x5fea75:
        R.ecx = (((R.esp) | 0)) | 0; // 5fea75: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5fea79: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5fea80: push ecx
        R.push((R.edx >>> 0)); // 5fea81: push edx
        R.push((R.eax >>> 0)); // 5fea82: push eax
        R.push((R.eax >>> 0)); // 5fea83: push eax
        R.push(0x9cf11c); // 5fea84: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fea89: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fea8e: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 5fea91: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5fea95: lea ecx, [esp + 0x100]
        R.push(0x791); // 5fea9c: push 0x791
        R.push((R.eax >>> 0)); // 5feaa1: push eax
        R.push((R.ecx >>> 0)); // 5feaa2: push ecx
        pc = 0x5feb1c; continue; // 5feaa3: jmp 0x5feb1c
      case 0x5feaa5:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5feaa5: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5feaa7: mov eax, dword ptr [0xae2364]
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5feaac: sub edx, eax
        R.edx = (R.add((R.edx >>> 0), 0x10, 32)) | 0; // 5feaae: add edx, 0x10
        if (R.sf) { pc = 0x5feaec; continue; } // 5feab1: js 0x5feaec
        pc = 0x5feab3; continue;
      case 0x5feab3:
        R.eax = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 5feab3: mov eax, dword ptr [ecx + 4]
        R.eax = (R.incdec((R.eax >>> 0), -1, 32)) | 0; // 5feab6: dec eax
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 5feab7: cmp edx, eax
        if (!R.cLE) { pc = 0x5feaec; continue; } // 5feab9: jg 0x5feaec
        pc = 0x5feabb; continue;
      case 0x5feabb:
        R.eax = (((R.edx + R.edx * 4) | 0)) | 0; // 5feabb: lea eax, [edx + edx*4]
        R.ecx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 5feabe: mov ecx, dword ptr [ecx]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5feac0: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5feac3: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5feac5: sub eax, edx
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5feac7: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.edx >>> 0), 32)) | 0; // 5feaca: add eax, edx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5feacc: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5feacf: lea edx, [eax + eax*4]
        R.eax = (((R.m.u8(((R.esp + 0x204) | 0) >>> 0)) << 24 >> 24)) | 0; // 5fead2: movsx eax, byte ptr [esp + 0x204]
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 5feada: add edx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.edx + R.ecx + 0x9b23) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5feadc: mov al, byte ptr [edx + ecx + 0x9b23]
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5feae3: add esp, 0x200
        return R.ret(2); // 5feae9: ret 8
      case 0x5feaec:
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5feaec: lea edx, [esp + 0x100]
        R.eax = (((R.esp) | 0)) | 0; // 5feaf3: lea eax, [esp]
        R.push((R.edx >>> 0)); // 5feaf7: push edx
        R.push((R.eax >>> 0)); // 5feaf8: push eax
        R.push(0x0); // 5feaf9: push 0
        R.push(0x0); // 5feafb: push 0
        R.push(0x9cf11c); // 5feafd: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5feb02: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5feb07: add esp, 0x14
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5feb0a: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 5feb11: lea edx, [esp]
        R.push(0x79d); // 5feb15: push 0x79d
        R.push((R.ecx >>> 0)); // 5feb1a: push ecx
        R.push((R.edx >>> 0)); // 5feb1b: push edx
        pc = 0x5feb1c; continue;
      case 0x5feb1c:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5feb1c: call 0x90d130
        R.push((R.eax >>> 0)); // 5feb21: push eax
        R.push(0x9870e8); // 5feb22: push 0x9870e8
        R.push(0xae24d0); // 5feb27: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5feb2c: call 0x944c9f
        R.push(0x0); // 5feb31: push 0
        R.push(0xae24d0); // 5feb33: push 0xae24d0
        R.push(0x9870e0); // 5feb38: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5feb3d: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5feb42: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5feb45: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((R.logic(((R.eax >>> 0) & 0xff) ^ ((R.eax >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 5feb4f: xor al, al
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5feb51: add esp, 0x200
        return R.ret(2); // 5feb57: ret 8
      default: throw new Error(`f_5fea50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
