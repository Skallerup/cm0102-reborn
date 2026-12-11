// 0x86c000 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 4b0870=1, 54a110=0t, 58e340=3tc, 5e8290=9, 76d940=1c, 774f90=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86c000(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86c000;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86c000:
        R.eax = (0) | 0; // 86c000: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 86c006: push -1
        R.push(0x962c9b); // 86c008: push 0x962c9b
        R.push((R.eax >>> 0)); // 86c00d: push eax
        /* fs */ // 86c00e: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x440, 32)) | 0; // 86c015: sub esp, 0x440
        R.push((R.ebp >>> 0)); // 86c01b: push ebp
        R.push((R.esi >>> 0)); // 86c01c: push esi
        R.esi = (R.m.u32(((R.esp + 0x458) | 0) >>> 0)) | 0; // 86c01d: mov esi, dword ptr [esp + 0x458]
        R.push((R.edi >>> 0)); // 86c024: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86c025: test esi, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 86c027: mov edi, ecx
        if (!R.zf) { pc = 0x86c08c; continue; } // 86c029: jne 0x86c08c
        pc = 0x86c02b; continue;
      case 0x86c02b:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 86c02b: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x24c) | 0)) | 0; // 86c02f: lea ecx, [esp + 0x24c]
        R.push((R.eax >>> 0)); // 86c036: push eax
        R.push((R.ecx >>> 0)); // 86c037: push ecx
        R.push((R.esi >>> 0)); // 86c038: push esi
        R.push((R.esi >>> 0)); // 86c039: push esi
        R.push(0xa83b78); // 86c03a: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86c03f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86c044: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 86c047: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x24c) | 0)) | 0; // 86c04b: lea eax, [esp + 0x24c]
        R.push(0x73b); // 86c052: push 0x73b
        R.push((R.edx >>> 0)); // 86c057: push edx
        R.push((R.eax >>> 0)); // 86c058: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86c059: call 0x90d130
        R.push((R.eax >>> 0)); // 86c05e: push eax
        R.push(0x9870e8); // 86c05f: push 0x9870e8
        R.push(0xae24d0); // 86c064: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86c069: call 0x944c9f
        R.push((R.esi >>> 0)); // 86c06e: push esi
        R.push(0xae24d0); // 86c06f: push 0xae24d0
        R.push(0x9870e0); // 86c074: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86c079: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86c07e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 86c081: mov dword ptr [0xb67a34], esi
        pc = 0x86c1b4; continue; // 86c087: jmp 0x86c1b4
      case 0x86c08c:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86c08c: lea ecx, [esp + 0xc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86c090: call 0x54a110
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 86c095: lea ecx, [esp + 0x44]
        R.push(0xae2c90); // 86c099: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86c09e: push ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 86c09f: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x45c) | 0) >>> 0, 0x0); // 86c0a3: mov dword ptr [esp + 0x45c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86c0ae: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 86c0b3: mov ebp, dword ptr [esp + 0x460]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86c0ba: mov edx, dword ptr [esi]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86c0bc: test ebp, ebp
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x4); // 86c0be: mov byte ptr [esp + 0x18], 4
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 86c0c3: mov dword ptr [esp + 0x14], edx
        if (R.zf) { pc = 0x86c0d2; continue; } // 86c0c7: je 0x86c0d2
        pc = 0x86c0c9; continue;
      case 0x86c0c9:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86c0c9: mov eax, dword ptr [ebp]
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 86c0cc: mov dword ptr [esp + 0x19], eax
        pc = 0x86c0da; continue; // 86c0d0: jmp 0x86c0da
      case 0x86c0d2:
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, 0xffffffff); // 86c0d2: mov dword ptr [esp + 0x19], 0xffffffff
        pc = 0x86c0da; continue;
      case 0x86c0da:
        R.ecx = (((R.m.u16(((R.esp + 0x464) | 0) >>> 0)) << 16 >> 16)) | 0; // 86c0da: movsx ecx, word ptr [esp + 0x464]
        R.edx = (R.m.u32(((R.esp + 0x468) | 0) >>> 0)) | 0; // 86c0e2: mov edx, dword ptr [esp + 0x468]
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.ecx >>> 0)); // 86c0e9: mov dword ptr [esp + 0x1d], ecx
        R.push((R.edx >>> 0)); // 86c0ed: push edx
        R.call(0x4b0870, { n: 1, thisEcx: false, calleeClean: false }); // 86c0ee: call 0x4b0870
        R.eax = (((((R.eax >>> 0) & 0xffff)) << 16 >> 16)) | 0; // 86c0f3: movsx eax, ax
        R.m.w32(((R.esp + 0x25) | 0) >>> 0, (R.eax >>> 0)); // 86c0f6: mov dword ptr [esp + 0x25], eax
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86c0fa: mov eax, dword ptr [esi + 0xcf]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 86c100: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86c103: test eax, eax
        if (R.zf) { pc = 0x86c197; continue; } // 86c105: je 0x86c197
        pc = 0x86c10b; continue;
      case 0x86c10b:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86c10b: lea ecx, [esp + 0xc]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 86c10f: test ecx, ecx
        if (R.zf) { pc = 0x86c12e; continue; } // 86c111: je 0x86c12e
        pc = 0x86c113; continue;
      case 0x86c113:
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86c113: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86c115: mov eax, dword ptr [edi + 0xc]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86c118: lea ecx, [esp + 0xc]
        R.eax = (((R.eax + R.edx * 8) | 0)) | 0; // 86c11c: lea eax, [eax + edx*8]
        R.push((R.ecx >>> 0)); // 86c11f: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86c120: mov ecx, dword ptr [edi]
        R.edx = (((R.eax + 0x4) | 0)) | 0; // 86c122: lea edx, [eax + 4]
        R.push((R.edx >>> 0)); // 86c125: push edx
        R.push((R.eax >>> 0)); // 86c126: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86c127: call 0x58e340
        pc = 0x86c197; continue; // 86c12c: jmp 0x86c197
      case 0x86c12e:
        R.eax = (((R.esp + 0x14c) | 0)) | 0; // 86c12e: lea eax, [esp + 0x14c]
        R.ecx = (((R.esp + 0x34c) | 0)) | 0; // 86c135: lea ecx, [esp + 0x34c]
        R.push((R.eax >>> 0)); // 86c13c: push eax
        R.push((R.ecx >>> 0)); // 86c13d: push ecx
        R.push(0x0); // 86c13e: push 0
        R.push(0x0); // 86c140: push 0
        R.push(0xa83b78); // 86c142: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86c147: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86c14c: add esp, 0x14
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 86c14f: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x34c) | 0)) | 0; // 86c156: lea eax, [esp + 0x34c]
        R.push(0x1010); // 86c15d: push 0x1010
        R.push((R.edx >>> 0)); // 86c162: push edx
        R.push((R.eax >>> 0)); // 86c163: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86c164: call 0x90d130
        R.push((R.eax >>> 0)); // 86c169: push eax
        R.push(0x9870e8); // 86c16a: push 0x9870e8
        R.push(0xae24d0); // 86c16f: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86c174: call 0x944c9f
        R.push(0x0); // 86c179: push 0
        R.push(0xae24d0); // 86c17b: push 0xae24d0
        R.push(0x9870e0); // 86c180: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86c185: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86c18a: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86c18d: mov dword ptr [0xb67a34], 0
        pc = 0x86c197; continue;
      case 0x86c197:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86c197: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 86c19d: push ebp
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 86c19e: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86c1a3: test eax, eax
        if (R.zf) { pc = 0x86c1b4; continue; } // 86c1a5: je 0x86c1b4
        pc = 0x86c1a7; continue;
      case 0x86c1a7:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86c1a7: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 86c1ad: push ebp
        R.push((R.esi >>> 0)); // 86c1ae: push esi
        R.call(0x774f90, { n: 2, thisEcx: true, calleeClean: true }); // 86c1af: call 0x774f90
        pc = 0x86c1b4; continue;
      case 0x86c1b4:
        R.ecx = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 86c1b4: mov ecx, dword ptr [esp + 0x44c]
        R.edi = (R.pop()) | 0; // 86c1bb: pop edi
        R.esi = (R.pop()) | 0; // 86c1bc: pop esi
        R.ebp = (R.pop()) | 0; // 86c1bd: pop ebp
        /* fs */ // 86c1be: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x44c, 32)) | 0; // 86c1c5: add esp, 0x44c
        return R.ret(5); // 86c1cb: ret 0x14
      default: throw new Error(`f_86c000: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
