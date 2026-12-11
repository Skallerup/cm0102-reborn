// 0x5697e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 569910=1tc, 68d020=0t, 68d040=0t, 944c94=1, 944cf1=3, 9452ca=1t, 945501=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5697e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5697e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5697e0:
        R.eax = (0) | 0; // 5697e0: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 5697e6: push -1
        R.push(0x958096); // 5697e8: push 0x958096
        R.push((R.eax >>> 0)); // 5697ed: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 5697ee: mov eax, dword ptr [esp + 0x10]
        /* fs */ // 5697f2: mov dword ptr fs:[0], esp
        R.push((R.esi >>> 0)); // 5697f9: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 5697fa: mov esi, ecx
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5697fc: test eax, eax
        R.push((R.edi >>> 0)); // 5697fe: push edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 5697ff: mov dword ptr [esi + 4], 0
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 569806: mov dword ptr [esi], 0
        if (R.zf) { pc = 0x569882; continue; } // 56980c: je 0x569882
        pc = 0x56980e; continue;
      case 0x56980e:
        R.push((R.eax >>> 0)); // 56980e: push eax
        R.call(0x569910, { n: 1, thisEcx: true, calleeClean: true }); // 56980f: call 0x569910
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 569814: test al, al
        if (!R.zf) { pc = 0x5698ba; continue; } // 569816: jne 0x5698ba
        pc = 0x56981c; continue;
      case 0x56981c:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 56981c: mov eax, dword ptr [esi + 4]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56981f: test eax, eax
        if (R.zf) { pc = 0x569833; continue; } // 569821: je 0x569833
        pc = 0x569823; continue;
      case 0x569823:
        R.push((R.eax >>> 0)); // 569823: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 569824: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 569829: add esp, 4
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, 0x0); // 56982c: mov dword ptr [esi + 4], 0
        pc = 0x569833; continue;
      case 0x569833:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 569833: mov edi, dword ptr [esi]
        R.logic((R.edi >>> 0) & (R.edi >>> 0), 32); // 569835: test edi, edi
        if (R.zf) { pc = 0x56984f; continue; } // 569837: je 0x56984f
        pc = 0x569839; continue;
      case 0x569839:
        R.ecx = ((R.edi >>> 0)) | 0; // 569839: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 56983b: call 0x68d040
        R.push((R.edi >>> 0)); // 569840: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 569841: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 569846: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, 0x0); // 569849: mov dword ptr [esi], 0
        pc = 0x56984f; continue;
      case 0x56984f:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 56984f: mov eax, dword ptr [0xae2364]
        R.push(0x1); // 569854: push 1
        R.push((R.eax >>> 0)); // 569856: push eax
        R.call(0x945501, { n: 0, thisEcx: false, calleeClean: false }); // 569857: call 0x945501
        R.push(0xe); // 56985c: push 0xe
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 56985e: mov dword ptr [esi + 4], eax
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 569861: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 569866: add esp, 0xc
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 569869: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 56986d: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x0); // 56986f: mov dword ptr [esp + 0x10], 0
        if (R.zf) { pc = 0x5698b6; continue; } // 569877: je 0x5698b6
        pc = 0x569879; continue;
      case 0x569879:
        R.ecx = ((R.eax >>> 0)) | 0; // 569879: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 56987b: call 0x68d020
        pc = 0x5698b8; continue; // 569880: jmp 0x5698b8
      case 0x569882:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 569882: mov ecx, dword ptr [0xae2364]
        R.push(0x1); // 569888: push 1
        R.push((R.ecx >>> 0)); // 56988a: push ecx
        R.call(0x945501, { n: 0, thisEcx: false, calleeClean: false }); // 56988b: call 0x945501
        R.push(0xe); // 569890: push 0xe
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 569892: mov dword ptr [esi + 4], eax
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 569895: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 56989a: add esp, 0xc
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.eax >>> 0)); // 56989d: mov dword ptr [esp + 0x18], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5698a1: test eax, eax
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, 0x1); // 5698a3: mov dword ptr [esp + 0x10], 1
        if (R.zf) { pc = 0x5698b6; continue; } // 5698ab: je 0x5698b6
        pc = 0x5698ad; continue;
      case 0x5698ad:
        R.ecx = ((R.eax >>> 0)) | 0; // 5698ad: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 5698af: call 0x68d020
        pc = 0x5698b8; continue; // 5698b4: jmp 0x5698b8
      case 0x5698b6:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5698b6: xor eax, eax
        pc = 0x5698b8; continue;
      case 0x5698b8:
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 5698b8: mov dword ptr [esi], eax
        pc = 0x5698ba; continue;
      case 0x5698ba:
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5698ba: mov ecx, dword ptr [esp + 8]
        R.eax = ((R.esi >>> 0)) | 0; // 5698be: mov eax, esi
        R.edi = (R.pop()) | 0; // 5698c0: pop edi
        /* fs */ // 5698c1: mov dword ptr fs:[0], ecx
        R.esi = (R.pop()) | 0; // 5698c8: pop esi
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 5698c9: add esp, 0xc
        return R.ret(1); // 5698cc: ret 4
      default: throw new Error(`f_5697e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
