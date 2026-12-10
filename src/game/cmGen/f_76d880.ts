// 0x76d880 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 456740=2tc, 53b4f0=1, 896c60=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_76d880(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x76d880;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x76d880:
        R.push((R.ecx >>> 0)); // 76d880: push ecx
        R.push((R.esi >>> 0)); // 76d881: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 76d882: mov esi, dword ptr [esp + 0xc]
        R.m.w32(((R.esp + 0x4) | 0) >>> 0, (R.ecx >>> 0)); // 76d886: mov dword ptr [esp + 4], ecx
        R.ecx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 76d88a: mov ecx, dword ptr [ecx + 4]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d88d: mov eax, dword ptr [esi]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76d88f: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76d892: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76d895: lea eax, [eax + eax*4]
        R.edx = (R.m.u32(((R.ecx + R.eax * 2 + 0x66) | 0) >>> 0)) | 0; // 76d898: mov edx, dword ptr [ecx + eax*2 + 0x66]
        R.push((R.edx >>> 0)); // 76d89c: push edx
        R.eax = (R.m.u32(((R.ecx + R.eax * 2 + 0x62) | 0) >>> 0)) | 0; // 76d89d: mov eax, dword ptr [ecx + eax*2 + 0x62]
        R.ecx = (0xae2c90) | 0; // 76d8a1: mov ecx, 0xae2c90
        R.push((R.eax >>> 0)); // 76d8a6: push eax
        R.call(0x456740, { n: 2, thisEcx: true, calleeClean: true }); // 76d8a7: call 0x456740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 76d8ac: test eax, eax
        if (R.zf) { pc = 0x76d938; continue; } // 76d8ae: je 0x76d938
        pc = 0x76d8b4; continue;
      case 0x76d8b4:
        R.push((R.ebx >>> 0)); // 76d8b4: push ebx
        R.push((R.ebp >>> 0)); // 76d8b5: push ebp
        R.push((R.edi >>> 0)); // 76d8b6: push edi
        R.push((R.esi >>> 0)); // 76d8b7: push esi
        R.call(0x53b4f0, { n: 1, thisEcx: false, calleeClean: false }); // 76d8b8: call 0x53b4f0
        R.edi = ((R.eax >>> 0)) | 0; // 76d8bd: mov edi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 76d8bf: add esp, 4
        R.ebp = (0x32) | 0; // 76d8c2: mov ebp, 0x32
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 76d8c7: xor ebx, ebx
        R.esi = (((R.edi + 0xd7) | 0)) | 0; // 76d8c9: lea esi, [edi + 0xd7]
        pc = 0x76d8cf; continue;
      case 0x76d8cf:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d8cf: mov eax, dword ptr [esi]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 76d8d1: cmp eax, ebx
        if (R.zf) { pc = 0x76d915; continue; } // 76d8d3: je 0x76d915
        pc = 0x76d8d5; continue;
      case 0x76d8d5:
        R.sub(R.m.u8(((R.eax + 0x18) | 0) >>> 0), 0x15, 8); // 76d8d5: cmp byte ptr [eax + 0x18], 0x15
        if (R.cLE) { pc = 0x76d915; continue; } // 76d8d9: jle 0x76d915
        pc = 0x76d8db; continue;
      case 0x76d8db:
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d8db: mov ecx, dword ptr [0xde1d08]
        R.push(0x1); // 76d8e1: push 1
        R.push(0x1); // 76d8e3: push 1
        R.push((R.eax >>> 0)); // 76d8e5: push eax
        R.push((R.edi >>> 0)); // 76d8e6: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76d8e7: call 0x896c60
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d8ec: mov ecx, dword ptr [esi]
        R.push(0x1); // 76d8ee: push 1
        R.push((R.ebx >>> 0)); // 76d8f0: push ebx
        R.push((R.ecx >>> 0)); // 76d8f1: push ecx
        R.ecx = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 76d8f2: mov ecx, dword ptr [0xde1d08]
        R.push((R.edi >>> 0)); // 76d8f8: push edi
        R.call(0x896c60, { n: 4, thisEcx: true, calleeClean: true }); // 76d8f9: call 0x896c60
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d8fe: mov edx, dword ptr [esi]
        R.m.w32(((R.edx + 0x24) | 0) >>> 0, (R.ebx >>> 0)); // 76d900: mov dword ptr [edx + 0x24], ebx
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d903: mov eax, dword ptr [esi]
        R.m.w8(((R.eax + 0x28) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76d905: mov byte ptr [eax + 0x28], bl
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 76d908: mov eax, dword ptr [esi]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.eax + 0x5e) | 0) >>> 0)) & 0xff) << 0)) | 0; // 76d90a: mov cl, byte ptr [eax + 0x5e]
        R.ecx = ((R.ecx & 0xffffff00) | (((R.logic(((R.ecx >>> 0) & 0xff) & 0x3, 8)) & 0xff) << 0)) | 0; // 76d90d: and cl, 3
        R.m.w8(((R.eax + 0x5e) | 0) >>> 0, ((R.ecx >>> 0) & 0xff)); // 76d910: mov byte ptr [eax + 0x5e], cl
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 76d913: mov dword ptr [esi], ebx
        pc = 0x76d915; continue;
      case 0x76d915:
        R.esi = (R.add((R.esi >>> 0), 0x4, 32)) | 0; // 76d915: add esi, 4
        R.ebp = (R.incdec((R.ebp >>> 0), -1, 32)) | 0; // 76d918: dec ebp
        if (!R.zf) { pc = 0x76d8cf; continue; } // 76d919: jne 0x76d8cf
        pc = 0x76d91b; continue;
      case 0x76d91b:
        R.ecx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 76d91b: mov ecx, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 76d91f: pop edi
        R.ebp = (R.pop()) | 0; // 76d920: pop ebp
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 76d921: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 76d923: mov ecx, dword ptr [esp + 8]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 76d927: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 76d92a: lea eax, [eax + edx*2]
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 76d92d: mov edx, dword ptr [ecx + 4]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 76d930: lea eax, [eax + eax*4]
        R.m.w8(((R.edx + R.eax * 2 + 0x6b) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 76d933: mov byte ptr [edx + eax*2 + 0x6b], bl
        R.ebx = (R.pop()) | 0; // 76d937: pop ebx
        pc = 0x76d938; continue;
      case 0x76d938:
        R.esi = (R.pop()) | 0; // 76d938: pop esi
        R.ecx = (R.pop()) | 0; // 76d939: pop ecx
        return R.ret(1); // 76d93a: ret 4
      default: throw new Error(`f_76d880: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
