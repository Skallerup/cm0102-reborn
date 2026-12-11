// 0x418440 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 418670=1tc, 68d020=0t, 68d040=0t, 944c94=1, 944cf1=1, 9452ca=1t, 945501=0
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_418440(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x418440;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x418440:
        R.eax = (0) | 0; // 418440: mov eax, dword ptr fs:[0]
        R.push(0xffffffff); // 418446: push -1
        R.push(0x953e42); // 418448: push 0x953e42
        R.push((R.eax >>> 0)); // 41844d: push eax
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 41844e: mov eax, dword ptr [esp + 0x10]
        /* fs */ // 418452: mov dword ptr fs:[0], esp
        R.push((R.ebx >>> 0)); // 418459: push ebx
        R.push((R.esi >>> 0)); // 41845a: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 41845b: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 41845d: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 41845f: cmp eax, ebx
        R.push((R.edi >>> 0)); // 418461: push edi
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 418462: mov dword ptr [esi + 0xc], ebx
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 418465: mov dword ptr [esi], ebx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.ebx >>> 0)); // 418467: mov dword ptr [esi + 4], ebx
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.ebx >>> 0)); // 41846a: mov dword ptr [esi + 8], ebx
        if (R.zf) { pc = 0x41853c; continue; } // 41846d: je 0x41853c
        pc = 0x418473; continue;
      case 0x418473:
        R.push((R.eax >>> 0)); // 418473: push eax
        R.call(0x418670, { n: 1, thisEcx: true, calleeClean: true }); // 418474: call 0x418670
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 418479: test al, al
        if (!R.zf) { pc = 0x4185cf; continue; } // 41847b: jne 0x4185cf
        pc = 0x418481; continue;
      case 0x418481:
        R.eax = (R.m.u32(((R.esi + 0xc) | 0) >>> 0)) | 0; // 418481: mov eax, dword ptr [esi + 0xc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 418484: cmp eax, ebx
        if (R.zf) { pc = 0x418494; continue; } // 418486: je 0x418494
        pc = 0x418488; continue;
      case 0x418488:
        R.push((R.eax >>> 0)); // 418488: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 418489: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 41848e: add esp, 4
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.ebx >>> 0)); // 418491: mov dword ptr [esi + 0xc], ebx
        pc = 0x418494; continue;
      case 0x418494:
        R.edi = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 418494: mov edi, dword ptr [esi]
        R.sub((R.edi >>> 0), (R.ebx >>> 0), 32); // 418496: cmp edi, ebx
        if (R.zf) { pc = 0x4184ac; continue; } // 418498: je 0x4184ac
        pc = 0x41849a; continue;
      case 0x41849a:
        R.ecx = ((R.edi >>> 0)) | 0; // 41849a: mov ecx, edi
        R.call(0x68d040, { n: 0, thisEcx: true, calleeClean: false }); // 41849c: call 0x68d040
        R.push((R.edi >>> 0)); // 4184a1: push edi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 4184a2: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4184a7: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.ebx >>> 0)); // 4184aa: mov dword ptr [esi], ebx
        pc = 0x4184ac; continue;
      case 0x4184ac:
        R.eax = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 4184ac: mov eax, dword ptr [0xae2364]
        R.push(0x1); // 4184b1: push 1
        R.push((R.eax >>> 0)); // 4184b3: push eax
        R.call(0x945501, { n: 0, thisEcx: false, calleeClean: false }); // 4184b4: call 0x945501
        R.push(0xe); // 4184b9: push 0xe
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 4184bb: mov dword ptr [esi + 0xc], eax
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 4184be: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4184c3: add esp, 0xc
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4184c6: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4184ca: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.ebx >>> 0)); // 4184cc: mov dword ptr [esp + 0x14], ebx
        if (R.zf) { pc = 0x4184db; continue; } // 4184d0: je 0x4184db
        pc = 0x4184d2; continue;
      case 0x4184d2:
        R.ecx = ((R.eax >>> 0)) | 0; // 4184d2: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4184d4: call 0x68d020
        pc = 0x4184dd; continue; // 4184d9: jmp 0x4184dd
      case 0x4184db:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4184db: xor eax, eax
        pc = 0x4184dd; continue;
      case 0x4184dd:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 4184dd: or edi, 0xffffffff
        R.push(0xe); // 4184e0: push 0xe
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4184e2: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 4184e6: mov dword ptr [esi], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4184e8: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4184ed: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4184f0: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4184f4: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x1); // 4184f6: mov dword ptr [esp + 0x14], 1
        if (R.zf) { pc = 0x418509; continue; } // 4184fe: je 0x418509
        pc = 0x418500; continue;
      case 0x418500:
        R.ecx = ((R.eax >>> 0)) | 0; // 418500: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 418502: call 0x68d020
        pc = 0x41850b; continue; // 418507: jmp 0x41850b
      case 0x418509:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 418509: xor eax, eax
        pc = 0x41850b; continue;
      case 0x41850b:
        R.push(0xe); // 41850b: push 0xe
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 41850d: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 418511: mov dword ptr [esi + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 418514: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 418519: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 41851c: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 418520: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x2); // 418522: mov dword ptr [esp + 0x14], 2
        if (R.zf) { pc = 0x4185ca; continue; } // 41852a: je 0x4185ca
        pc = 0x418530; continue;
      case 0x418530:
        R.ecx = ((R.eax >>> 0)) | 0; // 418530: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 418532: call 0x68d020
        pc = 0x4185cc; continue; // 418537: jmp 0x4185cc
      case 0x41853c:
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 41853c: mov ecx, dword ptr [0xae2364]
        R.push(0x1); // 418542: push 1
        R.push((R.ecx >>> 0)); // 418544: push ecx
        R.call(0x945501, { n: 0, thisEcx: false, calleeClean: false }); // 418545: call 0x945501
        R.push(0xe); // 41854a: push 0xe
        R.m.w32(((R.esi + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 41854c: mov dword ptr [esi + 0xc], eax
        R.call(0x944cf1, { n: 3, thisEcx: false, calleeClean: false }); // 41854f: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 418554: add esp, 0xc
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 418557: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 41855b: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x3); // 41855d: mov dword ptr [esp + 0x14], 3
        if (R.zf) { pc = 0x418570; continue; } // 418565: je 0x418570
        pc = 0x418567; continue;
      case 0x418567:
        R.ecx = ((R.eax >>> 0)) | 0; // 418567: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 418569: call 0x68d020
        pc = 0x418572; continue; // 41856e: jmp 0x418572
      case 0x418570:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 418570: xor eax, eax
        pc = 0x418572; continue;
      case 0x418572:
        R.edi = (R.logic((R.edi >>> 0) | 0xffffffff, 32)) | 0; // 418572: or edi, 0xffffffff
        R.push(0xe); // 418575: push 0xe
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 418577: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 41857b: mov dword ptr [esi], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 41857d: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 418582: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 418585: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 418589: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x4); // 41858b: mov dword ptr [esp + 0x14], 4
        if (R.zf) { pc = 0x41859e; continue; } // 418593: je 0x41859e
        pc = 0x418595; continue;
      case 0x418595:
        R.ecx = ((R.eax >>> 0)) | 0; // 418595: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 418597: call 0x68d020
        pc = 0x4185a0; continue; // 41859c: jmp 0x4185a0
      case 0x41859e:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 41859e: xor eax, eax
        pc = 0x4185a0; continue;
      case 0x4185a0:
        R.push(0xe); // 4185a0: push 0xe
        R.m.w32(((R.esp + 0x18) | 0) >>> 0, (R.edi >>> 0)); // 4185a2: mov dword ptr [esp + 0x18], edi
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.eax >>> 0)); // 4185a6: mov dword ptr [esi + 4], eax
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 4185a9: call 0x944cf1
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 4185ae: add esp, 4
        R.m.w32(((R.esp + 0x1c) | 0) >>> 0, (R.eax >>> 0)); // 4185b1: mov dword ptr [esp + 0x1c], eax
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 4185b5: cmp eax, ebx
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, 0x5); // 4185b7: mov dword ptr [esp + 0x14], 5
        if (R.zf) { pc = 0x4185ca; continue; } // 4185bf: je 0x4185ca
        pc = 0x4185c1; continue;
      case 0x4185c1:
        R.ecx = ((R.eax >>> 0)) | 0; // 4185c1: mov ecx, eax
        R.call(0x68d020, { n: 0, thisEcx: true, calleeClean: false }); // 4185c3: call 0x68d020
        pc = 0x4185cc; continue; // 4185c8: jmp 0x4185cc
      case 0x4185ca:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 4185ca: xor eax, eax
        pc = 0x4185cc; continue;
      case 0x4185cc:
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 4185cc: mov dword ptr [esi + 8], eax
        pc = 0x4185cf; continue;
      case 0x4185cf:
        R.ecx = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 4185cf: mov ecx, dword ptr [esp + 0xc]
        R.eax = ((R.esi >>> 0)) | 0; // 4185d3: mov eax, esi
        R.edi = (R.pop()) | 0; // 4185d5: pop edi
        R.esi = (R.pop()) | 0; // 4185d6: pop esi
        /* fs */ // 4185d7: mov dword ptr fs:[0], ecx
        R.ebx = (R.pop()) | 0; // 4185de: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 4185df: add esp, 0xc
        return R.ret(1); // 4185e2: ret 4
      default: throw new Error(`f_418440: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
