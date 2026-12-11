// 0x5a4fc0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5a5180=1tc, 68d020=0t, 68d040=0t, 944c94=1, 944cf1=1, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5a4fc0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5a4fc0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5a4fc0:
        R.eax = (0) | 0; // 5a4fc0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5a4fc6: push -1
        R.push(0x9592cc); // 5a4fc8: push 0x9592cc
        R.push((R.eax >>> 0)); // 5a4fcd: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5a4fce: mov eax, dword ptr [esp + 0x10]
        /* fs */ // 5a4fd2: mov dword ptr fs:[0], esp
        R.push((R.esi >>> 0)); // 5a4fd9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5a4fda: mov esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a4fdc: test eax, eax
        R.push((R.edi >>> 0)); // 5a4fde: push edi
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 5a4fdf: mov dword ptr [esi], 0
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 5a4fe5: mov dword ptr [esi + 4], 0
        if (R.zf) { pc = 0x5a5099; continue; } // 5a4fec: je 0x5a5099
        pc = 0x5a4ff2; continue;
      case 0x5a4ff2:
        R.push((R.eax >>> 0)); // 5a4ff2: push eax
        R.call(0x5a5180, { n: 1, thisEcx: true, calleeClean: true }); // 5a4ff3: call 0x5a5180
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 5a4ff8: test al, al
        if (!R.zf) { pc = 0x5a5104; continue; } // 5a4ffa: jne 0x5a5104
        pc = 0x5a5000; continue;
      case 0x5a5000:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5a5000: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a5002: test edi, edi
        if (R.zf) { pc = 0x5a5016; continue; } // 5a5004: je 0x5a5016
        pc = 0x5a5006; continue;
      case 0x5a5006:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a5006: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a5008: call 0x68d040
        R.push((R.edi >>> 0)); // 5a500d: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5a500e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5013: add esp, 4
        pc = 0x5a5016; continue;
      case 0x5a5016:
        R.edi = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 5a5016: mov edi, dword ptr [esi + 4]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 5a5019: test edi, edi
        if (R.zf) { pc = 0x5a502d; continue; } // 5a501b: je 0x5a502d
        pc = 0x5a501d; continue;
      case 0x5a501d:
        R.ecx = ((R.edi >>> 0)) | 0; // 5a501d: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 5a501f: call 0x68d040
        R.push((R.edi >>> 0)); // 5a5024: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 5a5025: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a502a: add esp, 4
        pc = 0x5a502d; continue;
      case 0x5a502d:
        R.push(0xe); // 5a502d: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a502f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5034: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a5037: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a503b: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 5a503d: mov dword ptr [esp + 0x10], 0
        if (R.zf) { pc = 0x5a5050; continue; } // 5a5045: je 0x5a5050
        pc = 0x5a5047; continue;
      case 0x5a5047:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a5047: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a5049: call 0x68d020
        pc = 0x5a5052; continue; // 5a504e: jmp 0x5a5052
      case 0x5a5050:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a5050: xor eax, eax
        pc = 0x5a5052; continue;
      case 0x5a5052:
        R.push(0xe); // 5a5052: push 0xe
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 5a5054: mov dword ptr [esp + 0x14], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5a505c: mov dword ptr [esi], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a505e: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a5063: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a5066: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a506a: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5a506c: mov dword ptr [esp + 0x10], 1
        if (R.zf) { pc = 0x5a508a; continue; } // 5a5074: je 0x5a508a
        pc = 0x5a5076; continue;
      case 0x5a5076:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a5076: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a5078: call 0x68d020
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5a507d: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5a5080: mov eax, dword ptr [0xae235c]
        R.push(0x1); // 5a5085: push 1
        R.push((R.eax >>> 0)); // 5a5087: push eax
        pc = 0x5a50f9; continue; // 5a5088: jmp 0x5a50f9
      case 0x5a508a:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a508a: xor eax, eax
        R.push(0x1); // 5a508c: push 1
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5a508e: mov dword ptr [esi + 4], eax
        R.eax = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5a5091: mov eax, dword ptr [0xae235c]
        R.push((R.eax >>> 0)); // 5a5096: push eax
        pc = 0x5a50f9; continue; // 5a5097: jmp 0x5a50f9
      case 0x5a5099:
        R.push(0xe); // 5a5099: push 0xe
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a509b: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a50a0: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a50a3: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a50a7: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x2); // 5a50a9: mov dword ptr [esp + 0x10], 2
        if (R.zf) { pc = 0x5a50bc; continue; } // 5a50b1: je 0x5a50bc
        pc = 0x5a50b3; continue;
      case 0x5a50b3:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a50b3: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a50b5: call 0x68d020
        pc = 0x5a50be; continue; // 5a50ba: jmp 0x5a50be
      case 0x5a50bc:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a50bc: xor eax, eax
        pc = 0x5a50be; continue;
      case 0x5a50be:
        R.push(0xe); // 5a50be: push 0xe
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0xffffffff); // 5a50c0: mov dword ptr [esp + 0x14], 0xffffffff
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5a50c8: mov dword ptr [esi], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 5a50ca: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5a50cf: add esp, 4
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 5a50d2: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5a50d6: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x3); // 5a50d8: mov dword ptr [esp + 0x10], 3
        if (R.zf) { pc = 0x5a50eb; continue; } // 5a50e0: je 0x5a50eb
        pc = 0x5a50e2; continue;
      case 0x5a50e2:
        R.ecx = ((R.eax >>> 0)) | 0; // 5a50e2: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5a50e4: call 0x68d020
        pc = 0x5a50ed; continue; // 5a50e9: jmp 0x5a50ed
      case 0x5a50eb:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5a50eb: xor eax, eax
        pc = 0x5a50ed; continue;
      case 0x5a50ed:
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 5a50ed: mov dword ptr [esi + 4], eax
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 5a50f0: mov ecx, dword ptr [0xae235c]
        R.push(0x1); // 5a50f6: push 1
        R.push((R.ecx >>> 0)); // 5a50f8: push ecx
        pc = 0x5a50f9; continue;
      case 0x5a50f9:
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 5a50f9: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5a50fe: add esp, 8
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 5a5101: mov dword ptr [esi + 8], eax
        pc = 0x5a5104; continue;
      case 0x5a5104:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5a5104: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 5a5108: mov eax, esi
        R.edi = (R.pop()) | 0; // 5a510a: pop edi
        /* fs */ // 5a510b: mov dword ptr fs:[0], ecx
        R.esi = (R.pop()) | 0; // 5a5112: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5a5113: add esp, 0xc
        return R.ret(1); // 5a5116: ret 4
      default: throw new Error(`f_5a4fc0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
