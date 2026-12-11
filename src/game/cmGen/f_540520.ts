// 0x540520 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_540520(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x540520;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x540520:
        R.eax = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 540520: mov eax, dword ptr [esp + 4]
        R.ecx = (R.m.u32(((0x9cf1e4) | 0) >>> 0)) | 0; // 540524: mov ecx, dword ptr [0x9cf1e4]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 54052a: sub esp, 0x200
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 540530: mov eax, dword ptr [eax]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 540532: cmp eax, ecx
        if (R.zf) { pc = 0x540773; continue; } // 540534: je 0x540773
        pc = 0x54053a; continue;
      case 0x54053a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1e8) | 0) >>> 0), 32); // 54053a: cmp eax, dword ptr [0x9cf1e8]
        if (R.zf) { pc = 0x540773; continue; } // 540540: je 0x540773
        pc = 0x540546; continue;
      case 0x540546:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf178) | 0) >>> 0), 32); // 540546: cmp eax, dword ptr [0x9cf178]
        if (R.zf) { pc = 0x54076a; continue; } // 54054c: je 0x54076a
        pc = 0x540552; continue;
      case 0x540552:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1d0) | 0) >>> 0), 32); // 540552: cmp eax, dword ptr [0x9cf1d0]
        if (R.zf) { pc = 0x54076a; continue; } // 540558: je 0x54076a
        pc = 0x54055e; continue;
      case 0x54055e:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf17c) | 0) >>> 0), 32); // 54055e: cmp eax, dword ptr [0x9cf17c]
        if (!R.zf) { pc = 0x54056f; continue; } // 540564: jne 0x54056f
        pc = 0x540566; continue;
      case 0x540566:
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 540566: mov al, 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540568: add esp, 0x200
        return R.ret(0); // 54056e: ret 
      case 0x54056f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf180) | 0) >>> 0), 32); // 54056f: cmp eax, dword ptr [0x9cf180]
        if (R.zf) { pc = 0x540761; continue; } // 540575: je 0x540761
        pc = 0x54057b; continue;
      case 0x54057b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf184) | 0) >>> 0), 32); // 54057b: cmp eax, dword ptr [0x9cf184]
        if (R.zf) { pc = 0x540761; continue; } // 540581: je 0x540761
        pc = 0x540587; continue;
      case 0x540587:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf188) | 0) >>> 0), 32); // 540587: cmp eax, dword ptr [0x9cf188]
        if (R.zf) { pc = 0x540761; continue; } // 54058d: je 0x540761
        pc = 0x540593; continue;
      case 0x540593:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf18c) | 0) >>> 0), 32); // 540593: cmp eax, dword ptr [0x9cf18c]
        if (R.zf) { pc = 0x540758; continue; } // 540599: je 0x540758
        pc = 0x54059f; continue;
      case 0x54059f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf190) | 0) >>> 0), 32); // 54059f: cmp eax, dword ptr [0x9cf190]
        if (R.zf) { pc = 0x540758; continue; } // 5405a5: je 0x540758
        pc = 0x5405ab; continue;
      case 0x5405ab:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf194) | 0) >>> 0), 32); // 5405ab: cmp eax, dword ptr [0x9cf194]
        if (R.zf) { pc = 0x540758; continue; } // 5405b1: je 0x540758
        pc = 0x5405b7; continue;
      case 0x5405b7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf198) | 0) >>> 0), 32); // 5405b7: cmp eax, dword ptr [0x9cf198]
        if (R.zf) { pc = 0x540758; continue; } // 5405bd: je 0x540758
        pc = 0x5405c3; continue;
      case 0x5405c3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf19c) | 0) >>> 0), 32); // 5405c3: cmp eax, dword ptr [0x9cf19c]
        if (R.zf) { pc = 0x54074f; continue; } // 5405c9: je 0x54074f
        pc = 0x5405cf; continue;
      case 0x5405cf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1a0) | 0) >>> 0), 32); // 5405cf: cmp eax, dword ptr [0x9cf1a0]
        if (R.zf) { pc = 0x54074f; continue; } // 5405d5: je 0x54074f
        pc = 0x5405db; continue;
      case 0x5405db:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1f0) | 0) >>> 0), 32); // 5405db: cmp eax, dword ptr [0x9cf1f0]
        if (R.zf) { pc = 0x540746; continue; } // 5405e1: je 0x540746
        pc = 0x5405e7; continue;
      case 0x5405e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1a4) | 0) >>> 0), 32); // 5405e7: cmp eax, dword ptr [0x9cf1a4]
        if (R.zf) { pc = 0x540746; continue; } // 5405ed: je 0x540746
        pc = 0x5405f3; continue;
      case 0x5405f3:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1a8) | 0) >>> 0), 32); // 5405f3: cmp eax, dword ptr [0x9cf1a8]
        if (R.zf) { pc = 0x540746; continue; } // 5405f9: je 0x540746
        pc = 0x5405ff; continue;
      case 0x5405ff:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1fc) | 0) >>> 0), 32); // 5405ff: cmp eax, dword ptr [0x9cf1fc]
        if (R.zf) { pc = 0x540746; continue; } // 540605: je 0x540746
        pc = 0x54060b; continue;
      case 0x54060b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1ac) | 0) >>> 0), 32); // 54060b: cmp eax, dword ptr [0x9cf1ac]
        if (R.zf) { pc = 0x54073d; continue; } // 540611: je 0x54073d
        pc = 0x540617; continue;
      case 0x540617:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1b0) | 0) >>> 0), 32); // 540617: cmp eax, dword ptr [0x9cf1b0]
        if (R.zf) { pc = 0x54073d; continue; } // 54061d: je 0x54073d
        pc = 0x540623; continue;
      case 0x540623:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1b4) | 0) >>> 0), 32); // 540623: cmp eax, dword ptr [0x9cf1b4]
        if (R.zf) { pc = 0x54073d; continue; } // 540629: je 0x54073d
        pc = 0x54062f; continue;
      case 0x54062f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1b8) | 0) >>> 0), 32); // 54062f: cmp eax, dword ptr [0x9cf1b8]
        if (R.zf) { pc = 0x54073d; continue; } // 540635: je 0x54073d
        pc = 0x54063b; continue;
      case 0x54063b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1bc) | 0) >>> 0), 32); // 54063b: cmp eax, dword ptr [0x9cf1bc]
        if (R.zf) { pc = 0x54073d; continue; } // 540641: je 0x54073d
        pc = 0x540647; continue;
      case 0x540647:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1c0) | 0) >>> 0), 32); // 540647: cmp eax, dword ptr [0x9cf1c0]
        if (R.zf) { pc = 0x540734; continue; } // 54064d: je 0x540734
        pc = 0x540653; continue;
      case 0x540653:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1c4) | 0) >>> 0), 32); // 540653: cmp eax, dword ptr [0x9cf1c4]
        if (R.zf) { pc = 0x540734; continue; } // 540659: je 0x540734
        pc = 0x54065f; continue;
      case 0x54065f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1c8) | 0) >>> 0), 32); // 54065f: cmp eax, dword ptr [0x9cf1c8]
        if (R.zf) { pc = 0x540734; continue; } // 540665: je 0x540734
        pc = 0x54066b; continue;
      case 0x54066b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1cc) | 0) >>> 0), 32); // 54066b: cmp eax, dword ptr [0x9cf1cc]
        if (R.zf) { pc = 0x540734; continue; } // 540671: je 0x540734
        pc = 0x540677; continue;
      case 0x540677:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1f4) | 0) >>> 0), 32); // 540677: cmp eax, dword ptr [0x9cf1f4]
        if (R.zf) { pc = 0x540734; continue; } // 54067d: je 0x540734
        pc = 0x540683; continue;
      case 0x540683:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1f8) | 0) >>> 0), 32); // 540683: cmp eax, dword ptr [0x9cf1f8]
        if (R.zf) { pc = 0x540734; continue; } // 540689: je 0x540734
        pc = 0x54068f; continue;
      case 0x54068f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1d4) | 0) >>> 0), 32); // 54068f: cmp eax, dword ptr [0x9cf1d4]
        if (R.zf) { pc = 0x54072b; continue; } // 540695: je 0x54072b
        pc = 0x54069b; continue;
      case 0x54069b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1d8) | 0) >>> 0), 32); // 54069b: cmp eax, dword ptr [0x9cf1d8]
        if (R.zf) { pc = 0x54072b; continue; } // 5406a1: je 0x54072b
        pc = 0x5406a7; continue;
      case 0x5406a7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1dc) | 0) >>> 0), 32); // 5406a7: cmp eax, dword ptr [0x9cf1dc]
        if (R.zf) { pc = 0x54072b; continue; } // 5406ad: je 0x54072b
        pc = 0x5406af; continue;
      case 0x5406af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1e0) | 0) >>> 0), 32); // 5406af: cmp eax, dword ptr [0x9cf1e0]
        if (R.zf) { pc = 0x54072b; continue; } // 5406b5: je 0x54072b
        pc = 0x5406b7; continue;
      case 0x5406b7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9cf1ec) | 0) >>> 0), 32); // 5406b7: cmp eax, dword ptr [0x9cf1ec]
        if (R.zf) { pc = 0x54072b; continue; } // 5406bd: je 0x54072b
        pc = 0x5406bf; continue;
      case 0x5406bf:
        R.ecx = (((R.esp) | 0)) | 0; // 5406bf: lea ecx, [esp]
        R.edx = (((R.esp + 0x100) | 0)) | 0; // 5406c3: lea edx, [esp + 0x100]
        R.push((R.ecx >>> 0)); // 5406ca: push ecx
        R.push((R.edx >>> 0)); // 5406cb: push edx
        R.push(0x0); // 5406cc: push 0
        R.push(0x0); // 5406ce: push 0
        R.push(0x9b5ac8); // 5406d0: push 0x9b5ac8
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5406d5: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5406da: add esp, 0x14
        R.eax = (((R.esp) | 0)) | 0; // 5406dd: lea eax, [esp]
        R.ecx = (((R.esp + 0x100) | 0)) | 0; // 5406e1: lea ecx, [esp + 0x100]
        R.push(0x42c5); // 5406e8: push 0x42c5
        R.push((R.eax >>> 0)); // 5406ed: push eax
        R.push((R.ecx >>> 0)); // 5406ee: push ecx
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5406ef: call 0x90d130
        R.push((R.eax >>> 0)); // 5406f4: push eax
        R.push(0x9870e8); // 5406f5: push 0x9870e8
        R.push(0xae24d0); // 5406fa: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5406ff: call 0x944c9f
        R.push(0x0); // 540704: push 0
        R.push(0xae24d0); // 540706: push 0xae24d0
        R.push(0x9870e0); // 54070b: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 540710: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 540715: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 540718: mov dword ptr [0xb67a34], 0
        R.eax = ((R.eax & 0xffffff00) | (((0x2) & 0xff) << 0)) | 0; // 540722: mov al, 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540724: add esp, 0x200
        return R.ret(0); // 54072a: ret 
      case 0x54072b:
        R.eax = ((R.eax & 0xffffff00) | (((0x7) & 0xff) << 0)) | 0; // 54072b: mov al, 7
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54072d: add esp, 0x200
        return R.ret(0); // 540733: ret 
      case 0x540734:
        R.eax = ((R.eax & 0xffffff00) | (((0x6) & 0xff) << 0)) | 0; // 540734: mov al, 6
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540736: add esp, 0x200
        return R.ret(0); // 54073c: ret 
      case 0x54073d:
        R.eax = ((R.eax & 0xffffff00) | (((0x5) & 0xff) << 0)) | 0; // 54073d: mov al, 5
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54073f: add esp, 0x200
        return R.ret(0); // 540745: ret 
      case 0x540746:
        R.eax = ((R.eax & 0xffffff00) | (((0x4) & 0xff) << 0)) | 0; // 540746: mov al, 4
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540748: add esp, 0x200
        return R.ret(0); // 54074e: ret 
      case 0x54074f:
        R.eax = ((R.eax & 0xffffff00) | (((0x9) & 0xff) << 0)) | 0; // 54074f: mov al, 9
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540751: add esp, 0x200
        return R.ret(0); // 540757: ret 
      case 0x540758:
        R.eax = ((R.eax & 0xffffff00) | (((0x8) & 0xff) << 0)) | 0; // 540758: mov al, 8
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54075a: add esp, 0x200
        return R.ret(0); // 540760: ret 
      case 0x540761:
        R.eax = ((R.eax & 0xffffff00) | (((0x3) & 0xff) << 0)) | 0; // 540761: mov al, 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540763: add esp, 0x200
        return R.ret(0); // 540769: ret 
      case 0x54076a:
        R.eax = ((R.eax & 0xffffff00) | (((0x1) & 0xff) << 0)) | 0; // 54076a: mov al, 1
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 54076c: add esp, 0x200
        return R.ret(0); // 540772: ret 
      case 0x540773:
        R.eax = ((R.eax & 0xffffff00) | (((0xa) & 0xff) << 0)) | 0; // 540773: mov al, 0xa
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 540775: add esp, 0x200
        return R.ret(0); // 54077b: ret 
      default: throw new Error(`f_540520: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
