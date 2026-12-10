// 0x93e7d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 936840=1, 93c5e0=1, 944180=2, 9445d0=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_93e7d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x93e7d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x93e7d0:
        R.push((R.ebx >>> 0)); // 93e7d0: push ebx
        R.push((R.esi >>> 0)); // 93e7d1: push esi
        R.esi = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 93e7d2: mov esi, dword ptr [esp + 0xc]
        R.push((R.edi >>> 0)); // 93e7d6: push edi
        R.eax = (R.m.u32(((R.esi + 0xc8) | 0) >>> 0)) | 0; // 93e7d7: mov eax, dword ptr [esi + 0xc8]
        R.push((R.eax >>> 0)); // 93e7dd: push eax
        R.call(0x93c5e0, { n: 1, thisEcx: false, calleeClean: false }); // 93e7de: call 0x93c5e0
        R.ebx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 93e7e3: mov ebx, dword ptr [esp + 0x18]
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 93e7e7: xor edi, edi
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e7e9: add esp, 4
        R.sub((R.ebx >>> 0), (R.edi >>> 0), 32); // 93e7ec: cmp ebx, edi
        R.m.w32(((R.esi + 0xc8) | 0) >>> 0, (R.edi >>> 0)); // 93e7ee: mov dword ptr [esi + 0xc8], edi
        if (R.cLE) { pc = 0x93e8b2; continue; } // 93e7f4: jle 0x93e8b2
        pc = 0x93e7fa; continue;
      case 0x93e7fa:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e7fa: mov eax, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi + 0xda) | 0) >>> 0)) | 0; // 93e7fd: mov ecx, dword ptr [esi + 0xda]
        R.sub((R.ecx >>> 0), R.m.u32(((R.eax + 0x64) | 0) >>> 0), 32); // 93e803: cmp ecx, dword ptr [eax + 0x64]
        if (!R.zf) { pc = 0x93e814; continue; } // 93e806: jne 0x93e814
        pc = 0x93e808; continue;
      case 0x93e808:
        R.m.w32(((R.eax + 0x94) | 0) >>> 0, 0x1); // 93e808: mov dword ptr [eax + 0x94], 1
        pc = 0x93e81e; continue; // 93e812: jmp 0x93e81e
      case 0x93e814:
        R.push((R.ecx >>> 0)); // 93e814: push ecx
        R.push((R.eax >>> 0)); // 93e815: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93e816: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e81b: add esp, 8
        pc = 0x93e81e; continue;
      case 0x93e81e:
        R.sub((R.ebx >>> 0), 0x63, 32); // 93e81e: cmp ebx, 0x63
        R.m.w32(((R.esi + 0xda) | 0) >>> 0, (R.edi >>> 0)); // 93e821: mov dword ptr [esi + 0xda], edi
        if (R.cLE) { pc = 0x93e85b; continue; } // 93e827: jle 0x93e85b
        pc = 0x93e829; continue;
      case 0x93e829:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e829: mov eax, dword ptr [esi + 4]
        R.sub(R.m.u32(((R.eax + 0x7c) | 0) >>> 0), 0x100, 32); // 93e82c: cmp dword ptr [eax + 0x7c], 0x100
        if (R.cBE) { pc = 0x93e85b; continue; } // 93e833: jbe 0x93e85b
        pc = 0x93e835; continue;
      case 0x93e835:
        R.ecx = (R.m.u32(((R.eax + 0x64) | 0) >>> 0)) | 0; // 93e835: mov ecx, dword ptr [eax + 0x64]
        R.push((R.ecx >>> 0)); // 93e838: push ecx
        R.push((R.eax >>> 0)); // 93e839: push eax
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93e83a: call 0x9445d0
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e83f: mov edx, dword ptr [esi + 4]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e842: add esp, 8
        R.m.w32(((R.edx + 0x64) | 0) >>> 0, (R.edi >>> 0)); // 93e845: mov dword ptr [edx + 0x64], edi
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e848: mov eax, dword ptr [esi + 4]
        R.m.w32(((R.eax + 0x7c) | 0) >>> 0, (R.edi >>> 0)); // 93e84b: mov dword ptr [eax + 0x7c], edi
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e84e: mov ecx, dword ptr [esi + 4]
        R.m.w32(((R.ecx + 0x94) | 0) >>> 0, 0x1); // 93e851: mov dword ptr [ecx + 0x94], 1
        pc = 0x93e85b; continue;
      case 0x93e85b:
        R.eax = (R.m.u32(((R.esi + 0xde) | 0) >>> 0)) | 0; // 93e85b: mov eax, dword ptr [esi + 0xde]
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e861: cmp eax, edi
        if (R.zf) { pc = 0x93e878; continue; } // 93e863: je 0x93e878
        pc = 0x93e865; continue;
      case 0x93e865:
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e865: mov edx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 93e868: push eax
        R.push((R.edx >>> 0)); // 93e869: push edx
        R.call(0x9445d0, { n: 2, thisEcx: false, calleeClean: false }); // 93e86a: call 0x9445d0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e86f: add esp, 8
        R.m.w32(((R.esi + 0xde) | 0) >>> 0, (R.edi >>> 0)); // 93e872: mov dword ptr [esi + 0xde], edi
        pc = 0x93e878; continue;
      case 0x93e878:
        R.sub((R.ebx >>> 0), 0x1, 32); // 93e878: cmp ebx, 1
        if (R.cLE) { pc = 0x93e8b2; continue; } // 93e87b: jle 0x93e8b2
        pc = 0x93e87d; continue;
      case 0x93e87d:
        R.eax = (R.m.u32(((R.esi + 0x13d) | 0) >>> 0)) | 0; // 93e87d: mov eax, dword ptr [esi + 0x13d]
        R.push((R.eax >>> 0)); // 93e883: push eax
        R.call(0x936840, { n: 1, thisEcx: false, calleeClean: false }); // 93e884: call 0x936840
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 93e889: add esp, 4
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 93e88c: or ecx, 0xffffffff
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 93e88f: cmp eax, edi
        R.m.w32(((R.esi + 0x13d) | 0) >>> 0, (R.edi >>> 0)); // 93e891: mov dword ptr [esi + 0x13d], edi
        R.m.w32(((R.esi + 0x12a) | 0) >>> 0, (R.ecx >>> 0)); // 93e897: mov dword ptr [esi + 0x12a], ecx
        R.m.w32(((R.esi + 0x126) | 0) >>> 0, (R.ecx >>> 0)); // 93e89d: mov dword ptr [esi + 0x126], ecx
        if (R.zf) { pc = 0x93e8b2; continue; } // 93e8a3: je 0x93e8b2
        pc = 0x93e8a5; continue;
      case 0x93e8a5:
        R.ecx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 93e8a5: mov ecx, dword ptr [esi + 4]
        R.push((R.eax >>> 0)); // 93e8a8: push eax
        R.push((R.ecx >>> 0)); // 93e8a9: push ecx
        R.call(0x944180, { n: 2, thisEcx: false, calleeClean: false }); // 93e8aa: call 0x944180
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 93e8af: add esp, 8
        pc = 0x93e8b2; continue;
      case 0x93e8b2:
        R.edi = (R.pop()) | 0; // 93e8b2: pop edi
        R.esi = (R.pop()) | 0; // 93e8b3: pop esi
        R.ebx = (R.pop()) | 0; // 93e8b4: pop ebx
        return R.ret(0); // 93e8b5: ret 
      default: throw new Error(`f_93e7d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
