// 0x757a50 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_757a50(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x757a50;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x757a50:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 757a50: sub esp, 0x208
        R.push((R.esi >>> 0)); // 757a56: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 757a57: mov esi, ecx
        R.sub(R.m.u32(((R.esi) | 0) >>> 0), 0x0, 32); // 757a59: cmp dword ptr [esi], 0
        if (!R.zf) { pc = 0x757af0; continue; } // 757a5c: jne 0x757af0
        pc = 0x757a62; continue;
      case 0x757a62:
        R.push(0x1cc); // 757a62: push 0x1cc
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 757a67: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 757a6c: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 757a6f: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757a71: test eax, eax
        if (!R.zf) { pc = 0x757ae9; continue; } // 757a73: jne 0x757ae9
        pc = 0x757a75; continue;
      case 0x757a75:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 757a75: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 757a79: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 757a80: push eax
        R.push((R.ecx >>> 0)); // 757a81: push ecx
        R.push(0x0); // 757a82: push 0
        R.push(0x0); // 757a84: push 0
        R.push(0xa17bec); // 757a86: push 0xa17bec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 757a8b: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 757a90: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 757a93: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 757a97: lea eax, [esp + 0x10c]
        R.push(0x6e11); // 757a9e: push 0x6e11
        R.push((R.edx >>> 0)); // 757aa3: push edx
        R.push((R.eax >>> 0)); // 757aa4: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 757aa5: call 0x90d130
        R.push((R.eax >>> 0)); // 757aaa: push eax
        R.push(0x9870e8); // 757aab: push 0x9870e8
        R.push(0xae24d0); // 757ab0: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 757ab5: call 0x944c9f
        R.push(0x0); // 757aba: push 0
        R.push(0xae24d0); // 757abc: push 0xae24d0
        R.push(0x9870e0); // 757ac1: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 757ac6: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 757acb: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 757ace: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 757ad8: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 757add: call 0x5a8f60
        R.push(0xffffffff); // 757ae2: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 757ae4: call 0x945934
        pc = 0x757ae9; continue;
      case 0x757ae9:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x14); // 757ae9: mov dword ptr [esi + 4], 0x14
        pc = 0x757af0; continue;
      case 0x757af0:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 757af0: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757af3: mov ecx, dword ptr [esi + 8]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 757af6: cmp eax, ecx
        if (!R.zf) { pc = 0x757b93; continue; } // 757af8: jne 0x757b93
        pc = 0x757afe; continue;
      case 0x757afe:
        R.eax = (R.add((R.eax >>> 0), 0x14, 32)) | 0; // 757afe: add eax, 0x14
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757b01: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 757b03: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 757b06: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 757b09: sub ecx, eax
        R.push((R.ecx >>> 0)); // 757b0b: push ecx
        R.push((R.edx >>> 0)); // 757b0c: push edx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 757b0d: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 757b12: add esp, 8
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 757b15: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757b17: test eax, eax
        if (!R.zf) { pc = 0x757b8f; continue; } // 757b19: jne 0x757b8f
        pc = 0x757b1b; continue;
      case 0x757b1b:
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 757b1b: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 757b22: lea ecx, [esp + 0xc]
        R.push((R.eax >>> 0)); // 757b26: push eax
        R.push((R.ecx >>> 0)); // 757b27: push ecx
        R.push(0x0); // 757b28: push 0
        R.push(0x0); // 757b2a: push 0
        R.push(0xa17bec); // 757b2c: push 0xa17bec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 757b31: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 757b36: add esp, 0x14
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 757b39: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 757b40: lea eax, [esp + 0xc]
        R.push(0x6e1c); // 757b44: push 0x6e1c
        R.push((R.edx >>> 0)); // 757b49: push edx
        R.push((R.eax >>> 0)); // 757b4a: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 757b4b: call 0x90d130
        R.push((R.eax >>> 0)); // 757b50: push eax
        R.push(0x9870e8); // 757b51: push 0x9870e8
        R.push(0xae24d0); // 757b56: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 757b5b: call 0x944c9f
        R.push(0x0); // 757b60: push 0
        R.push(0xae24d0); // 757b62: push 0xae24d0
        R.push(0x9870e0); // 757b67: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 757b6c: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 757b71: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 757b74: mov dword ptr [0xb67a34], 0
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 757b7e: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 757b83: call 0x5a8f60
        R.push(0xffffffff); // 757b88: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 757b8a: call 0x945934
        pc = 0x757b8f; continue;
      case 0x757b8f:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x4) | 0) >>> 0), 0x14, 32)); // 757b8f: add dword ptr [esi + 4], 0x14
        pc = 0x757b93; continue;
      case 0x757b93:
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 757b93: mov eax, dword ptr [esp + 0x210]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757b9a: test eax, eax
        if (R.zf) { pc = 0x757ba2; continue; } // 757b9c: je 0x757ba2
        pc = 0x757b9e; continue;
      case 0x757b9e:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 757b9e: mov ecx, dword ptr [eax]
        pc = 0x757ba5; continue; // 757ba0: jmp 0x757ba5
      case 0x757ba2:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 757ba2: or ecx, 0xffffffff
        pc = 0x757ba5; continue;
      case 0x757ba5:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757ba5: mov eax, dword ptr [esi + 8]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 757ba8: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 757bab: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 757bae: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757bb0: mov eax, dword ptr [esi]
        R.m.w32(((R.edx + R.eax + 0x8) | 0) >>> 0, (R.ecx >>> 0)); // 757bb2: mov dword ptr [edx + eax + 8], ecx
        R.eax = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 757bb6: mov eax, dword ptr [esp + 0x214]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 757bbd: test eax, eax
        if (R.zf) { pc = 0x757bc5; continue; } // 757bbf: je 0x757bc5
        pc = 0x757bc1; continue;
      case 0x757bc1:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 757bc1: mov ecx, dword ptr [eax]
        pc = 0x757bc8; continue; // 757bc3: jmp 0x757bc8
      case 0x757bc5:
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 757bc5: or ecx, 0xffffffff
        pc = 0x757bc8; continue;
      case 0x757bc8:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757bc8: mov eax, dword ptr [esi + 8]
        R.push(0xae2c90); // 757bcb: push 0xae2c90
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 757bd0: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 757bd3: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 757bd6: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757bd8: mov eax, dword ptr [esi]
        R.m.w32(((R.edx + R.eax + 0xc) | 0) >>> 0, (R.ecx >>> 0)); // 757bda: mov dword ptr [edx + eax + 0xc], ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757bde: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757be1: mov edx, dword ptr [esi]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 757be3: lea ecx, [esp + 8]
        R.push((R.ecx >>> 0)); // 757be7: push ecx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 757be8: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 757beb: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 757bee: sub ecx, eax
        R.ecx = (R.add((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 757bf0: add ecx, edx
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 757bf2: call 0x417c10
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757bf7: mov eax, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 757bfa: mov ecx, dword ptr [esp + 0x218]
        R.push(0x757ee0); // 757c01: push 0x757ee0
        R.push(0x17); // 757c06: push 0x17
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 757c08: lea edx, [eax + eax*2]
        R.edx = (R.shl((R.edx >>> 0), 0x3, 32)) | 0; // 757c0b: shl edx, 3
        R.edx = (R.sub((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 757c0e: sub edx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757c10: mov eax, dword ptr [esi]
        R.m.w32(((R.edx + R.eax + 0x13) | 0) >>> 0, (R.ecx >>> 0)); // 757c12: mov dword ptr [edx + eax + 0x13], ecx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757c16: mov eax, dword ptr [esi + 8]
        R.edx = ((R.edx & 0xffff0000) | (((((R.m.u8(((R.esp + 0x224) | 0) >>> 0)) << 24 >> 24)) & 0xffff) << 0)) | 0; // 757c19: movsx dx, byte ptr [esp + 0x224]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 757c22: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 757c25: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 757c28: sub ecx, eax
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757c2a: mov eax, dword ptr [esi]
        R.m.w16(((R.ecx + R.eax + 0x11) | 0) >>> 0, ((R.edx >>> 0) & 0xffff)); // 757c2c: mov word ptr [ecx + eax + 0x11], dx
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757c31: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757c34: mov edx, dword ptr [esi]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 757c36: lea ecx, [eax + eax*2]
        R.ecx = (R.shl((R.ecx >>> 0), 0x3, 32)) | 0; // 757c39: shl ecx, 3
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 757c3c: sub ecx, eax
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x228) | 0) >>> 0)) & 0xff) << 0)) | 0; // 757c3e: mov al, byte ptr [esp + 0x228]
        R.m.w8(((R.ecx + R.edx + 0x10) | 0) >>> 0, ((R.eax >>> 0) & 0xff)); // 757c45: mov byte ptr [ecx + edx + 0x10], al
        R.edx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 757c49: mov edx, dword ptr [esi + 8]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 757c4c: mov ecx, dword ptr [esi]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 757c4e: inc edx
        R.eax = ((R.edx >>> 0)) | 0; // 757c4f: mov eax, edx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.edx >>> 0)); // 757c51: mov dword ptr [esi + 8], edx
        R.push((R.eax >>> 0)); // 757c54: push eax
        R.push((R.ecx >>> 0)); // 757c55: push ecx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 757c56: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 757c5b: add esp, 0x10
        R.esi = (R.pop()) | 0; // 757c5e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 757c5f: add esp, 0x208
        return R.ret(5); // 757c65: ret 0x14
      default: throw new Error(`f_757a50: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
