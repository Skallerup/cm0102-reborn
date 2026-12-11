// 0x57c1d0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 57b530=1tc, 57b910=2tc, 57c320=0t, 5e8290=9, 6827d0=1tc, 6835c0=0t, 90d130=0, 944c9f=0, 944cff=5t, 9452ca=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_57c1d0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x57c1d0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x57c1d0:
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 57c1d0: sub esp, 0x200
        R.push((R.ebx >>> 0)); // 57c1d6: push ebx
        R.push((R.esi >>> 0)); // 57c1d7: push esi
        R.push((R.edi >>> 0)); // 57c1d8: push edi
        R.esi = ((R.ecx >>> 0)) | 0; // 57c1d9: mov esi, ecx
        R.call(0x57c320, { n: 0, thisEcx: true, calleeClean: false }); // 57c1db: call 0x57c320
        R.ebx = ((R.eax >>> 0)) | 0; // 57c1e0: mov ebx, eax
        R.ecx = ((R.esi >>> 0)) | 0; // 57c1e2: mov ecx, esi
        R.push((R.ebx >>> 0)); // 57c1e4: push ebx
        R.call(0x57b530, { n: 1, thisEcx: true, calleeClean: true }); // 57c1e5: call 0x57b530
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57c1ea: test eax, eax
        if (!R.zf) { pc = 0x57c223; continue; } // 57c1ec: jne 0x57c223
        pc = 0x57c1ee; continue;
      case 0x57c1ee:
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57c1ee: lea eax, [esp + 0xc]
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57c1f2: lea ecx, [esp + 0x10c]
        R.push((R.eax >>> 0)); // 57c1f9: push eax
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57c1fa: xor edi, edi
        R.push((R.ecx >>> 0)); // 57c1fc: push ecx
        R.push((R.edi >>> 0)); // 57c1fd: push edi
        R.push((R.edi >>> 0)); // 57c1fe: push edi
        R.push(0x9c4638); // 57c1ff: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57c204: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57c209: add esp, 0x14
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57c20c: lea edx, [esp + 0xc]
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57c210: lea eax, [esp + 0x10c]
        R.push(0x37a); // 57c217: push 0x37a
        R.push((R.edx >>> 0)); // 57c21c: push edx
        R.push((R.eax >>> 0)); // 57c21d: push eax
        pc = 0x57c2a3; continue; // 57c21e: jmp 0x57c2a3
      case 0x57c223:
        R.ecx = ((R.esi >>> 0)) | 0; // 57c223: mov ecx, esi
        R.call(0x6835c0, { n: 0, thisEcx: true, calleeClean: false }); // 57c225: call 0x6835c0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57c22a: test eax, eax
        if (!R.zf) { pc = 0x57c260; continue; } // 57c22c: jne 0x57c260
        pc = 0x57c22e; continue;
      case 0x57c22e:
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57c22e: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57c235: lea edx, [esp + 0xc]
        R.push((R.ecx >>> 0)); // 57c239: push ecx
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57c23a: xor edi, edi
        R.push((R.edx >>> 0)); // 57c23c: push edx
        R.push((R.edi >>> 0)); // 57c23d: push edi
        R.push((R.edi >>> 0)); // 57c23e: push edi
        R.push(0x9c4638); // 57c23f: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57c244: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57c249: add esp, 0x14
        R.eax = (((R.esp + 0x10c) | 0)) | 0; // 57c24c: lea eax, [esp + 0x10c]
        R.ecx = (((R.esp + 0xc) | 0)) | 0; // 57c253: lea ecx, [esp + 0xc]
        R.push(0x380); // 57c257: push 0x380
        R.push((R.eax >>> 0)); // 57c25c: push eax
        R.push((R.ecx >>> 0)); // 57c25d: push ecx
        pc = 0x57c2a3; continue; // 57c25e: jmp 0x57c2a3
      case 0x57c260:
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 57c260: xor edi, edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57c262: mov ecx, esi
        R.push((R.edi >>> 0)); // 57c264: push edi
        R.m.w32(((R.esi + 0x45) | 0) >>> 0, 0x1); // 57c265: mov dword ptr [esi + 0x45], 1
        R.call(0x6827d0, { n: 1, thisEcx: true, calleeClean: true }); // 57c26c: call 0x6827d0
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 57c271: test eax, eax
        if (!R.zf) { pc = 0x57c2db; continue; } // 57c273: jne 0x57c2db
        pc = 0x57c275; continue;
      case 0x57c275:
        R.edx = (((R.esp + 0x10c) | 0)) | 0; // 57c275: lea edx, [esp + 0x10c]
        R.eax = (((R.esp + 0xc) | 0)) | 0; // 57c27c: lea eax, [esp + 0xc]
        R.push((R.edx >>> 0)); // 57c280: push edx
        R.push((R.eax >>> 0)); // 57c281: push eax
        R.push((R.edi >>> 0)); // 57c282: push edi
        R.push((R.edi >>> 0)); // 57c283: push edi
        R.push(0x9c4638); // 57c284: push 0x9c4638
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 57c289: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 57c28e: add esp, 0x14
        R.ecx = (((R.esp + 0x10c) | 0)) | 0; // 57c291: lea ecx, [esp + 0x10c]
        R.edx = (((R.esp + 0xc) | 0)) | 0; // 57c298: lea edx, [esp + 0xc]
        R.push(0x39b); // 57c29c: push 0x39b
        R.push((R.ecx >>> 0)); // 57c2a1: push ecx
        R.push((R.edx >>> 0)); // 57c2a2: push edx
        pc = 0x57c2a3; continue;
      case 0x57c2a3:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 57c2a3: call 0x90d130
        R.push((R.eax >>> 0)); // 57c2a8: push eax
        R.push(0x9870e8); // 57c2a9: push 0x9870e8
        R.push(0xae24d0); // 57c2ae: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 57c2b3: call 0x944c9f
        R.push((R.edi >>> 0)); // 57c2b8: push edi
        R.push(0xae24d0); // 57c2b9: push 0xae24d0
        R.push(0x9870e0); // 57c2be: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 57c2c3: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 57c2c8: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, (R.edi >>> 0)); // 57c2cb: mov dword ptr [0xb67a34], edi
        R.edi = (R.pop()) | 0; // 57c2d1: pop edi
        R.esi = (R.pop()) | 0; // 57c2d2: pop esi
        R.ebx = (R.pop()) | 0; // 57c2d3: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57c2d4: add esp, 0x200
        return R.ret(0); // 57c2da: ret 
      case 0x57c2db:
        R.push((R.ebx >>> 0)); // 57c2db: push ebx
        R.push((R.edi >>> 0)); // 57c2dc: push edi
        R.ecx = ((R.esi >>> 0)) | 0; // 57c2dd: mov ecx, esi
        R.call(0x57b910, { n: 2, thisEcx: true, calleeClean: true }); // 57c2df: call 0x57b910
        R.edi = (R.incdec((R.edi >>> 0), 1, 32)) | 0; // 57c2e4: inc edi
        R.sub((R.edi >>> 0), 0x3, 32); // 57c2e5: cmp edi, 3
        if (R.cL) { pc = 0x57c2db; continue; } // 57c2e8: jl 0x57c2db
        pc = 0x57c2ea; continue;
      case 0x57c2ea:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57c2ea: mov eax, dword ptr [esi]
        R.ecx = ((R.esi >>> 0)) | 0; // 57c2ec: mov ecx, esi
        R.callInd(R.m.u32(((R.eax + 0x5c) | 0) >>> 0)); // 57c2ee: call dword ptr [eax + 0x5c]
        R.ecx = (R.m.u32(((R.esi + 0xba) | 0) >>> 0)) | 0; // 57c2f1: mov ecx, dword ptr [esi + 0xba]
        R.push((R.ecx >>> 0)); // 57c2f7: push ecx
        R.call(0x9452ca, { n: 0, thisEcx: true, calleeClean: false }); // 57c2f8: call 0x9452ca
        R.push((R.ebx >>> 0)); // 57c2fd: push ebx
        R.call(0x9452ca, { n: 2, thisEcx: true, calleeClean: false }); // 57c2fe: call 0x9452ca
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 57c303: mov edx, dword ptr [esi]
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 57c305: add esp, 8
        R.ecx = ((R.esi >>> 0)) | 0; // 57c308: mov ecx, esi
        R.callInd(R.m.u32(((R.edx + 0x8c) | 0) >>> 0)); // 57c30a: call dword ptr [edx + 0x8c]
        R.edi = (R.pop()) | 0; // 57c310: pop edi
        R.esi = (R.pop()) | 0; // 57c311: pop esi
        R.ebx = (R.pop()) | 0; // 57c312: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 57c313: add esp, 0x200
        return R.ret(0); // 57c319: ret 
      default: throw new Error(`f_57c1d0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
