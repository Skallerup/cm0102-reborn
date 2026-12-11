// 0x7fc150 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 66f4e0=3, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7fc150(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7fc150;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7fc150:
        R.eax = ((R.eax & 0xffffff00) | (((R.m.u8(((R.esp + 0x4) | 0) >>> 0)) & 0xff) << 0)) | 0; // 7fc150: mov al, byte ptr [esp + 4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 7fc154: sub esp, 0x200
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7fc15a: test al, al
        if (R.cL) { pc = 0x7fc1fe; continue; } // 7fc15c: jl 0x7fc1fe
        pc = 0x7fc162; continue;
      case 0x7fc162:
        R.sub(((R.eax >>> 0) & 0xff), 0x9, 8); // 7fc162: cmp al, 9
        if (!R.cLE) { pc = 0x7fc1fe; continue; } // 7fc164: jg 0x7fc1fe
        pc = 0x7fc16a; continue;
      case 0x7fc16a:
        R.ecx = (R.m.u32(((R.esp + 0x208) | 0) >>> 0)) | 0; // 7fc16a: mov ecx, dword ptr [esp + 0x208]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7fc171: test ecx, ecx
        if (R.zf) { pc = 0x7fc1fe; continue; } // 7fc173: je 0x7fc1fe
        pc = 0x7fc179; continue;
      case 0x7fc179:
        R.sub(R.m.u32(((R.esp + 0x20c) | 0) >>> 0), 0x32, 32); // 7fc179: cmp dword ptr [esp + 0x20c], 0x32
        if (R.cL) { pc = 0x7fc1fe; continue; } // 7fc181: jl 0x7fc1fe
        pc = 0x7fc183; continue;
      case 0x7fc183:
        R.logic(((R.eax >>> 0) & 0xff) & ((R.eax >>> 0) & 0xff), 8); // 7fc183: test al, al
        if (!R.zf) { pc = 0x7fc1a1; continue; } // 7fc185: jne 0x7fc1a1
        pc = 0x7fc187; continue;
      case 0x7fc187:
        R.push(0xa7dd94); // 7fc187: push 0xa7dd94
        R.push((R.ecx >>> 0)); // 7fc18c: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7fc18d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7fc192: add esp, 8
        R.eax = (0x1) | 0; // 7fc195: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fc19a: add esp, 0x200
        return R.ret(0); // 7fc1a0: ret 
      case 0x7fc1a1:
        R.sub(((R.eax >>> 0) & 0xff), 0x1, 8); // 7fc1a1: cmp al, 1
        if (!R.zf) { pc = 0x7fc1bf; continue; } // 7fc1a3: jne 0x7fc1bf
        pc = 0x7fc1a5; continue;
      case 0x7fc1a5:
        R.push(0xa7dd84); // 7fc1a5: push 0xa7dd84
        R.push((R.ecx >>> 0)); // 7fc1aa: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7fc1ab: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7fc1b0: add esp, 8
        R.eax = (0x1) | 0; // 7fc1b3: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fc1b8: add esp, 0x200
        return R.ret(0); // 7fc1be: ret 
      case 0x7fc1bf:
        R.sub(((R.eax >>> 0) & 0xff), 0x2, 8); // 7fc1bf: cmp al, 2
        if (!R.zf) { pc = 0x7fc1dd; continue; } // 7fc1c1: jne 0x7fc1dd
        pc = 0x7fc1c3; continue;
      case 0x7fc1c3:
        R.push(0xa7dd74); // 7fc1c3: push 0xa7dd74
        R.push((R.ecx >>> 0)); // 7fc1c8: push ecx
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 7fc1c9: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 7fc1ce: add esp, 8
        R.eax = (0x1) | 0; // 7fc1d1: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fc1d6: add esp, 0x200
        return R.ret(0); // 7fc1dc: ret 
      case 0x7fc1dd:
        R.eax = (((((R.eax >>> 0) & 0xff)) << 24 >> 24)) | 0; // 7fc1dd: movsx eax, al
        R.eax = (R.sub((R.eax >>> 0), 0x2, 32)) | 0; // 7fc1e0: sub eax, 2
        R.push((R.eax >>> 0)); // 7fc1e3: push eax
        R.push(0xa7dd5c); // 7fc1e4: push 0xa7dd5c
        R.push((R.ecx >>> 0)); // 7fc1e9: push ecx
        R.call(0x66f4e0, { n: 3, thisEcx: false, calleeClean: false }); // 7fc1ea: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7fc1ef: add esp, 0xc
        R.eax = (0x1) | 0; // 7fc1f2: mov eax, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fc1f7: add esp, 0x200
        return R.ret(0); // 7fc1fd: ret 
      case 0x7fc1fe:
        R.ecx = (((R.esp) | 0)) | 0; // 7fc1fe: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 7fc202: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 7fc209: push ecx
        R.push((R.edx >>> 0)); // 7fc20a: push edx
        R.push(0x0); // 7fc20b: push 0
        R.push(0x0); // 7fc20d: push 0
        R.push(0xa7b094); // 7fc20f: push 0xa7b094
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 7fc214: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7fc219: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 7fc21c: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 7fc220: lea ecx, [esp + 0x100]
        R.push(0xd16); // 7fc227: push 0xd16
        R.push((R.eax >>> 0)); // 7fc22c: push eax
        R.push((R.ecx >>> 0)); // 7fc22d: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 7fc22e: call 0x90d130
        R.push((R.eax >>> 0)); // 7fc233: push eax
        R.push(0x9870e8); // 7fc234: push 0x9870e8
        R.push(0xae24d0); // 7fc239: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 7fc23e: call 0x944c9f
        R.push(0x0); // 7fc243: push 0
        R.push(0xae24d0); // 7fc245: push 0xae24d0
        R.push(0x9870e0); // 7fc24a: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 7fc24f: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 7fc254: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 7fc257: mov dword ptr [0xb67a34], 0
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7fc261: xor eax, eax
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 7fc263: add esp, 0x200
        return R.ret(0); // 7fc269: ret 
      default: throw new Error(`f_7fc150: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
