// 0x4aceb0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a22f0=1tc, 5a8f60=0, 5cc7d0=0, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4aceb0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4aceb0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4aceb0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4aceb0: sub esp, 0x200
        R.push((R.ebp >>> 0)); // 4aceb6: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 4aceb7: mov ebp, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 4acebe: push esi
        R.push((R.edi >>> 0)); // 4acebf: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 4acec0: xor edi, edi
        R.esi = ((R.ecx >>> 0)) | 0; // 4acec2: mov esi, ecx
        R.sub((R.ebp >>> 0), (R.edi >>> 0), 32); // 4acec4: cmp ebp, edi
        if (!R.zf) { pc = 0x4acf32; continue; } // 4acec6: jne 0x4acf32
        pc = 0x4acec8; continue;
      case 0x4acec8:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4acec8: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4acecc: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 4aced3: push eax
        R.push((R.ecx >>> 0)); // 4aced4: push ecx
        R.push((R.edi >>> 0)); // 4aced5: push edi
        R.push((R.edi >>> 0)); // 4aced6: push edi
        R.push(0x99ca94); // 4aced7: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4acedc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4acee1: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4acee4: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4acee8: lea eax, [esp + 0x10c]
        R.push(0x18c9); // 4aceef: push 0x18c9
        R.push((R.edx >>> 0)); // 4acef4: push edx
        R.push((R.eax >>> 0)); // 4acef5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4acef6: call 0x90d130
        R.push((R.eax >>> 0)); // 4acefb: push eax
        R.push(0x9870e8); // 4acefc: push 0x9870e8
        R.push(0xae24d0); // 4acf01: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4acf06: call 0x944c9f
        R.push((R.edi >>> 0)); // 4acf0b: push edi
        R.push(0xae24d0); // 4acf0c: push 0xae24d0
        R.push(0x9870e0); // 4acf11: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4acf16: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4acf1b: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4acf1e: mov dword ptr [0xb67a34], edi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4acf24: xor eax, eax
        R.edi = (R.pop()) | 0; // 4acf26: pop edi
        R.esi = (R.pop()) | 0; // 4acf27: pop esi
        R.ebp = (R.pop()) | 0; // 4acf28: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4acf29: add esp, 0x200
        return R.ret(1); // 4acf2f: ret 4
      case 0x4acf32:
        R.eax = (R.m.u32(((R.esi + 0x10) | 0) >>> 0)) | 0; // 4acf32: mov eax, dword ptr [esi + 0x10]
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4acf35: mov ecx, dword ptr [esi + 0x14]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 4acf38: cmp ecx, eax
        if (!R.zf) { pc = 0x4acfd8; continue; } // 4acf3a: jne 0x4acfd8
        pc = 0x4acf40; continue;
      case 0x4acf40:
        R.eax = (R.add((R.eax >>> 0), 0x2, 32)) | 0; // 4acf40: add eax, 2
        R.m.w32(((R.esi + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 4acf43: mov dword ptr [esi + 0x10], eax
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4acf46: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4acf4d: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 4acf4f: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4acf52: mov ecx, dword ptr [esi + 0xc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4acf55: lea eax, [eax + edx*2]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 4acf58: shl eax, 1
        R.push((R.eax >>> 0)); // 4acf5a: push eax
        R.push((R.ecx >>> 0)); // 4acf5b: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 4acf5c: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 4acf61: add esp, 8
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 4acf64: cmp eax, edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4acf66: mov dword ptr [esi + 0xc], eax
        if (!R.zf) { pc = 0x4acfd8; continue; } // 4acf69: jne 0x4acfd8
        pc = 0x4acf6b; continue;
      case 0x4acf6b:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 4acf6b: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4acf72: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 4acf76: push edx
        R.push((R.eax >>> 0)); // 4acf77: push eax
        R.push((R.edi >>> 0)); // 4acf78: push edi
        R.push((R.edi >>> 0)); // 4acf79: push edi
        R.push(0x99ca94); // 4acf7a: push 0x99ca94
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4acf7f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4acf84: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4acf87: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4acf8e: lea edx, [esp + 0xc]
        R.push(0x18d7); // 4acf92: push 0x18d7
        R.push((R.ecx >>> 0)); // 4acf97: push ecx
        R.push((R.edx >>> 0)); // 4acf98: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4acf99: call 0x90d130
        R.push((R.eax >>> 0)); // 4acf9e: push eax
        R.push(0x9870e8); // 4acf9f: push 0x9870e8
        R.push(0xae24d0); // 4acfa4: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4acfa9: call 0x944c9f
        R.push((R.edi >>> 0)); // 4acfae: push edi
        R.push(0xae24d0); // 4acfaf: push 0xae24d0
        R.push(0x9870e0); // 4acfb4: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4acfb9: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4acfbe: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 4acfc1: mov dword ptr [0xb67a34], edi
        R.call(0x5cc7d0, { n: 0, thisEcx: false, calleeClean: false }); // 4acfc7: call 0x5cc7d0
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 4acfcc: call 0x5a8f60
        R.push(0xffffffff); // 4acfd1: push -1
        throw new Error('C++-undtagelse (0x945934)'); // 4acfd3: call 0x945934
        pc = 0x4acfd8; continue;
      case 0x4acfd8:
        R.eax = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4acfd8: mov eax, dword ptr [esi + 0x14]
        R.push((R.ebx >>> 0)); // 4acfdb: push ebx
        R.ecx = (((R.eax * 8) | 0)) | 0; // 4acfdc: lea ecx, [eax*8]
        R.ecx = (R.sub((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 4acfe3: sub ecx, eax
        R.edx = (((R.eax + R.ecx * 4) | 0)) | 0; // 4acfe5: lea edx, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 4acfe8: mov ecx, dword ptr [esi + 0xc]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 4acfeb: lea eax, [eax + edx*2]
        R.ebx = (((R.ecx + R.eax * 2) | 0)) | 0; // 4acfee: lea ebx, [ecx + eax*2]
        R.ecx = (0x1d) | 0; // 4acff1: mov ecx, 0x1d
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4acff6: xor eax, eax
        R.edi = ((R.ebx >>> 0)) | 0; // 4acff8: mov edi, ebx
        R.str('rep stosd'); // 4acffa: rep stosd dword ptr es:[edi], eax
        R.str('stosw'); // 4acffc: stosw word ptr es:[edi], ax
        R.edx = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 4acffe: mov edx, dword ptr [ebp]
        R.push((R.ebx >>> 0)); // 4ad001: push ebx
        R.m.w32(((R.ebx) | 0) >>> 0, (R.edx >>> 0)); // 4ad002: mov dword ptr [ebx], edx
        R.ecx = (R.m.u32(((R.esi + 0x14) | 0) >>> 0)) | 0; // 4ad004: mov ecx, dword ptr [esi + 0x14]
        R.ecx = (R.incdec((R.ecx >>> 0), 1, 32)) | 0; // 4ad007: inc ecx
        R.m.w8(((R.esi + 0x18) | 0) >>> 0, 0xfe); // 4ad008: mov byte ptr [esi + 0x18], 0xfe
        R.m.w32(((R.esi + 0x14) | 0) >>> 0, (R.ecx >>> 0)); // 4ad00c: mov dword ptr [esi + 0x14], ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 4ad00f: mov ecx, esi
        R.call(0x4a22f0, { n: 1, thisEcx: true, calleeClean: true }); // 4ad011: call 0x4a22f0
        R.eax = ((R.ebx >>> 0)) | 0; // 4ad016: mov eax, ebx
        R.ebx = (R.pop()) | 0; // 4ad018: pop ebx
        R.edi = (R.pop()) | 0; // 4ad019: pop edi
        R.esi = (R.pop()) | 0; // 4ad01a: pop esi
        R.ebp = (R.pop()) | 0; // 4ad01b: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ad01c: add esp, 0x200
        return R.ret(1); // 4ad022: ret 4
      default: throw new Error(`f_4aceb0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
