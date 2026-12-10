// 0x9445d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9445d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9445d0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x9445d0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 9445d0: mov ecx, dword ptr [esp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 9445d4: test ecx, ecx
        R.push((R.esi >>> 0)); // 9445d6: push esi
        if (!R.zf) { pc = 0x9445ef; continue; } // 9445d7: jne 0x9445ef
        pc = 0x9445d9; continue;
      case 0x9445d9:
        R.push(0x271b); // 9445d9: push 0x271b
        R.push(0x10); // 9445de: push 0x10
        R.m.w32(((0x9c) | 0) >>> 0, 0x5500aaff); // 9445e0: mov dword ptr [0x9c], 0x5500aaff
        throw new Error('C++-undtagelse (0x94791c)'); // 9445ea: call 0x94791c
        pc = 0x9445ef; continue;
      case 0x9445ef:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 9445ef: mov eax, dword ptr [esp + 0xc]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9445f3: test eax, eax
        if (R.zf) { pc = 0x94469c; continue; } // 9445f5: je 0x94469c
        pc = 0x9445fb; continue;
      case 0x9445fb:
        R.edx = (R.m.u32(((R.eax + -0x10) | 0) >>> 0)) | 0; // 9445fb: mov edx, dword ptr [eax - 0x10]
        R.eax = (R.add((R.eax >>> 0), 0xfffffff0, 32)) | 0; // 9445fe: add eax, -0x10
        R.sub((R.edx >>> 0), 0xaa53c5aa, 32); // 944601: cmp edx, 0xaa53c5aa
        if (R.zf) { pc = 0x944621; continue; } // 944607: je 0x944621
        pc = 0x944609; continue;
      case 0x944609:
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, 0x5500aaff); // 944609: mov dword ptr [ecx + 0x9c], 0x5500aaff
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 944613: add ecx, 0x10
        R.push(0x2719); // 944616: push 0x2719
        R.push((R.ecx >>> 0)); // 94461b: push ecx
        throw new Error('C++-undtagelse (0x94791c)'); // 94461c: call 0x94791c
        pc = 0x944621; continue;
      case 0x944621:
        R.edx = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 944621: mov edx, dword ptr [eax + 4]
        R.sub(R.m.u8(((R.edx + R.eax + 0x10) | 0) >>> 0), 0x5a, 8); // 944624: cmp byte ptr [edx + eax + 0x10], 0x5a
        if (R.zf) { pc = 0x944643; continue; } // 944629: je 0x944643
        pc = 0x94462b; continue;
      case 0x94462b:
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, 0x5500aaff); // 94462b: mov dword ptr [ecx + 0x9c], 0x5500aaff
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 944635: add ecx, 0x10
        R.push(0x2719); // 944638: push 0x2719
        R.push((R.ecx >>> 0)); // 94463d: push ecx
        throw new Error('C++-undtagelse (0x94791c)'); // 94463e: call 0x94791c
        pc = 0x944643; continue;
      case 0x944643:
        R.sub(R.m.u8(((R.edx + R.eax + 0x11) | 0) >>> 0), 0xf0, 8); // 944643: cmp byte ptr [edx + eax + 0x11], 0xf0
        if (R.zf) { pc = 0x944662; continue; } // 944648: je 0x944662
        pc = 0x94464a; continue;
      case 0x94464a:
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, 0x5500aaff); // 94464a: mov dword ptr [ecx + 0x9c], 0x5500aaff
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 944654: add ecx, 0x10
        R.push(0x2719); // 944657: push 0x2719
        R.push((R.ecx >>> 0)); // 94465c: push ecx
        throw new Error('C++-undtagelse (0x94791c)'); // 94465d: call 0x94791c
        pc = 0x944662; continue;
      case 0x944662:
        R.edx = (R.m.u32(((R.ecx + 0xc) | 0) >>> 0)) | 0; // 944662: mov edx, dword ptr [ecx + 0xc]
        R.esi = (R.m.u32(((R.eax + 0x8) | 0) >>> 0)) | 0; // 944665: mov esi, dword ptr [eax + 8]
        R.sub(R.m.u32(((R.edx + R.esi * 4) | 0) >>> 0), (R.eax >>> 0), 32); // 944668: cmp dword ptr [edx + esi*4], eax
        if (R.zf) { pc = 0x944685; continue; } // 94466b: je 0x944685
        pc = 0x94466d; continue;
      case 0x94466d:
        R.m.w32(((R.ecx + 0x9c) | 0) >>> 0, 0x5500aaff); // 94466d: mov dword ptr [ecx + 0x9c], 0x5500aaff
        R.ecx = (R.add((R.ecx >>> 0), 0x10, 32)) | 0; // 944677: add ecx, 0x10
        R.push(0x271f); // 94467a: push 0x271f
        R.push((R.ecx >>> 0)); // 94467f: push ecx
        throw new Error('C++-undtagelse (0x94791c)'); // 944680: call 0x94791c
        pc = 0x944685; continue;
      case 0x944685:
        R.m.w32(((R.edx + R.esi * 4) | 0) >>> 0, 0x0); // 944685: mov dword ptr [edx + esi*4], 0
        R.edx = (R.m.u32(((R.ecx + 0x4) | 0) >>> 0)) | 0; // 94468c: mov edx, dword ptr [ecx + 4]
        R.edx = (R.incdec((R.edx >>> 0), -1, 32)) | 0; // 94468f: dec edx
        R.push((R.eax >>> 0)); // 944690: push eax
        R.m.w32(((R.ecx + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 944691: mov dword ptr [ecx + 4], edx
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 944694: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 944699: add esp, 4
        pc = 0x94469c; continue;
      case 0x94469c:
        R.esi = (R.pop()) | 0; // 94469c: pop esi
        return R.ret(0); // 94469d: ret 
      default: throw new Error(`f_9445d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
