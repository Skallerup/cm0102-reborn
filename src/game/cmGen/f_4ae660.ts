// 0x4ae660 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c94=1, 944c9f=0, 944cf1=1, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_4ae660(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x4ae660;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x4ae660:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 4ae660: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 4ae666: push ebx
        R.ebx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 4ae667: mov ebx, dword ptr [esp + 0x208]
        R.push((R.esi >>> 0)); // 4ae66e: push esi
        R.push((R.edi >>> 0)); // 4ae66f: push edi
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 4ae670: test ebx, ebx
        R.esi = ((R.ecx >>> 0)) | 0; // 4ae672: mov esi, ecx
        if (!R.zf) { pc = 0x4ae6a6; continue; } // 4ae674: jne 0x4ae6a6
        pc = 0x4ae676; continue;
      case 0x4ae676:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 4ae676: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4ae67a: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 4ae681: push eax
        R.push((R.ecx >>> 0)); // 4ae682: push ecx
        R.push((R.ebx >>> 0)); // 4ae683: push ebx
        R.push((R.ebx >>> 0)); // 4ae684: push ebx
        R.push(0x99ebd8); // 4ae685: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ae68a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae68f: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4ae692: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4ae696: lea eax, [esp + 0x10c]
        R.push(0x8b); // 4ae69d: push 0x8b
        R.push((R.edx >>> 0)); // 4ae6a2: push edx
        R.push((R.eax >>> 0)); // 4ae6a3: push eax
        pc = 0x4ae6ff; continue; // 4ae6a4: jmp 0x4ae6ff
      case 0x4ae6a6:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 4ae6a6: mov eax, dword ptr [esi]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 4ae6a8: test eax, eax
        if (R.zf) { pc = 0x4ae6b5; continue; } // 4ae6aa: je 0x4ae6b5
        pc = 0x4ae6ac; continue;
      case 0x4ae6ac:
        R.push((R.eax >>> 0)); // 4ae6ac: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4ae6ad: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae6b2: add esp, 4
        pc = 0x4ae6b5; continue;
      case 0x4ae6b5:
        R.edi = ((R.ebx >>> 0)) | 0; // 4ae6b5: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4ae6b7: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae6ba: xor eax, eax
        R.str('repne scasb'); // 4ae6bc: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4ae6be: not ecx
        R.push((R.ecx >>> 0)); // 4ae6c0: push ecx
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4ae6c1: call 0x944cf1
        R.edx = ((R.eax >>> 0)) | 0; // 4ae6c6: mov edx, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4ae6c8: add esp, 4
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 4ae6cb: test edx, edx
        R.m.w32(((R.esi) | 0) >>> 0, (R.edx >>> 0)); // 4ae6cd: mov dword ptr [esi], edx
        if (!R.zf) { pc = 0x4ae740; continue; } // 4ae6cf: jne 0x4ae740
        pc = 0x4ae6d1; continue;
      case 0x4ae6d1:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 4ae6d1: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 4ae6d8: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 4ae6dc: push ecx
        R.push((R.edx >>> 0)); // 4ae6dd: push edx
        R.push((R.eax >>> 0)); // 4ae6de: push eax
        R.push((R.eax >>> 0)); // 4ae6df: push eax
        R.push(0x99ebd8); // 4ae6e0: push 0x99ebd8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 4ae6e5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 4ae6ea: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 4ae6ed: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 4ae6f4: lea ecx, [esp + 0xc]
        R.push(0x97); // 4ae6f8: push 0x97
        R.push((R.eax >>> 0)); // 4ae6fd: push eax
        R.push((R.ecx >>> 0)); // 4ae6fe: push ecx
        pc = 0x4ae6ff; continue;
      case 0x4ae6ff:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 4ae6ff: call 0x90d130
        R.push((R.eax >>> 0)); // 4ae704: push eax
        R.push(0x9870e8); // 4ae705: push 0x9870e8
        R.push(0xae24d0); // 4ae70a: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 4ae70f: call 0x944c9f
        R.push(0x0); // 4ae714: push 0
        R.push(0xae24d0); // 4ae716: push 0xae24d0
        R.push(0x9870e0); // 4ae71b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 4ae720: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 4ae725: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 4ae728: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae732: xor eax, eax
        R.edi = (R.pop()) | 0; // 4ae734: pop edi
        R.esi = (R.pop()) | 0; // 4ae735: pop esi
        R.ebx = (R.pop()) | 0; // 4ae736: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ae737: add esp, 0x200
        return R.ret(1); // 4ae73d: ret 4
      case 0x4ae740:
        R.edi = ((R.ebx >>> 0)) | 0; // 4ae740: mov edi, ebx
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 4ae742: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4ae745: xor eax, eax
        R.str('repne scasb'); // 4ae747: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 4ae749: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 4ae74b: sub edi, ecx
        R.eax = ((R.ecx >>> 0)) | 0; // 4ae74d: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 4ae74f: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 4ae751: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 4ae753: shr ecx, 2
        R.str('rep movsd'); // 4ae756: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 4ae758: mov ecx, eax
        R.eax = (0x1) | 0; // 4ae75a: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 4ae75f: and ecx, 3
        R.str('rep movsb'); // 4ae762: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 4ae764: pop edi
        R.esi = (R.pop()) | 0; // 4ae765: pop esi
        R.ebx = (R.pop()) | 0; // 4ae766: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 4ae767: add esp, 0x200
        return R.ret(1); // 4ae76d: ret 4
      default: throw new Error(`f_4ae660: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
