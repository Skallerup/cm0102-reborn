// 0x7ae570 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae570(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae570;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ae570:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7ae570: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7ae574: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ae57a: test eax, eax
        if (!R.zf) { pc = 0x7ae5af; continue; } // 7ae57c: jne 0x7ae5af
        pc = 0x7ae57e; continue;
      case 0x7ae57e:
        R.eax = (((R.esp) | 0)) | 0; // 7ae57e: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7ae582: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7ae589: push eax
        R.push((R.ecx >>> 0)); // 7ae58a: push ecx
        R.push(0x0); // 7ae58b: push 0
        R.push(0x0); // 7ae58d: push 0
        R.push(0xa701b0); // 7ae58f: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ae594: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ae599: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 7ae59c: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7ae5a0: lea eax, [esp + 0x100]
        R.push(0xb5); // 7ae5a7: push 0xb5
        R.push((R.edx >>> 0)); // 7ae5ac: push edx
        pc = 0x7ae5ed; continue; // 7ae5ad: jmp 0x7ae5ed
      case 0x7ae5af:
        R.edx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7ae5af: mov edx, dword ptr [0xae2364]
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ae5b5: mov eax, dword ptr [eax]
        R.edx = (R.add((R.edx >>> 0), 0xfffffff0, 32)) | 0; // 7ae5b7: add edx, -0x10
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 7ae5ba: cmp eax, edx
        if (!R.cL) { pc = 0x7ae62c; continue; } // 7ae5bc: jge 0x7ae62c
        pc = 0x7ae5be; continue;
      case 0x7ae5be:
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 7ae5be: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 7ae5c5: lea ecx, [esp]
        R.push((R.eax >>> 0)); // 7ae5c9: push eax
        R.push((R.ecx >>> 0)); // 7ae5ca: push ecx
        R.push(0x0); // 7ae5cb: push 0
        R.push(0x0); // 7ae5cd: push 0
        R.push(0xa701b0); // 7ae5cf: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ae5d4: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ae5d9: add esp, 0x14
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 7ae5dc: lea edx, [esp + 0x100]
        R.eax = (((R.esp) | 0)) | 0; // 7ae5e3: lea eax, [esp]
        R.push(0xbc); // 7ae5e7: push 0xbc
        R.push((R.edx >>> 0)); // 7ae5ec: push edx
        pc = 0x7ae5ed; continue;
      case 0x7ae5ed:
        R.push((R.eax >>> 0)); // 7ae5ed: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ae5ee: call 0x90d130
        R.push((R.eax >>> 0)); // 7ae5f3: push eax
        R.push(0x9870e8); // 7ae5f4: push 0x9870e8
        R.push(0xae24d0); // 7ae5f9: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ae5fe: call 0x944c9f
        R.push(0x0); // 7ae603: push 0
        R.push(0xae24d0); // 7ae605: push 0xae24d0
        R.push(0x9870e0); // 7ae60a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ae60f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ae614: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7ae617: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ae621: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae623: add esp, 0x200
        return R.ret(1); // 7ae629: ret 4
      case 0x7ae62c:
        R.m.w32(((R.ecx) | 0) >>> 0, (R.eax >>> 0)); // 7ae62c: mov dword ptr [ecx], eax
        R.eax = (0x1) | 0; // 7ae62e: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae633: add esp, 0x200
        return R.ret(1); // 7ae639: ret 4
      default: throw new Error(`f_7ae570: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
