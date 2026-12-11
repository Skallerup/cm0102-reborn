// 0x86c1d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 54a110=0t, 58e340=3tc, 5e8290=9, 76d940=1c, 774f90=2tc, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_86c1d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x86c1d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x86c1d0:
        R.eax = (0) | 0; // 86c1d0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 86c1d6: push -1
        R.push(0x962cbb); // 86c1d8: push 0x962cbb
        R.push((R.eax >>> 0)); // 86c1dd: push eax
        /* fs */ // 86c1de: mov dword ptr fs:[0], esp
        R.esp = (R.sub((R.esp >>> 0), 0x440, 32)) | 0; // 86c1e5: sub esp, 0x440
        R.push((R.ebp >>> 0)); // 86c1eb: push ebp
        R.push((R.esi >>> 0)); // 86c1ec: push esi
        R.esi = (R.m.u32(((R.esp + 0x458) | 0) >>> 0)) | 0; // 86c1ed: mov esi, dword ptr [esp + 0x458]
        R.push((R.edi >>> 0)); // 86c1f4: push edi
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 86c1f5: test esi, esi
        R.edi = ((R.ecx >>> 0)) | 0; // 86c1f7: mov edi, ecx
        if (!R.zf) { pc = 0x86c25c; continue; } // 86c1f9: jne 0x86c25c
        pc = 0x86c1fb; continue;
      case 0x86c1fb:
        R.eax = (((R.esp + 0x4c) | 0)) | 0; // 86c1fb: lea eax, [esp + 0x4c]
        R.ecx = (((R.esp + 0x24c) | 0)) | 0; // 86c1ff: lea ecx, [esp + 0x24c]
        R.push((R.eax >>> 0)); // 86c206: push eax
        R.push((R.ecx >>> 0)); // 86c207: push ecx
        R.push((R.esi >>> 0)); // 86c208: push esi
        R.push((R.esi >>> 0)); // 86c209: push esi
        R.push(0xa83b78); // 86c20a: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86c20f: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86c214: add esp, 0x14
        R.edx = (((R.esp + 0x4c) | 0)) | 0; // 86c217: lea edx, [esp + 0x4c]
        R.eax = (((R.esp + 0x24c) | 0)) | 0; // 86c21b: lea eax, [esp + 0x24c]
        R.push(0x768); // 86c222: push 0x768
        R.push((R.edx >>> 0)); // 86c227: push edx
        R.push((R.eax >>> 0)); // 86c228: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86c229: call 0x90d130
        R.push((R.eax >>> 0)); // 86c22e: push eax
        R.push(0x9870e8); // 86c22f: push 0x9870e8
        R.push(0xae24d0); // 86c234: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86c239: call 0x944c9f
        R.push((R.esi >>> 0)); // 86c23e: push esi
        R.push(0xae24d0); // 86c23f: push 0xae24d0
        R.push(0x9870e0); // 86c244: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86c249: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86c24e: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.esi >>> 0)); // 86c251: mov dword ptr [0xb67a34], esi
        pc = 0x86c36d; continue; // 86c257: jmp 0x86c36d
      case 0x86c25c:
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 86c25c: lea ecx, [esp + 0xc]
        R.call(0x54a110, { n: 0, thisEcx: true, calleeClean: false }); // 86c260: call 0x54a110
        R.ecx = (((R.esp + 0x44) | 0)) | 0; // 86c265: lea ecx, [esp + 0x44]
        R.push(0xae2c90); // 86c269: push 0xae2c90
        R.push((R.ecx >>> 0)); // 86c26e: push ecx
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 86c26f: lea ecx, [esp + 0x14]
        R.m.w32(((R.esp + 0x45c) | 0) >>> 0, 0x0); // 86c273: mov dword ptr [esp + 0x45c], 0
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 86c27e: call 0x417c10
        R.ebp = (R.m.u32(((R.esp + 0x460) | 0) >>> 0)) | 0; // 86c283: mov ebp, dword ptr [esp + 0x460]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 86c28a: mov edx, dword ptr [esi]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 86c28c: test ebp, ebp
        R.m.w8(((R.esp + 0x18) | 0) >>> 0, 0x7); // 86c28e: mov byte ptr [esp + 0x18], 7
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edx >>> 0)); // 86c293: mov dword ptr [esp + 0x14], edx
        if (R.zf) { pc = 0x86c2a2; continue; } // 86c297: je 0x86c2a2
        pc = 0x86c299; continue;
      case 0x86c299:
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 86c299: mov eax, dword ptr [ebp]
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, (R.eax >>> 0)); // 86c29c: mov dword ptr [esp + 0x19], eax
        pc = 0x86c2aa; continue; // 86c2a0: jmp 0x86c2aa
      case 0x86c2a2:
        R.m.w32(((R.esp + 0x19) | 0) >>> 0, 0xffffffff); // 86c2a2: mov dword ptr [esp + 0x19], 0xffffffff
        pc = 0x86c2aa; continue;
      case 0x86c2aa:
        R.ecx = (((R.m.u16(((R.esp + 0x464) | 0) >>> 0)) << 16 >> 16)) | 0; // 86c2aa: movsx ecx, word ptr [esp + 0x464]
        R.eax = (R.m.u32(((R.esi + 0xcf) | 0) >>> 0)) | 0; // 86c2b2: mov eax, dword ptr [esi + 0xcf]
        R.m.w32(((R.esp + 0x1d) | 0) >>> 0, (R.ecx >>> 0)); // 86c2b8: mov dword ptr [esp + 0x1d], ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86c2bc: test eax, eax
        if (R.zf) { pc = 0x86c350; continue; } // 86c2be: je 0x86c350
        pc = 0x86c2c4; continue;
      case 0x86c2c4:
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 86c2c4: lea edx, [esp + 0xc]
        R.logic((R.edx >>> 0) & (R.edx >>> 0), 32); // 86c2c8: test edx, edx
        if (R.zf) { pc = 0x86c2e7; continue; } // 86c2ca: je 0x86c2e7
        pc = 0x86c2cc; continue;
      case 0x86c2cc:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 86c2cc: mov eax, dword ptr [eax]
        R.ecx = (R.m.u32(((R.edi + 0xc) | 0) >>> 0)) | 0; // 86c2ce: mov ecx, dword ptr [edi + 0xc]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 86c2d1: lea edx, [esp + 0xc]
        R.eax = (((R.ecx + R.eax * 8) | 0)) | 0; // 86c2d5: lea eax, [ecx + eax*8]
        R.push((R.edx >>> 0)); // 86c2d8: push edx
        R.ecx = (((R.eax + 0x4) | 0)) | 0; // 86c2d9: lea ecx, [eax + 4]
        R.push((R.ecx >>> 0)); // 86c2dc: push ecx
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 86c2dd: mov ecx, dword ptr [edi]
        R.push((R.eax >>> 0)); // 86c2df: push eax
        R.call(0x58e340, { n: 3, thisEcx: true, calleeClean: true }); // 86c2e0: call 0x58e340
        pc = 0x86c350; continue; // 86c2e5: jmp 0x86c350
      case 0x86c2e7:
        R.edx = (((R.esp + 0x14c) | 0)) | 0; // 86c2e7: lea edx, [esp + 0x14c]
        R.eax = (((R.esp + 0x34c) | 0)) | 0; // 86c2ee: lea eax, [esp + 0x34c]
        R.push((R.edx >>> 0)); // 86c2f5: push edx
        R.push((R.eax >>> 0)); // 86c2f6: push eax
        R.push(0x0); // 86c2f7: push 0
        R.push(0x0); // 86c2f9: push 0
        R.push(0xa83b78); // 86c2fb: push 0xa83b78
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 86c300: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 86c305: add esp, 0x14
        R.ecx = (((R.esp + 0x14c) | 0)) | 0; // 86c308: lea ecx, [esp + 0x14c]
        R.edx = (((R.esp + 0x34c) | 0)) | 0; // 86c30f: lea edx, [esp + 0x34c]
        R.push(0x1010); // 86c316: push 0x1010
        R.push((R.ecx >>> 0)); // 86c31b: push ecx
        R.push((R.edx >>> 0)); // 86c31c: push edx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 86c31d: call 0x90d130
        R.push((R.eax >>> 0)); // 86c322: push eax
        R.push(0x9870e8); // 86c323: push 0x9870e8
        R.push(0xae24d0); // 86c328: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 86c32d: call 0x944c9f
        R.push(0x0); // 86c332: push 0
        R.push(0xae24d0); // 86c334: push 0xae24d0
        R.push(0x9870e0); // 86c339: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 86c33e: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 86c343: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 86c346: mov dword ptr [0xb67a34], 0
        pc = 0x86c350; continue;
      case 0x86c350:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86c350: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 86c356: push ebp
        R.call(0x76d940, { n: 1, thisEcx: false, calleeClean: true }); // 86c357: call 0x76d940
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 86c35c: test eax, eax
        if (R.zf) { pc = 0x86c36d; continue; } // 86c35e: je 0x86c36d
        pc = 0x86c360; continue;
      case 0x86c360:
        R.ecx = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 86c360: mov ecx, dword ptr [0xb74318]
        R.push((R.ebp >>> 0)); // 86c366: push ebp
        R.push((R.esi >>> 0)); // 86c367: push esi
        R.call(0x774f90, { n: 2, thisEcx: true, calleeClean: true }); // 86c368: call 0x774f90
        pc = 0x86c36d; continue;
      case 0x86c36d:
        R.ecx = (R.m.u32(((R.esp + 0x44c) | 0) >>> 0)) | 0; // 86c36d: mov ecx, dword ptr [esp + 0x44c]
        R.edi = (R.pop()) | 0; // 86c374: pop edi
        R.esi = (R.pop()) | 0; // 86c375: pop esi
        R.ebp = (R.pop()) | 0; // 86c376: pop ebp
        /* fs */ // 86c377: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x44c, 32)) | 0; // 86c37e: add esp, 0x44c
        return R.ret(4); // 86c384: ret 0x10
      default: throw new Error(`f_86c1d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
