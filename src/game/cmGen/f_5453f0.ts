// 0x5453f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 544fc0=0t, 944cf1=1
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5453f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5453f0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x5453f0:
        R.push(0xffffffff); // 5453f0: push -1
        R.push(0x95795b); // 5453f2: push 0x95795b
        R.eax = (0) | 0; // 5453f7: mov eax, dword ptr fs:[0]
        R.push((R.eax >>> 0)); // 5453fd: push eax
        /* fs */ // 5453fe: mov dword ptr fs:[0], esp
        R.push((R.ecx >>> 0)); // 545405: push ecx
        R.eax = (R.m.u32(((0x9b5984) | 0) >>> 0)) | 0; // 545406: mov eax, dword ptr [0x9b5984]
        R.push((R.edi >>> 0)); // 54540b: push edi
        R.edi = (R.logic((R.edi >>> 0) ^ (R.edi >>> 0), 32)) | 0; // 54540c: xor edi, edi
        R.sub((R.eax >>> 0), (R.edi >>> 0), 32); // 54540e: cmp eax, edi
        if (R.zf) { pc = 0x5454a8; continue; } // 545410: je 0x5454a8
        pc = 0x545416; continue;
      case 0x545416:
        R.sub((R.eax >>> 0), 0x1, 32); // 545416: cmp eax, 1
        if (R.zf) { pc = 0x5454a8; continue; } // 545419: je 0x5454a8
        pc = 0x54541f; continue;
      case 0x54541f:
        R.edx = (R.m.u32(((0xae2408) | 0) >>> 0)) | 0; // 54541f: mov edx, dword ptr [0xae2408]
        R.sub((R.edx >>> 0), (R.edi >>> 0), 32); // 545425: cmp edx, edi
        if (!R.zf) { pc = 0x545472; continue; } // 545427: jne 0x545472
        pc = 0x545429; continue;
      case 0x545429:
        R.push((R.esi >>> 0)); // 545429: push esi
        R.push(0x40); // 54542a: push 0x40
        R.call(0x944cf1, { n: 1, thisEcx: false, calleeClean: false }); // 54542c: call 0x944cf1
        R.esi = ((R.eax >>> 0)) | 0; // 545431: mov esi, eax
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 545433: add esp, 4
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.esi >>> 0)); // 545436: mov dword ptr [esp + 8], esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 54543a: cmp esi, edi
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.edi >>> 0)); // 54543c: mov dword ptr [esp + 0x14], edi
        if (R.zf) { pc = 0x545463; continue; } // 545440: je 0x545463
        pc = 0x545442; continue;
      case 0x545442:
        R.ecx = ((R.esi >>> 0)) | 0; // 545442: mov ecx, esi
        R.m.w32(((R.esi + 0x20) | 0) >>> 0, (R.edi >>> 0)); // 545444: mov dword ptr [esi + 0x20], edi
        R.m.w32(((R.esi + 0x24) | 0) >>> 0, (R.edi >>> 0)); // 545447: mov dword ptr [esi + 0x24], edi
        R.m.w32(((R.esi + 0x28) | 0) >>> 0, (R.edi >>> 0)); // 54544a: mov dword ptr [esi + 0x28], edi
        R.m.w32(((R.esi + 0x2c) | 0) >>> 0, (R.edi >>> 0)); // 54544d: mov dword ptr [esi + 0x2c], edi
        R.m.w32(((R.esi + 0x30) | 0) >>> 0, (R.edi >>> 0)); // 545450: mov dword ptr [esi + 0x30], edi
        R.m.w32(((R.esi + 0x34) | 0) >>> 0, (R.edi >>> 0)); // 545453: mov dword ptr [esi + 0x34], edi
        R.m.w32(((R.esi + 0x38) | 0) >>> 0, (R.edi >>> 0)); // 545456: mov dword ptr [esi + 0x38], edi
        R.m.w32(((R.esi + 0x3c) | 0) >>> 0, (R.edi >>> 0)); // 545459: mov dword ptr [esi + 0x3c], edi
        R.call(0x544fc0, { n: 0, thisEcx: true, calleeClean: false }); // 54545c: call 0x544fc0
        pc = 0x545465; continue; // 545461: jmp 0x545465
      case 0x545463:
        R.esi = (R.logic((R.esi >>> 0) ^ (R.esi >>> 0), 32)) | 0; // 545463: xor esi, esi
        pc = 0x545465; continue;
      case 0x545465:
        R.edx = ((R.esi >>> 0)) | 0; // 545465: mov edx, esi
        R.sub((R.esi >>> 0), (R.edi >>> 0), 32); // 545467: cmp esi, edi
        R.m.w32(((0xae2408) | 0) >>> 0, (R.edx >>> 0)); // 545469: mov dword ptr [0xae2408], edx
        R.esi = (R.pop()) | 0; // 54546f: pop esi
        if (R.zf) { pc = 0x545496; continue; } // 545470: je 0x545496
        pc = 0x545472; continue;
      case 0x545472:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 545472: mov eax, dword ptr [esp + 0x18]
        R.edi = (R.pop()) | 0; // 545476: pop edi
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 545477: mov eax, dword ptr [eax]
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 545479: lea ecx, [eax + eax*2]
        R.ecx = (((R.ecx + R.ecx * 8) | 0)) | 0; // 54547c: lea ecx, [ecx + ecx*8]
        R.eax = (((R.eax + R.ecx * 4) | 0)) | 0; // 54547f: lea eax, [eax + ecx*4]
        R.ecx = (R.m.u32(((R.edx + 0x2c) | 0) >>> 0)) | 0; // 545482: mov ecx, dword ptr [edx + 0x2c]
        R.eax = (R.add((R.eax >>> 0), (R.ecx >>> 0), 32)) | 0; // 545485: add eax, ecx
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 545487: mov ecx, dword ptr [esp + 4]
        /* fs */ // 54548b: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 545492: add esp, 0x10
        return R.ret(0); // 545495: ret 
      case 0x545496:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 545496: xor eax, eax
        R.edi = (R.pop()) | 0; // 545498: pop edi
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 545499: mov ecx, dword ptr [esp + 4]
        /* fs */ // 54549d: mov dword ptr fs:[0], ecx
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5454a4: add esp, 0x10
        return R.ret(0); // 5454a7: ret 
      case 0x5454a8:
        R.edx = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 5454a8: mov edx, dword ptr [esp + 0x18]
        R.ecx = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 5454ac: mov ecx, dword ptr [esp + 8]
        R.edi = (R.pop()) | 0; // 5454b0: pop edi
        /* fs */ // 5454b1: mov dword ptr fs:[0], ecx
        R.eax = (((R.edx + 0x4) | 0)) | 0; // 5454b8: lea eax, [edx + 4]
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 5454bb: add esp, 0x10
        return R.ret(0); // 5454be: ret 
      default: throw new Error(`f_5453f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
