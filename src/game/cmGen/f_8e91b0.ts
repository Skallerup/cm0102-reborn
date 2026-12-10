// 0x8e91b0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4ae660=1tc, 6181d0=4t, 66f4e0=2, 785830=1tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_8e91b0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x8e91b0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x8e91b0:
        R.esp = (R.sub((R.esp >>> 0), 0x64, 32)) | 0; // 8e91b0: sub esp, 0x64
        R.push((R.ebx >>> 0)); // 8e91b3: push ebx
        R.push((R.esi >>> 0)); // 8e91b4: push esi
        R.esi = (R.m.u32(((R.esp + 0x70) | 0) >>> 0)) | 0; // 8e91b5: mov esi, dword ptr [esp + 0x70]
        R.push(0x1); // 8e91b9: push 1
        R.ecx = ((R.esi >>> 0)) | 0; // 8e91bb: mov ecx, esi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 8e91bd: call 0x785830
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 8e91c2: mov bl, al
        R.eax = (R.m.u32(((R.esp + 0x74) | 0) >>> 0)) | 0; // 8e91c4: mov eax, dword ptr [esp + 0x74]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 8e91c8: test eax, eax
        if (R.zf) { pc = 0x8e92f5; continue; } // 8e91ca: je 0x8e92f5
        pc = 0x8e91d0; continue;
      case 0x8e91d0:
        R.push(0x5); // 8e91d0: push 5
        R.ecx = ((R.esi >>> 0)) | 0; // 8e91d2: mov ecx, esi
        R.call(0x785830, { n: 1, thisEcx: true, calleeClean: true }); // 8e91d4: call 0x785830
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e91d9: test bl, bl
        if (!R.zf) { pc = 0x8e921f; continue; } // 8e91db: jne 0x8e921f
        pc = 0x8e91dd; continue;
      case 0x8e91dd:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e91dd: lea edx, [eax + eax*8]
        R.push(0x2); // 8e91e0: push 2
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e91e2: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e91e5: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8e91e7: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e91ec: lea ecx, [esp + 0xc]
        R.push(0x64); // 8e91f0: push 0x64
        R.push((R.ecx >>> 0)); // 8e91f2: push ecx
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8e91f3: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8e91f6: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8e91f7: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8e91fc: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8e91ff: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e9203: push edx
        R.push(0x64); // 8e9204: push 0x64
        R.push(0x64); // 8e9206: push 0x64
        R.push(0x98a020); // 8e9208: push 0x98a020
        R.push(0xde1f64); // 8e920d: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 8e9212: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e9217: add esp, 0x14
        pc = 0x8e932f; continue; // 8e921a: jmp 0x8e932f
      case 0x8e921f:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 8e921f: cmp bl, 1
        if (!R.zf) { pc = 0x8e9266; continue; } // 8e9222: jne 0x8e9266
        pc = 0x8e9224; continue;
      case 0x8e9224:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e9224: lea edx, [eax + eax*8]
        R.push(0x2); // 8e9227: push 2
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e9229: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e922c: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8e922e: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e9233: lea ecx, [esp + 0xc]
        R.push(0x64); // 8e9237: push 0x64
        R.push((R.ecx >>> 0)); // 8e9239: push ecx
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8e923a: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8e923d: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8e923e: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8e9243: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8e9246: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e924a: push edx
        R.push(0x64); // 8e924b: push 0x64
        R.push(0x64); // 8e924d: push 0x64
        R.push(0x989f20); // 8e924f: push 0x989f20
        R.push(0xde1f64); // 8e9254: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 8e9259: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e925e: add esp, 0x14
        pc = 0x8e932f; continue; // 8e9261: jmp 0x8e932f
      case 0x8e9266:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 8e9266: cmp bl, 2
        if (!R.zf) { pc = 0x8e92ad; continue; } // 8e9269: jne 0x8e92ad
        pc = 0x8e926b; continue;
      case 0x8e926b:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e926b: lea edx, [eax + eax*8]
        R.push(0x2); // 8e926e: push 2
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e9270: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e9273: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8e9275: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e927a: lea ecx, [esp + 0xc]
        R.push(0x64); // 8e927e: push 0x64
        R.push((R.ecx >>> 0)); // 8e9280: push ecx
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8e9281: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8e9284: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8e9285: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8e928a: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8e928d: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e9291: push edx
        R.push(0x64); // 8e9292: push 0x64
        R.push(0x64); // 8e9294: push 0x64
        R.push(0x989e70); // 8e9296: push 0x989e70
        R.push(0xde1f64); // 8e929b: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 8e92a0: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e92a5: add esp, 0x14
        pc = 0x8e932f; continue; // 8e92a8: jmp 0x8e932f
      case 0x8e92ad:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 8e92ad: cmp bl, 3
        if (!R.zf) { pc = 0x8e933d; continue; } // 8e92b0: jne 0x8e933d
        pc = 0x8e92b6; continue;
      case 0x8e92b6:
        R.edx = (((R.eax + R.eax * 8) | 0)) | 0; // 8e92b6: lea edx, [eax + eax*8]
        R.push(0x2); // 8e92b9: push 2
        R.edx = (R.shl((R.edx >>> 0), 0x4, 32)) | 0; // 8e92bb: shl edx, 4
        R.edx = (R.add((R.edx >>> 0), (R.eax >>> 0), 32)) | 0; // 8e92be: add edx, eax
        R.eax = (R.m.u32(((0xae23a8) | 0) >>> 0)) | 0; // 8e92c0: mov eax, dword ptr [0xae23a8]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 8e92c5: lea ecx, [esp + 0xc]
        R.push(0x64); // 8e92c9: push 0x64
        R.push((R.ecx >>> 0)); // 8e92cb: push ecx
        R.ecx = (((R.eax + R.edx * 2) | 0)) | 0; // 8e92cc: lea ecx, [eax + edx*2]
        R.push((R.ecx >>> 0)); // 8e92cf: push ecx
        R.call(0x6181d0, { n: 4, thisEcx: true, calleeClean: false }); // 8e92d0: call 0x6181d0
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 8e92d5: add esp, 0x10
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 8e92d8: lea edx, [esp + 8]
        R.push((R.edx >>> 0)); // 8e92dc: push edx
        R.push(0x64); // 8e92dd: push 0x64
        R.push(0x64); // 8e92df: push 0x64
        R.push(0x98a148); // 8e92e1: push 0x98a148
        R.push(0xde1f64); // 8e92e6: push 0xde1f64
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 8e92eb: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 8e92f0: add esp, 0x14
        pc = 0x8e932f; continue; // 8e92f3: jmp 0x8e932f
      case 0x8e92f5:
        R.logic(((R.ebx >>> 0) & 0xff) & ((R.ebx >>> 0) & 0xff), 8); // 8e92f5: test bl, bl
        if (!R.zf) { pc = 0x8e9300; continue; } // 8e92f7: jne 0x8e9300
        pc = 0x8e92f9; continue;
      case 0x8e92f9:
        R.push(0xa9e3a0); // 8e92f9: push 0xa9e3a0
        pc = 0x8e9322; continue; // 8e92fe: jmp 0x8e9322
      case 0x8e9300:
        R.sub(((R.ebx >>> 0) & 0xff), 0x1, 8); // 8e9300: cmp bl, 1
        if (!R.zf) { pc = 0x8e930c; continue; } // 8e9303: jne 0x8e930c
        pc = 0x8e9305; continue;
      case 0x8e9305:
        R.push(0xa9e388); // 8e9305: push 0xa9e388
        pc = 0x8e9322; continue; // 8e930a: jmp 0x8e9322
      case 0x8e930c:
        R.sub(((R.ebx >>> 0) & 0xff), 0x2, 8); // 8e930c: cmp bl, 2
        if (!R.zf) { pc = 0x8e9318; continue; } // 8e930f: jne 0x8e9318
        pc = 0x8e9311; continue;
      case 0x8e9311:
        R.push(0xa9e368); // 8e9311: push 0xa9e368
        pc = 0x8e9322; continue; // 8e9316: jmp 0x8e9322
      case 0x8e9318:
        R.sub(((R.ebx >>> 0) & 0xff), 0x3, 8); // 8e9318: cmp bl, 3
        if (!R.zf) { pc = 0x8e933d; continue; } // 8e931b: jne 0x8e933d
        pc = 0x8e931d; continue;
      case 0x8e931d:
        R.push(0xa9e34c); // 8e931d: push 0xa9e34c
        pc = 0x8e9322; continue;
      case 0x8e9322:
        R.push(0xde1f64); // 8e9322: push 0xde1f64
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 8e9327: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 8e932c: add esp, 8
        pc = 0x8e932f; continue;
      case 0x8e932f:
        R.ecx = (R.m.u32(((R.esp + 0x78) | 0) >>> 0)) | 0; // 8e932f: mov ecx, dword ptr [esp + 0x78]
        R.push(0xde1f64); // 8e9333: push 0xde1f64
        R.call(0x4ae660, { n: 1, thisEcx: true, calleeClean: true }); // 8e9338: call 0x4ae660
        pc = 0x8e933d; continue;
      case 0x8e933d:
        R.esi = (R.pop()) | 0; // 8e933d: pop esi
        R.ebx = (R.pop()) | 0; // 8e933e: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x64, 32)) | 0; // 8e933f: add esp, 0x64
        return R.ret(3); // 8e9342: ret 0xc
      default: throw new Error(`f_8e91b0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
