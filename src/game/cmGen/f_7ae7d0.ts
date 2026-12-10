// 0x7ae7d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 5fde40=1c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ae7d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ae7d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x7ae7d0:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 7ae7d0: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7ae7d4: sub esp, 0x200
        R.push((R.esi >>> 0)); // 7ae7da: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 7ae7db: mov esi, ecx
        R.ecx = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 7ae7dd: mov ecx, dword ptr [0xb63c98]
        R.push((R.eax >>> 0)); // 7ae7e3: push eax
        R.call(0x5fde40, { n: 1, thisEcx: false, calleeClean: true }); // 7ae7e4: call 0x5fde40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ae7e9: test eax, eax
        if (R.zf) { pc = 0x7ae828; continue; } // 7ae7eb: je 0x7ae828
        pc = 0x7ae7ed; continue;
      case 0x7ae7ed:
        R.sub(R.m.u8(((R.eax) | 0) >>> 0), 0x0, 8); // 7ae7ed: cmp byte ptr [eax], 0
        if (R.zf) { pc = 0x7ae828; continue; } // 7ae7f0: je 0x7ae828
        pc = 0x7ae7f2; continue;
      case 0x7ae7f2:
        R.push((R.edi >>> 0)); // 7ae7f2: push edi
        R.edi = ((R.eax >>> 0)) | 0; // 7ae7f3: mov edi, eax
        R.ecx = (R.logic((R.ecx >>> 0) | 0xffffffff, 32)) | 0; // 7ae7f5: or ecx, 0xffffffff
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ae7f8: xor eax, eax
        R.str('repne scasb'); // 7ae7fa: repne scasb al, byte ptr es:[edi]
        R.ecx = (~(R.ecx >>> 0)) | 0; // 7ae7fc: not ecx
        R.edi = (R.sub((R.edi >>> 0), (R.ecx >>> 0), 32)) | 0; // 7ae7fe: sub edi, ecx
        R.edx = (((R.esi + 0x139) | 0)) | 0; // 7ae800: lea edx, [esi + 0x139]
        R.eax = ((R.ecx >>> 0)) | 0; // 7ae806: mov eax, ecx
        R.esi = ((R.edi >>> 0)) | 0; // 7ae808: mov esi, edi
        R.edi = ((R.edx >>> 0)) | 0; // 7ae80a: mov edi, edx
        R.ecx = (R.shr((R.ecx >>> 0), 0x2, 32)) | 0; // 7ae80c: shr ecx, 2
        R.str('rep movsd'); // 7ae80f: rep movsd dword ptr es:[edi], dword ptr [esi]
        R.ecx = ((R.eax >>> 0)) | 0; // 7ae811: mov ecx, eax
        R.eax = (0x1) | 0; // 7ae813: mov eax, 1
        R.ecx = (R.logic((R.ecx >>> 0) & 0x3, 32)) | 0; // 7ae818: and ecx, 3
        R.str('rep movsb'); // 7ae81b: rep movsb byte ptr es:[edi], byte ptr [esi]
        R.edi = (R.pop()) | 0; // 7ae81d: pop edi
        R.esi = (R.pop()) | 0; // 7ae81e: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae81f: add esp, 0x200
        return R.ret(1); // 7ae825: ret 4
      case 0x7ae828:
        R.ecx = (((R.esp + 0x4) | 0)) | 0; // 7ae828: lea ecx, [esp + 4]
        R.edx = (((R.esp + 0x104) | 0)) | 0; // 7ae82c: lea edx, [esp + 0x104]
        R.push((R.ecx >>> 0)); // 7ae833: push ecx
        R.push((R.edx >>> 0)); // 7ae834: push edx
        R.push(0x0); // 7ae835: push 0
        R.push(0x0); // 7ae837: push 0
        R.push(0xa701b0); // 7ae839: push 0xa701b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7ae83e: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ae843: add esp, 0x14
        R.eax = (((R.esp + 0x4) | 0)) | 0; // 7ae846: lea eax, [esp + 4]
        R.ecx = (((R.esp + 0x104) | 0)) | 0; // 7ae84a: lea ecx, [esp + 0x104]
        R.push(0x131); // 7ae851: push 0x131
        R.push((R.eax >>> 0)); // 7ae856: push eax
        R.push((R.ecx >>> 0)); // 7ae857: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7ae858: call 0x90d130
        R.push((R.eax >>> 0)); // 7ae85d: push eax
        R.push(0x9870e8); // 7ae85e: push 0x9870e8
        R.push(0xae24d0); // 7ae863: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7ae868: call 0x944c9f
        R.push(0x0); // 7ae86d: push 0
        R.push(0xae24d0); // 7ae86f: push 0xae24d0
        R.push(0x9870e0); // 7ae874: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7ae879: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7ae87e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7ae881: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ae88b: xor eax, eax
        R.esi = (R.pop()) | 0; // 7ae88d: pop esi
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7ae88e: add esp, 0x200
        return R.ret(1); // 7ae894: ret 4
      default: throw new Error(`f_7ae7d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
