// 0x570390 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 4a1c50=1tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=1t, 945501=2
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_570390(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x570390;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x570390:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 570390: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 570396: push ebx
        R.push((R.esi >>> 0)); // 570397: push esi
        R.esi = ((R.ecx >>> 0)) | 0; // 570398: mov esi, ecx
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 57039a: xor ebx, ebx
        R.eax = (R.m.u32(((R.esi + 0xa7) | 0) >>> 0)) | 0; // 57039c: mov eax, dword ptr [esi + 0xa7]
        R.m.w32(((R.esi + 0x4c) | 0) >>> 0, (R.ebx >>> 0)); // 5703a2: mov dword ptr [esi + 0x4c], ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5703a5: cmp eax, ebx
        if (R.zf) { pc = 0x5703b8; continue; } // 5703a7: je 0x5703b8
        pc = 0x5703a9; continue;
      case 0x5703a9:
        R.push((R.eax >>> 0)); // 5703a9: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5703aa: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5703af: add esp, 4
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.ebx >>> 0)); // 5703b2: mov dword ptr [esi + 0xa7], ebx
        pc = 0x5703b8; continue;
      case 0x5703b8:
        R.eax = (R.m.u32(((R.esi + 0xa3) | 0) >>> 0)) | 0; // 5703b8: mov eax, dword ptr [esi + 0xa3]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5703be: cmp eax, ebx
        if (R.zf) { pc = 0x5703d1; continue; } // 5703c0: je 0x5703d1
        pc = 0x5703c2; continue;
      case 0x5703c2:
        R.push((R.eax >>> 0)); // 5703c2: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5703c3: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5703c8: add esp, 4
        R.m.w32(((R.esi + 0xa3) | 0) >>> 0, (R.ebx >>> 0)); // 5703cb: mov dword ptr [esi + 0xa3], ebx
        pc = 0x5703d1; continue;
      case 0x5703d1:
        R.sub(R.m.u32(((R.esi + 0xad) | 0) >>> 0), (R.ebx >>> 0), 32); // 5703d1: cmp dword ptr [esi + 0xad], ebx
        if (R.zf) { pc = 0x570420; continue; } // 5703d7: je 0x570420
        pc = 0x5703d9; continue;
      case 0x5703d9:
        R.push((R.edi >>> 0)); // 5703d9: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 5703da: xor edi, edi
        R.sub(R.m.u16(((R.esi + 0x3c) | 0) >>> 0), ((R.ebx >>> 0) & 0xffff), 16); // 5703dc: cmp word ptr [esi + 0x3c], bx
        if (R.cLE) { pc = 0x57040a; continue; } // 5703e0: jle 0x57040a
        pc = 0x5703e2; continue;
      case 0x5703e2:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5703e2: mov eax, dword ptr [esi + 0xad]
        R.eax = (R.m.u32(((R.eax + R.edi * 4) | 0) >>> 0)) | 0; // 5703e8: mov eax, dword ptr [eax + edi*4]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 5703eb: cmp eax, ebx
        if (R.zf) { pc = 0x570401; continue; } // 5703ed: je 0x570401
        pc = 0x5703ef; continue;
      case 0x5703ef:
        R.push((R.eax >>> 0)); // 5703ef: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 5703f0: call 0x9452ca
        R.ecx = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 5703f5: mov ecx, dword ptr [esi + 0xad]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5703fb: add esp, 4
        R.m.w32(((R.ecx + R.edi * 4) | 0) >>> 0, (R.ebx >>> 0)); // 5703fe: mov dword ptr [ecx + edi*4], ebx
        pc = 0x570401; continue;
      case 0x570401:
        R.edx = (((R.m.u16(((R.esi + 0x3c) | 0) >>> 0)) << 16 >> 16)) | 0; // 570401: movsx edx, word ptr [esi + 0x3c]
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 570405: inc edi
        R.sub((R.edi >>> 0), (R.edx >>> 0), 32); // 570406: cmp edi, edx
        if (R.cL) { pc = 0x5703e2; continue; } // 570408: jl 0x5703e2
        pc = 0x57040a; continue;
      case 0x57040a:
        R.eax = (R.m.u32(((R.esi + 0xad) | 0) >>> 0)) | 0; // 57040a: mov eax, dword ptr [esi + 0xad]
        R.push((R.eax >>> 0)); // 570410: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 570411: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 570416: add esp, 4
        R.m.w32(((R.esi + 0xad) | 0) >>> 0, (R.ebx >>> 0)); // 570419: mov dword ptr [esi + 0xad], ebx
        R.edi = (R.pop()) | 0; // 57041f: pop edi
        pc = 0x570420; continue;
      case 0x570420:
        R.ecx = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 570420: mov ecx, dword ptr [esi + 8]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 570423: cmp ecx, ebx
        if (R.zf) { pc = 0x57042e; continue; } // 570425: je 0x57042e
        pc = 0x570427; continue;
      case 0x570427:
        R.push(0x1); // 570427: push 1
        R.call(0x4a1c50, { n: 1, thisEcx: true, calleeClean: true }); // 570429: call 0x4a1c50
        pc = 0x57042e; continue;
      case 0x57042e:
        R.ecx = (((R.m.u16(((R.esi + 0x3e) | 0) >>> 0)) << 16 >> 16)) | 0; // 57042e: movsx ecx, word ptr [esi + 0x3e]
        R.m.w16(((R.esi + 0x40) | 0) >>> 0, R.incdec(R.m.u16(((R.esi + 0x40) | 0) >>> 0), 1, 16)); // 570432: inc word ptr [esi + 0x40]
        R.push(0x6); // 570436: push 6
        R.push((R.ecx >>> 0)); // 570438: push ecx
        R.m.w8(((R.esi + 0xac) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 570439: mov byte ptr [esi + 0xac], bl
        R.m.w8(((R.esi + 0xab) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57043f: mov byte ptr [esi + 0xab], bl
        R.m.w8(((R.esi + 0xb1) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 570445: mov byte ptr [esi + 0xb1], bl
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, (R.ebx >>> 0)); // 57044b: mov dword ptr [esi + 0x45], ebx
        R.m.w8(((R.esi + 0xb2) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 57044e: mov byte ptr [esi + 0xb2], bl
        R.call(0x945501, { n: 2, thisEcx: false, calleeClean: false }); // 570454: call 0x945501
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 570459: add esp, 8
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 57045c: cmp eax, ebx
        R.m.w32(((R.esi + 0xa7) | 0) >>> 0, (R.eax >>> 0)); // 57045e: mov dword ptr [esi + 0xa7], eax
        if (!R.zf) { pc = 0x570496; continue; } // 570464: jne 0x570496
        pc = 0x570466; continue;
      case 0x570466:
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 570466: lea edx, [esp + 8]
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 57046a: lea eax, [esp + 0x108]
        R.push((R.edx >>> 0)); // 570471: push edx
        R.push((R.eax >>> 0)); // 570472: push eax
        R.push((R.ebx >>> 0)); // 570473: push ebx
        R.push((R.ebx >>> 0)); // 570474: push ebx
        R.push(0x9c42cc); // 570475: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57047a: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57047f: add esp, 0x14
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 570482: lea ecx, [esp + 8]
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 570486: lea edx, [esp + 0x108]
        R.push(0x372); // 57048d: push 0x372
        R.push((R.ecx >>> 0)); // 570492: push ecx
        R.push((R.edx >>> 0)); // 570493: push edx
        pc = 0x570510; continue; // 570494: jmp 0x570510
      case 0x570496:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 570496: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 570498: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x8c) | 0) >>> 0)); // 57049a: call dword ptr [eax + 0x8c]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5704a0: test eax, eax
        if (!R.cL) { pc = 0x5704d4; continue; } // 5704a2: jge 0x5704d4
        pc = 0x5704a4; continue;
      case 0x5704a4:
        R.ecx = (((R.esp + 0x108) | 0)) | 0; // 5704a4: lea ecx, [esp + 0x108]
        R.edx = (((R.esp + 0x8) | 0)) | 0; // 5704ab: lea edx, [esp + 8]
        R.push((R.ecx >>> 0)); // 5704af: push ecx
        R.push((R.edx >>> 0)); // 5704b0: push edx
        R.push((R.ebx >>> 0)); // 5704b1: push ebx
        R.push((R.ebx >>> 0)); // 5704b2: push ebx
        R.push(0x9c42cc); // 5704b3: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5704b8: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5704bd: add esp, 0x14
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5704c0: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5704c7: lea ecx, [esp + 8]
        R.push(0x379); // 5704cb: push 0x379
        R.push((R.eax >>> 0)); // 5704d0: push eax
        R.push((R.ecx >>> 0)); // 5704d1: push ecx
        pc = 0x570510; continue; // 5704d2: jmp 0x570510
      case 0x5704d4:
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 5704d4: mov edx, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 5704d6: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x94) | 0) >>> 0)); // 5704d8: call dword ptr [edx + 0x94]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5704de: test eax, eax
        if (!R.cL) { pc = 0x57053e; continue; } // 5704e0: jge 0x57053e
        pc = 0x5704e2; continue;
      case 0x5704e2:
        R.eax = (((R.esp + 0x108) | 0)) | 0; // 5704e2: lea eax, [esp + 0x108]
        R.ecx = (((R.esp + 0x8) | 0)) | 0; // 5704e9: lea ecx, [esp + 8]
        R.push((R.eax >>> 0)); // 5704ed: push eax
        R.push((R.ecx >>> 0)); // 5704ee: push ecx
        R.push((R.ebx >>> 0)); // 5704ef: push ebx
        R.push((R.ebx >>> 0)); // 5704f0: push ebx
        R.push(0x9c42cc); // 5704f1: push 0x9c42cc
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5704f6: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5704fb: add esp, 0x14
        R.edx = (((R.esp + 0x108) | 0)) | 0; // 5704fe: lea edx, [esp + 0x108]
        R.eax = (((R.esp + 0x8) | 0)) | 0; // 570505: lea eax, [esp + 8]
        R.push(0x380); // 570509: push 0x380
        R.push((R.edx >>> 0)); // 57050e: push edx
        R.push((R.eax >>> 0)); // 57050f: push eax
        pc = 0x570510; continue;
      case 0x570510:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 570510: call 0x90d130
        R.push((R.eax >>> 0)); // 570515: push eax
        R.push(0x9870e8); // 570516: push 0x9870e8
        R.push(0xae24d0); // 57051b: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 570520: call 0x944c9f
        R.push((R.ebx >>> 0)); // 570525: push ebx
        R.push(0xae24d0); // 570526: push 0xae24d0
        R.push(0x9870e0); // 57052b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 570530: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 570535: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.ebx >>> 0)); // 570538: mov dword ptr [0xb67a34], ebx
        pc = 0x57053e; continue;
      case 0x57053e:
        R.esi = (R.pop()) | 0; // 57053e: pop esi
        R.ebx = (R.pop()) | 0; // 57053f: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 570540: add esp, 0x200
        return R.ret(0); // 570546: ret 
      default: throw new Error(`f_570390: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
