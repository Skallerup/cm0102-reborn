// 0x6b97a0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a8f60=0, 68d040=0t, 944c94=1, 9462bb=4c
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_6b97a0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x6b97a0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x6b97a0:
        R.push(0xffffffff); // 6b97a0: push -1
        R.push(0x95d3da); // 6b97a2: push 0x95d3da
        R.eax = (0) | 0; // 6b97a7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 6b97ad: push eax
        /* fs */ // 6b97ae: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 6b97b5: push ecx
        R.push((R.ebx >>> 0)); // 6b97b6: push ebx
        R.push((R.esi >>> 0)); // 6b97b7: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 6b97b8: mov esi, ecx
        R.push((R.edi >>> 0)); // 6b97ba: push edi
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.esi >>> 0)); // 6b97bb: mov dword ptr [esp + 0xc], esi
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esi + 0x8e9d) | 0) >>> 0)) & 0xff) << 0)) | 0; // 6b97bf: mov al, byte ptr [esi + 0x8e9d]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 6b97c5: xor ebx, ebx
        R.sub(((R.eax >>> 0) & 0xff), ((R.ebx >>> 0) & 0xff), 8); // 6b97c7: cmp al, bl
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, 0x4); // 6b97c9: mov dword ptr [esp + 0x18], 4
        if (R.zf) { pc = 0x6b97f9; continue; } // 6b97d1: je 0x6b97f9
        pc = 0x6b97d3; continue;
      case 0x6b97d3:
        R.edi = (R.m.u32(((R.esi + 0x8f7a) | 0) >>> 0)) | 0; // 6b97d3: mov edi, dword ptr [esi + 0x8f7a]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 6b97d9: cmp edi, ebx
        if (R.zf) { pc = 0x6b97f9; continue; } // 6b97db: je 0x6b97f9
        pc = 0x6b97dd; continue;
      case 0x6b97dd:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b97dd: mov ecx, edi
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6b97df: call 0x5a8f60
        R.push((R.edi >>> 0)); // 6b97e4: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b97e5: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b97ea: add esp, 4
        R.m.w32(((R.esi + 0x8f7a) | 0) >>> 0, (R.ebx >>> 0)); // 6b97ed: mov dword ptr [esi + 0x8f7a], ebx
        R.m.w8(((R.esi + 0x8e9d) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b97f3: mov byte ptr [esi + 0x8e9d], bl
        pc = 0x6b97f9; continue;
      case 0x6b97f9:
        R.edi = (R.m.u32(((R.esi + 0x478e) | 0) >>> 0)) | 0; // 6b97f9: mov edi, dword ptr [esi + 0x478e]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 6b97ff: cmp edi, ebx
        if (R.zf) { pc = 0x6b9819; continue; } // 6b9801: je 0x6b9819
        pc = 0x6b9803; continue;
      case 0x6b9803:
        R.ecx = ((R.edi >>> 0)) | 0; // 6b9803: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 6b9805: call 0x68d040
        R.push((R.edi >>> 0)); // 6b980a: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 6b980b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 6b9810: add esp, 4
        R.m.w32(((R.esi + 0x478e) | 0) >>> 0, (R.ebx >>> 0)); // 6b9813: mov dword ptr [esi + 0x478e], ebx
        pc = 0x6b9819; continue;
      case 0x6b9819:
        R.ecx = (((R.esi + 0xf5b2) | 0)) | 0; // 6b9819: lea ecx, [esi + 0xf5b2]
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x3); // 6b981f: mov byte ptr [esp + 0x18], 3
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 6b9824: call 0x5a8f60
        R.push(0x5a53c0); // 6b9829: push 0x5a53c0
        R.push(0x2); // 6b982e: push 2
        R.eax = (((R.esi + 0xc3a8) | 0)) | 0; // 6b9830: lea eax, [esi + 0xc3a8]
        R.push(0x18e3); // 6b9836: push 0x18e3
        R.push((R.eax >>> 0)); // 6b983b: push eax
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x2); // 6b983c: mov byte ptr [esp + 0x28], 2
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 6b9841: call 0x9462bb
        R.push(0x5a53c0); // 6b9846: push 0x5a53c0
        R.push(0x2); // 6b984b: push 2
        R.ecx = (((R.esi + 0x91e2) | 0)) | 0; // 6b984d: lea ecx, [esi + 0x91e2]
        R.push(0x18e3); // 6b9853: push 0x18e3
        R.push((R.ecx >>> 0)); // 6b9858: push ecx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, 0x1); // 6b9859: mov byte ptr [esp + 0x28], 1
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 6b985e: call 0x9462bb
        R.push(0x6dbb10); // 6b9863: push 0x6dbb10
        R.push(0x2); // 6b9868: push 2
        R.edx = (((R.esi + 0x9032) | 0)) | 0; // 6b986a: lea edx, [esi + 0x9032]
        R.push(0xd0); // 6b9870: push 0xd0
        R.push((R.edx >>> 0)); // 6b9875: push edx
        R.m.w8(((R.esp + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 6b9876: mov byte ptr [esp + 0x28], bl
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 6b987a: call 0x9462bb
        R.push(0x6ebd60); // 6b987f: push 0x6ebd60
        R.push(0x28); // 6b9884: push 0x28
        R.esi = (R.add((R.esi >>> 0), 0x4796, 32)) | 0; // 6b9886: add esi, 0x4796
        R.push(0x1be); // 6b988c: push 0x1be
        R.push((R.esi >>> 0)); // 6b9891: push esi
        R.m.w32(((R.esp + 0x28) | 0) >>> 0, 0xffffffff); // 6b9892: mov dword ptr [esp + 0x28], 0xffffffff
        R.call(0x9462bb, { n: 4, thisEcx: false, calleeClean: true }); // 6b989a: call 0x9462bb
        R.ecx = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 6b989f: mov ecx, dword ptr [esp + 0x10]
        R.edi = (R.pop()) | 0; // 6b98a3: pop edi
        R.esi = (R.pop()) | 0; // 6b98a4: pop esi
        R.ebx = (R.pop()) | 0; // 6b98a5: pop ebx
        /* fs */ // 6b98a6: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 6b98ad: add esp, 0x10
        return R.ret(0); // 6b98b0: ret 
      default: throw new Error(`f_6b97a0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
