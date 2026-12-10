// 0x7aee80 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53e990=5, 5e8290=9, 68d1f0=1tc, 90d130=0, 944c94=1, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7aee80(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7aee80;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7aee80:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7aee80: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 7aee86: push ebx
        R.push((R.ebp >>> 0)); // 7aee87: push ebp
        R.push((R.esi >>> 0)); // 7aee88: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7aee89: mov esi, ecx
        R.ebp = (R.logic((R.ebp >>> 0) ^ (R.ebp >>> 0), 32)) | 0; // 7aee8b: xor ebp, ebp
        R.sub(R.m.u8(((R.esi + 0xa) | 0) >>> 0), 0x4, 8); // 7aee8d: cmp byte ptr [esi + 0xa], 4
        if (!R.zf) { pc = 0x7aef5d; continue; } // 7aee91: jne 0x7aef5d
        pc = 0x7aee97; continue;
      case 0x7aee97:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7aee97: mov eax, dword ptr [esi + 0x180]
        R.ebx = (R.logic((R.ebx >>> 0) | 0xffffffff, 32)) | 0; // 7aee9d: or ebx, 0xffffffff
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 7aeea0: cmp eax, ebx
        if (R.cLE) { pc = 0x7aef5d; continue; } // 7aeea2: jle 0x7aef5d
        pc = 0x7aeea8; continue;
      case 0x7aeea8:
        R.edx = (R.m.u32(((R.esi + 0x17c) | 0) >>> 0)) | 0; // 7aeea8: mov edx, dword ptr [esi + 0x17c]
        R.ecx = (((R.esi + 0x184) | 0)) | 0; // 7aeeae: lea ecx, [esi + 0x184]
        R.push((R.ecx >>> 0)); // 7aeeb4: push ecx
        R.ecx = (R.m.u32(((R.esi + 0x178) | 0) >>> 0)) | 0; // 7aeeb5: mov ecx, dword ptr [esi + 0x178]
        R.push((R.edx >>> 0)); // 7aeebb: push edx
        R.edx = (R.m.u32(((R.esi + 0x174) | 0) >>> 0)) | 0; // 7aeebc: mov edx, dword ptr [esi + 0x174]
        R.push((R.ecx >>> 0)); // 7aeec2: push ecx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 7aeec3: lea ecx, [eax + eax*4]
        R.push((R.edx >>> 0)); // 7aeec6: push edx
        R.eax = (((R.eax + R.ecx * 2) | 0)) | 0; // 7aeec7: lea eax, [eax + ecx*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7aeeca: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7aeecd: mov eax, dword ptr [0xae23bc]
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 7aeed2: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 7aeed5: push ecx
        R.call(0x53e990, { n: 5, thisEcx: false, calleeClean: false }); // 7aeed6: call 0x53e990
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7aeedb: add esp, 0x14
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7aeede: test eax, eax
        if (R.zf) { pc = 0x7aef5d; continue; } // 7aeee0: je 0x7aef5d
        pc = 0x7aeee2; continue;
      case 0x7aeee2:
        R.eax = (R.m.u32(((R.esi + 0x180) | 0) >>> 0)) | 0; // 7aeee2: mov eax, dword ptr [esi + 0x180]
        R.ecx = (R.m.u32(((0xae23bc) | 0) >>> 0)) | 0; // 7aeee8: mov ecx, dword ptr [0xae23bc]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 7aeeee: lea edx, [eax + eax*4]
        R.eax = (((R.eax + R.edx * 2) | 0)) | 0; // 7aeef1: lea eax, [eax + edx*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 7aeef4: lea eax, [eax + eax*4]
        R.eax = (((R.ecx + R.eax * 2) | 0)) | 0; // 7aeef7: lea eax, [ecx + eax*2]
        R.sub((R.eax >>> 0), (R.ebp >>> 0), 32); // 7aeefa: cmp eax, ebp
        if (R.zf) { pc = 0x7aef5d; continue; } // 7aeefc: je 0x7aef5d
        pc = 0x7aeefe; continue;
      case 0x7aeefe:
        R.push((R.edi >>> 0)); // 7aeefe: push edi
        R.edi = (R.m.u32(((R.esi + 0x170) | 0) >>> 0)) | 0; // 7aeeff: mov edi, dword ptr [esi + 0x170]
        R.sub((R.edi >>> 0), (R.ebp >>> 0), 32); // 7aef05: cmp edi, ebp
        R.m.w32(((R.esi + 0x190) | 0) >>> 0, (R.ebx >>> 0)); // 7aef07: mov dword ptr [esi + 0x190], ebx
        if (R.zf) { pc = 0x7aef29; continue; } // 7aef0d: je 0x7aef29
        pc = 0x7aef0f; continue;
      case 0x7aef0f:
        R.push((R.edi >>> 0)); // 7aef0f: push edi
        R.ecx = (0xb74438) | 0; // 7aef10: mov ecx, 0xb74438
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 7aef15: call 0x68d1f0
        R.push((R.edi >>> 0)); // 7aef1a: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 7aef1b: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 7aef20: add esp, 4
        R.m.w32(((R.esi + 0x170) | 0) >>> 0, (R.ebp >>> 0)); // 7aef23: mov dword ptr [esi + 0x170], ebp
        pc = 0x7aef29; continue;
      case 0x7aef29:
        R.m.w32(((R.esi + 0x18c) | 0) >>> 0, (R.ebx >>> 0)); // 7aef29: mov dword ptr [esi + 0x18c], ebx
        R.m.w8(((R.esi + 0x194) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7aef2f: mov byte ptr [esi + 0x194], bl
        R.m.w32(((R.esi + 0x195) | 0) >>> 0, (R.ebx >>> 0)); // 7aef35: mov dword ptr [esi + 0x195], ebx
        R.m.w32(((R.esi + 0x199) | 0) >>> 0, (R.ebp >>> 0)); // 7aef3b: mov dword ptr [esi + 0x199], ebp
        R.m.w32(((R.esi + 0x19d) | 0) >>> 0, (R.ebp >>> 0)); // 7aef41: mov dword ptr [esi + 0x19d], ebp
        R.m.w32(((R.esi + 0x1a1) | 0) >>> 0, (R.ebx >>> 0)); // 7aef47: mov dword ptr [esi + 0x1a1], ebx
        R.edi = (R.pop()) | 0; // 7aef4d: pop edi
        R.esi = (R.pop()) | 0; // 7aef4e: pop esi
        R.ebp = (R.pop()) | 0; // 7aef4f: pop ebp
        R.eax = (0x1) | 0; // 7aef50: mov eax, 1
        R.ebx = (R.pop()) | 0; // 7aef55: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7aef56: add esp, 0x200
        return R.ret(0); // 7aef5c: ret 
      case 0x7aef5d:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 7aef5d: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 7aef61: lea eax, [esp + 0x10c]
        R.push((R.edx >>> 0)); // 7aef68: push edx
        R.push((R.eax >>> 0)); // 7aef69: push eax
        R.push((R.ebp >>> 0)); // 7aef6a: push ebp
        R.push((R.ebp >>> 0)); // 7aef6b: push ebp
        R.push(0xa701b0); // 7aef6c: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7aef71: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7aef76: add esp, 0x14
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 7aef79: lea ecx, [esp + 0xc]
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 7aef7d: lea edx, [esp + 0x10c]
        R.push(0x237); // 7aef84: push 0x237
        R.push((R.ecx >>> 0)); // 7aef89: push ecx
        R.push((R.edx >>> 0)); // 7aef8a: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7aef8b: call 0x90d130
        R.push((R.eax >>> 0)); // 7aef90: push eax
        R.push(0x9870e8); // 7aef91: push 0x9870e8
        R.push(0xae24d0); // 7aef96: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7aef9b: call 0x944c9f
        R.push((R.ebp >>> 0)); // 7aefa0: push ebp
        R.push(0xae24d0); // 7aefa1: push 0xae24d0
        R.push(0x9870e0); // 7aefa6: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7aefab: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7aefb0: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebp >>> 0)); // 7aefb3: mov dword ptr [0xb67a34], ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7aefb9: xor eax, eax
        R.esi = (R.pop()) | 0; // 7aefbb: pop esi
        R.ebp = (R.pop()) | 0; // 7aefbc: pop ebp
        R.ebx = (R.pop()) | 0; // 7aefbd: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7aefbe: add esp, 0x200
        return R.ret(0); // 7aefc4: ret 
      default: throw new Error(`f_7aee80: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
