// 0x5c87b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5c6740=4tc, 5e8290=9, 68d1b0=0t, 68d1f0=1tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5c87b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5c87b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5c87b0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5c87b0: sub esp, 0x200
        R.push((R.esi >>> 0)); // 5c87b6: push esi
        R.push((R.edi >>> 0)); // 5c87b7: push edi
        R.edi = (R.m.u32(((R.esp + 0x20c) | 0) >>> 0)) | 0; // 5c87b8: mov edi, dword ptr [esp + 0x20c]
        R.esi = ((R.ecx >>> 0)) | 0; // 5c87bf: mov esi, ecx
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5c87c1: test edi, edi
        if (R.zf) { pc = 0x5c8876; continue; } // 5c87c3: je 0x5c8876
        pc = 0x5c87c9; continue;
      case 0x5c87c9:
        R.eax = (R.m.u32(((R.esi + 0x34c8) | 0) >>> 0)) | 0; // 5c87c9: mov eax, dword ptr [esi + 0x34c8]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c87cf: test eax, eax
        if (R.zf) { pc = 0x5c8876; continue; } // 5c87d1: je 0x5c8876
        pc = 0x5c87d7; continue;
      case 0x5c87d7:
        R.eax = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c87d7: mov eax, dword ptr [esi + 0x34d4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c87dd: test eax, eax
        if (R.zf) { pc = 0x5c882d; continue; } // 5c87df: je 0x5c882d
        pc = 0x5c87e1; continue;
      case 0x5c87e1:
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c87e1: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c87e4: mov dword ptr [eax + 0xa], ecx
        R.ecx = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c87e7: mov ecx, dword ptr [esi + 0x34d4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c87ed: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c87f2: test eax, eax
        if (R.zf) { pc = 0x5c8821; continue; } // 5c87f4: je 0x5c8821
        pc = 0x5c87f6; continue;
      case 0x5c87f6:
        R.sub((R.edi >>> 0), R.m.u32(((R.eax) | 0) >>> 0), 32); // 5c87f6: cmp edi, dword ptr [eax]
        if (!R.zf) { pc = 0x5c8812; continue; } // 5c87f8: jne 0x5c8812
        pc = 0x5c87fa; continue;
      case 0x5c87fa:
        R.ecx = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c87fa: mov ecx, dword ptr [esi + 0x34d4]
        R.push((R.eax >>> 0)); // 5c8800: push eax
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c8801: call 0x68d1f0
        R.eax = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c8806: mov eax, dword ptr [esi + 0x34d4]
        R.edx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c880c: mov edx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.edx >>> 0)); // 5c880f: mov dword ptr [eax + 0xa], edx
        pc = 0x5c8812; continue;
      case 0x5c8812:
        R.ecx = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c8812: mov ecx, dword ptr [esi + 0x34d4]
        R.call(0x68d1b0, { n: 0, thisEcx: true, calleeClean: false }); // 5c8818: call 0x68d1b0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c881d: test eax, eax
        if (!R.zf) { pc = 0x5c87f6; continue; } // 5c881f: jne 0x5c87f6
        pc = 0x5c8821; continue;
      case 0x5c8821:
        R.eax = (R.m.u32(((R.esi + 0x34d4) | 0) >>> 0)) | 0; // 5c8821: mov eax, dword ptr [esi + 0x34d4]
        R.ecx = (R.m.u32(((R.eax + 0x2) | 0) >>> 0)) | 0; // 5c8827: mov ecx, dword ptr [eax + 2]
        R.m.w32(((R.eax + 0xa) | 0) >>> 0, (R.ecx >>> 0)); // 5c882a: mov dword ptr [eax + 0xa], ecx
        pc = 0x5c882d; continue;
      case 0x5c882d:
        R.eax = (R.m.u32(((R.esp + 0x210) | 0) >>> 0)) | 0; // 5c882d: mov eax, dword ptr [esp + 0x210]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8834: test eax, eax
        if (R.zf) { pc = 0x5c885f; continue; } // 5c8836: je 0x5c885f
        pc = 0x5c8838; continue;
      case 0x5c8838:
        R.edx = (R.m.u32(((R.edi + 0x10) | 0) >>> 0)) | 0; // 5c8838: mov edx, dword ptr [edi + 0x10]
        R.eax = ((R.eax & 0xffff0000) | (((R.m.u16(((R.edi + 0x2) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c883b: mov ax, word ptr [edi + 2]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.edi) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5c883f: mov cx, word ptr [edi]
        R.push((R.edx >>> 0)); // 5c8842: push edx
        R.edx = (R.m.u32(((R.edi + 0x14) | 0) >>> 0)) | 0; // 5c8843: mov edx, dword ptr [edi + 0x14]
        R.push((R.edx >>> 0)); // 5c8846: push edx
        R.push((R.eax >>> 0)); // 5c8847: push eax
        R.push((R.ecx >>> 0)); // 5c8848: push ecx
        R.ecx = ((R.esi >>> 0)) | 0; // 5c8849: mov ecx, esi
        R.call(0x5c6740, { n: 4, thisEcx: true, calleeClean: true }); // 5c884b: call 0x5c6740
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5c8850: test eax, eax
        if (R.zf) { pc = 0x5c885f; continue; } // 5c8852: je 0x5c885f
        pc = 0x5c8854; continue;
      case 0x5c8854:
        R.m.w32(((R.eax + 0x10) | 0) >>> 0, 0x0); // 5c8854: mov dword ptr [eax + 0x10], 0
        R.m.w8(((R.eax + 0x18) | 0) >>> 0, 0x0); // 5c885b: mov byte ptr [eax + 0x18], 0
        pc = 0x5c885f; continue;
      case 0x5c885f:
        R.ecx = (R.m.u32(((R.esi + 0x34c8) | 0) >>> 0)) | 0; // 5c885f: mov ecx, dword ptr [esi + 0x34c8]
        R.push((R.edi >>> 0)); // 5c8865: push edi
        R.call(0x68d1f0, { n: 1, thisEcx: true, calleeClean: true }); // 5c8866: call 0x68d1f0
        R.edi = (R.pop()) | 0; // 5c886b: pop edi
        R.esi = (R.pop()) | 0; // 5c886c: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5c886d: add esp, 0x200
        return R.ret(2); // 5c8873: ret 8
      case 0x5c8876:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 5c8876: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5c887a: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 5c8881: push eax
        R.push((R.ecx >>> 0)); // 5c8882: push ecx
        R.push(0x0); // 5c8883: push 0
        R.push(0x0); // 5c8885: push 0
        R.push(0x9cd0a0); // 5c8887: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5c888c: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5c8891: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5c8894: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5c8898: lea eax, [esp + 0x108]
        R.push(0x1165); // 5c889f: push 0x1165
        R.push((R.edx >>> 0)); // 5c88a4: push edx
        R.push((R.eax >>> 0)); // 5c88a5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5c88a6: call 0x90d130
        R.push((R.eax >>> 0)); // 5c88ab: push eax
        R.push(0x9870e8); // 5c88ac: push 0x9870e8
        R.push(0xae24d0); // 5c88b1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5c88b6: call 0x944c9f
        R.push(0x0); // 5c88bb: push 0
        R.push(0xae24d0); // 5c88bd: push 0xae24d0
        R.push(0x9870e0); // 5c88c2: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5c88c7: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5c88cc: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5c88cf: mov dword ptr [0xb67a34], 0
        R.edi = (R.pop()) | 0; // 5c88d9: pop edi
        R.esi = (R.pop()) | 0; // 5c88da: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5c88db: add esp, 0x200
        return R.ret(2); // 5c88e1: ret 8
      default: throw new Error(`f_5c87b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
