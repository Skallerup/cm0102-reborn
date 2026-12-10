// 0x7861e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 785d40=3tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7861e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7861e0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7861e0:
        R.edx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7861e0: mov edx, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7861e4: sub esp, 0x200
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 7861ea: test edx, edx
        if (!R.zf) { pc = 0x78621e; continue; } // 7861ec: jne 0x78621e
        pc = 0x7861ee; continue;
      case 0x7861ee:
        R.eax = (((R.esp) | 0)) | 0; // 7861ee: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7861f2: lea ecx, [esp + 0x100]
        R.push((R.eax >>> 0)); // 7861f9: push eax
        R.push((R.ecx >>> 0)); // 7861fa: push ecx
        R.push((R.edx >>> 0)); // 7861fb: push edx
        R.push((R.edx >>> 0)); // 7861fc: push edx
        R.push(0xa693ec); // 7861fd: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 786202: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786207: add esp, 0x14
        R.edx = (((R.esp) | 0)) | 0; // 78620a: lea edx, [esp]
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 78620e: lea eax, [esp + 0x100]
        R.push(0x2026); // 786215: push 0x2026
        R.push((R.edx >>> 0)); // 78621a: push edx
        R.push((R.eax >>> 0)); // 78621b: push eax
        pc = 0x786257; continue; // 78621c: jmp 0x786257
      case 0x78621e:
        R.eax = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 78621e: mov eax, dword ptr [esp + 0x208]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 786225: test eax, eax
        if (!R.zf) { pc = 0x786295; continue; } // 786227: jne 0x786295
        pc = 0x786229; continue;
      case 0x786229:
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 786229: lea ecx, [esp + 0x100]
        R.edx = (((R.esp) | 0)) | 0; // 786230: lea edx, [esp]
        R.push((R.ecx >>> 0)); // 786234: push ecx
        R.push((R.edx >>> 0)); // 786235: push edx
        R.push((R.eax >>> 0)); // 786236: push eax
        R.push((R.eax >>> 0)); // 786237: push eax
        R.push(0xa693ec); // 786238: push 0xa693ec
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 78623d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 786242: add esp, 0x14
        R.eax = (((R.esp + 0x100) | 0)) | 0; // 786245: lea eax, [esp + 0x100]
        R.ecx = (((R.esp) | 0)) | 0; // 78624c: lea ecx, [esp]
        R.push(0x202e); // 786250: push 0x202e
        R.push((R.eax >>> 0)); // 786255: push eax
        R.push((R.ecx >>> 0)); // 786256: push ecx
        pc = 0x786257; continue;
      case 0x786257:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 786257: call 0x90d130
        R.push((R.eax >>> 0)); // 78625c: push eax
        R.push(0x9870e8); // 78625d: push 0x9870e8
        R.push(0xae24d0); // 786262: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 786267: call 0x944c9f
        R.push(0x0); // 78626c: push 0
        R.push(0xae24d0); // 78626e: push 0xae24d0
        R.push(0x9870e0); // 786273: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 786278: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 78627d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 786280: mov dword ptr [0xb67a34], 0
        pc = 0x78628a; continue;
      case 0x78628a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 78628a: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 78628c: add esp, 0x200
        return R.ret(2); // 786292: ret 8
      case 0x786295:
        R.eax = (R.m.u32(((R.eax + 0xcf) | 0) >>> 0)) | 0; // 786295: mov eax, dword ptr [eax + 0xcf]
        R.m.w8(((R.edx + 0xde) | 0) >>> 0, 0x0); // 78629b: mov byte ptr [edx + 0xde], 0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7862a2: test eax, eax
        if (R.zf) { pc = 0x78628a; continue; } // 7862a4: je 0x78628a
        pc = 0x7862a6; continue;
      case 0x7862a6:
        R.push((R.esi >>> 0)); // 7862a6: push esi
        R.esi = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 7862a7: mov esi, dword ptr [0xae2364]
        R.push((R.edi >>> 0)); // 7862ad: push edi
        R.edi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7862ae: mov edi, dword ptr [eax]
        R.esi = (R.add((R.esi >>> 0), 0xfffffff0, 32)) | 0; // 7862b0: add esi, -0x10
        R.sub((R.edi >>> 0), (R.esi >>> 0), 32); // 7862b3: cmp edi, esi
        R.edi = (R.pop()) | 0; // 7862b5: pop edi
        R.esi = (R.pop()) | 0; // 7862b6: pop esi
        if (R.cL) { pc = 0x78628a; continue; } // 7862b7: jl 0x78628a
        pc = 0x7862b9; continue;
      case 0x7862b9:
        R.push(0x0); // 7862b9: push 0
        R.push((R.eax >>> 0)); // 7862bb: push eax
        R.push((R.edx >>> 0)); // 7862bc: push edx
        R.call(0x785d40, { n: 3, thisEcx: true, calleeClean: true }); // 7862bd: call 0x785d40
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7862c2: add esp, 0x200
        return R.ret(2); // 7862c8: ret 8
      default: throw new Error(`f_7861e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
