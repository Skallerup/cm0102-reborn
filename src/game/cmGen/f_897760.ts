// 0x897760 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 8982b0=2c, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_897760(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x897760;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x897760:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 897760: mov eax, dword ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 897764: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 89776a: test eax, eax
        R.push((R.ebx >>> 0)); // 89776c: push ebx
        R.push((R.esi >>> 0)); // 89776d: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 89776e: mov esi, ecx
        if (!R.zf) { pc = 0x8977a7; continue; } // 897770: jne 0x8977a7
        pc = 0x897772; continue;
      case 0x897772:
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 897772: lea eax, [esp + 8]
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 897776: lea ecx, [esp + 0x108]
        R.push((R.eax >>> 0)); // 89777d: push eax
        R.push((R.ecx >>> 0)); // 89777e: push ecx
        R.push(0x0); // 89777f: push 0
        R.push(0x0); // 897781: push 0
        R.push(0xa8b908); // 897783: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 897788: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89778d: add esp, 0x14
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 897790: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 897794: lea eax, [esp + 0x108]
        R.push(0x547); // 89779b: push 0x547
        R.push((R.edx >>> 0)); // 8977a0: push edx
        R.push((R.eax >>> 0)); // 8977a1: push eax
        pc = 0x897831; continue; // 8977a2: jmp 0x897831
      case 0x8977a7:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.m.u8(((R.esp + 0x210) | 0) >>> 0)) & 0xff) << 0)) | 0; // 8977a7: mov bl, byte ptr [esp + 0x210]
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8977ae: test bl, bl
        if (R.cL) { pc = 0x897801; continue; } // 8977b0: jl 0x897801
        pc = 0x8977b2; continue;
      case 0x8977b2:
        R.sub(((R.ebx >>> 0) & 0xff), 0x14, 8); // 8977b2: cmp bl, 0x14
        if (!R.cL) { pc = 0x897801; continue; } // 8977b5: jge 0x897801
        pc = 0x8977b7; continue;
      case 0x8977b7:
        R.ecx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 8977b7: mov ecx, dword ptr [esp + 0x214]
        R.push((R.ecx >>> 0)); // 8977be: push ecx
        R.push((R.eax >>> 0)); // 8977bf: push eax
        R.ecx = ((R.esi >>> 0)) | 0; // 8977c0: mov ecx, esi
        R.call(0x8982b0, { n: 2, thisEcx: false, calleeClean: true }); // 8977c2: call 0x8982b0
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8977c7: cmp eax, -1
        if (R.zf) { pc = 0x897864; continue; } // 8977ca: je 0x897864
        pc = 0x8977d0; continue;
      case 0x8977d0:
        R.ecx = (((R.eax + R.eax * 8) | 0)) | 0; // 8977d0: lea ecx, [eax + eax*8]
        R.edx = (R.m.u32(((R.esi + 0x601) | 0) >>> 0)) | 0; // 8977d3: mov edx, dword ptr [esi + 0x601]
        R.ecx = (R.shl((R.ecx >>> 0), 0x4, 32)) | 0; // 8977d9: shl ecx, 4
        R.ecx = (R.add((R.ecx >>> 0), (R.eax >>> 0), 32)) | 0; // 8977dc: add ecx, eax
        R.eax = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 8977de: movsx eax, bl
        R.eax = (((R.ecx + R.eax * 4) | 0)) | 0; // 8977e1: lea eax, [ecx + eax*4]
        R.eax = (R.m.u32(((R.eax + R.edx + 0x2) | 0) >>> 0)) | 0; // 8977e4: mov eax, dword ptr [eax + edx + 2]
        R.sub((R.eax >>> 0), 0xffffffff, 32); // 8977e8: cmp eax, -1
        if (R.zf) { pc = 0x897864; continue; } // 8977eb: je 0x897864
        pc = 0x8977ed; continue;
      case 0x8977ed:
        R.m.w32(((R.ecx + R.edx + 0x52) | 0) >>> 0, (R.eax >>> 0)); // 8977ed: mov dword ptr [ecx + edx + 0x52], eax
        R.esi = (R.pop()) | 0; // 8977f1: pop esi
        R.eax = (0x1) | 0; // 8977f2: mov eax, 1
        R.ebx = (R.pop()) | 0; // 8977f7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 8977f8: add esp, 0x200
        return R.ret(3); // 8977fe: ret 0xc
      case 0x897801:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 897801: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 897808: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 89780c: push ecx
        R.push((R.edx >>> 0)); // 89780d: push edx
        R.push(0x0); // 89780e: push 0
        R.push(0x0); // 897810: push 0
        R.push(0xa8b908); // 897812: push 0xa8b908
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 897817: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 89781c: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 89781f: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 897826: lea ecx, [esp + 8]
        R.push(0x54f); // 89782a: push 0x54f
        R.push((R.eax >>> 0)); // 89782f: push eax
        R.push((R.ecx >>> 0)); // 897830: push ecx
        pc = 0x897831; continue;
      case 0x897831:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 897831: call 0x90d130
        R.push((R.eax >>> 0)); // 897836: push eax
        R.push(0x9870e8); // 897837: push 0x9870e8
        R.push(0xae24d0); // 89783c: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 897841: call 0x944c9f
        R.push(0x0); // 897846: push 0
        R.push(0xae24d0); // 897848: push 0xae24d0
        R.push(0x9870e0); // 89784d: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 897852: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 897857: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 89785a: mov dword ptr [0xb67a34], 0
        pc = 0x897864; continue;
      case 0x897864:
        R.esi = (R.pop()) | 0; // 897864: pop esi
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 897865: xor eax, eax
        R.ebx = (R.pop()) | 0; // 897867: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 897868: add esp, 0x200
        return R.ret(3); // 89786e: ret 0xc
      default: throw new Error(`f_897760: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
