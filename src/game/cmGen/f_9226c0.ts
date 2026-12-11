// 0x9226c0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4c0aa0=16, 4c0c10=1, 5e8290=5, 66f4e0=0, 922810=285t, 944c9f=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_9226c0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x9226c0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x9226c0:
        R.esp = (R.sub((R.esp >>> 0), 0x474, 32)) | 0; // 9226c0: sub esp, 0x474
        R.push((R.ebx >>> 0)); // 9226c6: push ebx
        R.push((R.ebp >>> 0)); // 9226c7: push ebp
        R.ebp = (0x5858f8) | 0; // 9226c8: mov ebp, dword ptr [0x9670f8]
        R.push((R.esi >>> 0)); // 9226ce: push esi
        R.push((R.edi >>> 0)); // 9226cf: push edi
        R.edi = (0x5858e8) | 0; // 9226d0: mov edi, dword ptr [0x967100]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 9226d6: mov dword ptr [esp + 0x10], ecx
        pc = 0x9226da; continue;
      case 0x9226da:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 9226da: lea eax, [esp + 0x14]
        R.push((R.eax >>> 0)); // 9226de: push eax
        R.push(0xc8); // 9226df: push 0xc8
        R.callInd((R.ebp >>> 0)); // 9226e4: call ebp
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 9226e6: test eax, eax
        if (R.zf) { pc = 0x922767; continue; } // 9226e8: je 0x922767
        pc = 0x9226ea; continue;
      case 0x9226ea:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 9226ea: mov al, byte ptr [esp + 0x14]
        R.ebx = ((R.ebx & 0xffffff00) | (((R.logic(((R.ebx >>> 0) & 0xff) ^ ((R.ebx >>> 0) & 0xff), 8)) & 0xff) << 0)) | 0; // 9226ee: xor bl, bl
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 9226f0: test al, al
        if (R.zf) { pc = 0x922767; continue; } // 9226f2: je 0x922767
        pc = 0x9226f4; continue;
      case 0x9226f4:
        R.esi = (((R.esp + 0x14) | 0)) | 0; // 9226f4: lea esi, [esp + 0x14]
        pc = 0x9226f8; continue;
      case 0x9226f8:
        R.push((R.esi >>> 0)); // 9226f8: push esi
        R.callInd((R.edi >>> 0)); // 9226f9: call edi
        R.sub((R.eax >>> 0), 0x5, 32); // 9226fb: cmp eax, 5
        if (!R.zf) { pc = 0x922755; continue; } // 9226fe: jne 0x922755
        pc = 0x922700; continue;
      case 0x922700:
        R.push(0x65); // 922700: push 0x65
        R.push(0x78); // 922702: push 0x78
        R.push(0x65); // 922704: push 0x65
        R.push(0x2e); // 922706: push 0x2e
        R.push(0x32); // 922708: push 0x32
        R.push(0x30); // 92270a: push 0x30
        R.push(0x31); // 92270c: push 0x31
        R.push(0x30); // 92270e: push 0x30
        R.push(0x6d); // 922710: push 0x6d
        R.push(0x63); // 922712: push 0x63
        R.push((R.esi >>> 0)); // 922714: push esi
        R.ecx = (((R.esp + 0x298) | 0)) | 0; // 922715: lea ecx, [esp + 0x298]
        R.push(0x987e00); // 92271c: push 0x987e00
        R.push((R.ecx >>> 0)); // 922721: push ecx
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 922722: call 0x944c9f
        R.edx = (((R.esp + 0x3a4) | 0)) | 0; // 922727: lea edx, [esp + 0x3a4]
        R.push(0x0); // 92272e: push 0
        R.eax = (((R.esp + 0x2a4) | 0)) | 0; // 922730: lea eax, [esp + 0x2a4]
        R.push((R.edx >>> 0)); // 922737: push edx
        R.push((R.eax >>> 0)); // 922738: push eax
        R.call(0x4c0aa0, { n: 16, thisEcx: false, calleeClean: false }); // 922739: call 0x4c0aa0
        R.esp = (R.add((R.esp >>> 0), 0x40, 32)) | 0; // 92273e: add esp, 0x40
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 922741: test eax, eax
        if (R.zf) { pc = 0x9227ad; continue; } // 922743: je 0x9227ad
        pc = 0x922745; continue;
      case 0x922745:
        R.ecx = (((R.esp + 0x370) | 0)) | 0; // 922745: lea ecx, [esp + 0x370]
        R.push((R.ecx >>> 0)); // 92274c: push ecx
        R.call(0x4c0c10, { n: 1, thisEcx: false, calleeClean: false }); // 92274d: call 0x4c0c10
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 922752: add esp, 4
        pc = 0x922755; continue;
      case 0x922755:
        R.ebx = ((R.ebx & 0xffffff00) | (((R.add(((R.ebx >>> 0) & 0xff), 0x4, 8)) & 0xff) << 0)) | 0; // 922755: add bl, 4
        R.edx = (((((R.ebx >>> 0) & 0xff)) << 24 >> 24)) | 0; // 922758: movsx edx, bl
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + R.edx + 0x14) | 0) >>> 0)) & 0xff) << 0)) | 0; // 92275b: mov al, byte ptr [esp + edx + 0x14]
        R.esi = (((R.esp + R.edx + 0x14) | 0)) | 0; // 92275f: lea esi, [esp + edx + 0x14]
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 922763: test al, al
        if (!R.zf) { pc = 0x9226f8; continue; } // 922765: jne 0x9226f8
        pc = 0x922767; continue;
      case 0x922767:
        R.eax = (((R.esp + 0x1a4) | 0)) | 0; // 922767: lea eax, [esp + 0x1a4]
        R.push(0x987df4); // 92276e: push 0x987df4
        R.push((R.eax >>> 0)); // 922773: push eax
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 922774: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 922779: add esp, 8
        R.ecx = (((R.esp + 0xdc) | 0)) | 0; // 92277c: lea ecx, [esp + 0xdc]
        R.push(0x987dc4); // 922783: push 0x987dc4
        R.push((R.ecx >>> 0)); // 922788: push ecx
        R.call(0x66f4e0, { n: 0, thisEcx: false, calleeClean: false }); // 922789: call 0x66f4e0
        R.edx = (((R.esp + 0xe4) | 0)) | 0; // 92278e: lea edx, [esp + 0xe4]
        R.push(0x1); // 922795: push 1
        R.eax = (((R.esp + 0x1b0) | 0)) | 0; // 922797: lea eax, [esp + 0x1b0]
        R.push((R.edx >>> 0)); // 92279e: push edx
        R.push((R.eax >>> 0)); // 92279f: push eax
        R.call(0x5e8290, { n: 5, thisEcx: false, calleeClean: false }); // 9227a0: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 9227a5: add esp, 0x14
        pc = 0x9226da; continue; // 9227a8: jmp 0x9226da
      case 0x9227ad:
        R.esi = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 9227ad: mov esi, dword ptr [esp + 0x10]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 9227b1: xor eax, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 9227b3: mov ecx, esi
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 9227b5: mov dword ptr [esi + 8], eax
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 9227b8: mov dword ptr [esi], eax
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 9227ba: mov dword ptr [esi + 4], eax
        R.call(0x922810, { n: 285, thisEcx: true, calleeClean: false }); // 9227bd: call 0x922810
        R.eax = ((R.esi >>> 0)) | 0; // 9227c2: mov eax, esi
        R.edi = (R.pop()) | 0; // 9227c4: pop edi
        R.esi = (R.pop()) | 0; // 9227c5: pop esi
        R.ebp = (R.pop()) | 0; // 9227c6: pop ebp
        R.ebx = (R.pop()) | 0; // 9227c7: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x474, 32)) | 0; // 9227c8: add esp, 0x474
        return R.ret(0); // 9227ce: ret 
      default: throw new Error(`f_9226c0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
