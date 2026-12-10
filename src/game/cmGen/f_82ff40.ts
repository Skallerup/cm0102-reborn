// 0x82ff40 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 413410=0t, 4185f0=0t, 442e20=0t, 4448a0=0t, 4c74f0=0t, 528080=0, 54a130=4tc, 555790=0t, 5698d0=0t, 58e330=0t, 59a5a0=0t, 5a5120=0t, 5a8f60=0, 5aa0d0=0t, 5af6a0=0t, 5fb730=0t, 62a8a0=0t, 669290=0, 68e0e0=0t, 6b4190=0t, 6d5b50=0, 7293c0=0t, 72b200=0t, 76a710=0t, 785d00=0t, 794ba0=0t, 79b800=0t, 7a56f0=0t, 7c0d00=0t, 7da690=0t, 7f6aa0=0t, 7fc5e0=0t, 7ff5f0=0t, 84be10=0t, 85b7f0=0t, 8687c0=0t, 8961e0=0t, 8b1070=0t, 8bbe20=0t, 903570=0t, 90cd50=1, 90d2e0=0t, 9227d0=0t, 944c94=1, 9452ca=1t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_82ff40(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x82ff40;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x82ff40:
        R.push((R.ebx >>> 0)); // 82ff40: push ebx
        R.ecx = (0xb74450) | 0; // 82ff41: mov ecx, 0xb74450
        R.call(0x7ff5f0, { n: 0, thisEcx: true, calleeClean: false }); // 82ff46: call 0x7ff5f0
        R.eax = (R.m.u32(((R.esp + 0x8) | 0) >>> 0)) | 0; // 82ff4b: mov eax, dword ptr [esp + 8]
        R.ebx = (R.logic((R.ebx >>> 0) ^ (R.ebx >>> 0), 32)) | 0; // 82ff4f: xor ebx, ebx
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 82ff51: cmp eax, ebx
        if (R.zf) { pc = 0x82ff5f; continue; } // 82ff53: je 0x82ff5f
        pc = 0x82ff55; continue;
      case 0x82ff55:
        R.ecx = (0xb74450) | 0; // 82ff55: mov ecx, 0xb74450
        R.call(0x7fc5e0, { n: 0, thisEcx: true, calleeClean: false }); // 82ff5a: call 0x7fc5e0
        pc = 0x82ff5f; continue;
      case 0x82ff5f:
        R.push((R.esi >>> 0)); // 82ff5f: push esi
        R.call(0x6d5b50, { n: 0, thisEcx: false, calleeClean: false }); // 82ff60: call 0x6d5b50
        R.esi = (R.m.u32(((0xb67a50) | 0) >>> 0)) | 0; // 82ff65: mov esi, dword ptr [0xb67a50]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 82ff6b: cmp esi, ebx
        if (R.zf) { pc = 0x82ff85; continue; } // 82ff6d: je 0x82ff85
        pc = 0x82ff6f; continue;
      case 0x82ff6f:
        R.ecx = ((R.esi >>> 0)) | 0; // 82ff6f: mov ecx, esi
        R.call(0x6b4190, { n: 0, thisEcx: true, calleeClean: false }); // 82ff71: call 0x6b4190
        R.push((R.esi >>> 0)); // 82ff76: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 82ff77: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82ff7c: add esp, 4
        R.m.w32(((0xb67a50) | 0) >>> 0, (R.ebx >>> 0)); // 82ff7f: mov dword ptr [0xb67a50], ebx
        pc = 0x82ff85; continue;
      case 0x82ff85:
        R.eax = (R.m.u32(((0xadadfc) | 0) >>> 0)) | 0; // 82ff85: mov eax, dword ptr [0xadadfc]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 82ff8a: cmp eax, ebx
        if (R.zf) { pc = 0x82ffa3; continue; } // 82ff8c: je 0x82ffa3
        pc = 0x82ff8e; continue;
      case 0x82ff8e:
        R.push((R.eax >>> 0)); // 82ff8e: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 82ff8f: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82ff94: add esp, 4
        R.m.w32(((0xadadfc) | 0) >>> 0, (R.ebx >>> 0)); // 82ff97: mov dword ptr [0xadadfc], ebx
        R.m.w32(((0xadadf8) | 0) >>> 0, (R.ebx >>> 0)); // 82ff9d: mov dword ptr [0xadadf8], ebx
        pc = 0x82ffa3; continue;
      case 0x82ffa3:
        R.call(0x669290, { n: 0, thisEcx: false, calleeClean: false }); // 82ffa3: call 0x669290
        R.esi = (R.m.u32(((0xb6b7c8) | 0) >>> 0)) | 0; // 82ffa8: mov esi, dword ptr [0xb6b7c8]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 82ffae: cmp esi, ebx
        if (R.zf) { pc = 0x82ffc8; continue; } // 82ffb0: je 0x82ffc8
        pc = 0x82ffb2; continue;
      case 0x82ffb2:
        R.ecx = ((R.esi >>> 0)) | 0; // 82ffb2: mov ecx, esi
        R.call(0x72b200, { n: 0, thisEcx: true, calleeClean: false }); // 82ffb4: call 0x72b200
        R.push((R.esi >>> 0)); // 82ffb9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 82ffba: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82ffbf: add esp, 4
        R.m.w32(((0xb6b7c8) | 0) >>> 0, (R.ebx >>> 0)); // 82ffc2: mov dword ptr [0xb6b7c8], ebx
        pc = 0x82ffc8; continue;
      case 0x82ffc8:
        R.esi = (R.m.u32(((0xae2a60) | 0) >>> 0)) | 0; // 82ffc8: mov esi, dword ptr [0xae2a60]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 82ffce: cmp esi, ebx
        if (R.zf) { pc = 0x82ffe8; continue; } // 82ffd0: je 0x82ffe8
        pc = 0x82ffd2; continue;
      case 0x82ffd2:
        R.ecx = ((R.esi >>> 0)) | 0; // 82ffd2: mov ecx, esi
        R.call(0x5af6a0, { n: 0, thisEcx: true, calleeClean: false }); // 82ffd4: call 0x5af6a0
        R.push((R.esi >>> 0)); // 82ffd9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 82ffda: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82ffdf: add esp, 4
        R.m.w32(((0xae2a60) | 0) >>> 0, (R.ebx >>> 0)); // 82ffe2: mov dword ptr [0xae2a60], ebx
        pc = 0x82ffe8; continue;
      case 0x82ffe8:
        R.esi = (R.m.u32(((0xb67a44) | 0) >>> 0)) | 0; // 82ffe8: mov esi, dword ptr [0xb67a44]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 82ffee: cmp esi, ebx
        if (R.zf) { pc = 0x830008; continue; } // 82fff0: je 0x830008
        pc = 0x82fff2; continue;
      case 0x82fff2:
        R.ecx = ((R.esi >>> 0)) | 0; // 82fff2: mov ecx, esi
        R.call(0x68e0e0, { n: 0, thisEcx: true, calleeClean: false }); // 82fff4: call 0x68e0e0
        R.push((R.esi >>> 0)); // 82fff9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 82fffa: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 82ffff: add esp, 4
        R.m.w32(((0xb67a44) | 0) >>> 0, (R.ebx >>> 0)); // 830002: mov dword ptr [0xb67a44], ebx
        pc = 0x830008; continue;
      case 0x830008:
        R.esi = (R.m.u32(((0xad9da8) | 0) >>> 0)) | 0; // 830008: mov esi, dword ptr [0xad9da8]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83000e: cmp esi, ebx
        if (R.zf) { pc = 0x830028; continue; } // 830010: je 0x830028
        pc = 0x830012; continue;
      case 0x830012:
        R.ecx = ((R.esi >>> 0)) | 0; // 830012: mov ecx, esi
        R.call(0x442e20, { n: 0, thisEcx: true, calleeClean: false }); // 830014: call 0x442e20
        R.push((R.esi >>> 0)); // 830019: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83001a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83001f: add esp, 4
        R.m.w32(((0xad9da8) | 0) >>> 0, (R.ebx >>> 0)); // 830022: mov dword ptr [0xad9da8], ebx
        pc = 0x830028; continue;
      case 0x830028:
        R.esi = (R.m.u32(((0xad9dac) | 0) >>> 0)) | 0; // 830028: mov esi, dword ptr [0xad9dac]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83002e: cmp esi, ebx
        if (R.zf) { pc = 0x830048; continue; } // 830030: je 0x830048
        pc = 0x830032; continue;
      case 0x830032:
        R.ecx = ((R.esi >>> 0)) | 0; // 830032: mov ecx, esi
        R.call(0x4448a0, { n: 0, thisEcx: true, calleeClean: false }); // 830034: call 0x4448a0
        R.push((R.esi >>> 0)); // 830039: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83003a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83003f: add esp, 4
        R.m.w32(((0xad9dac) | 0) >>> 0, (R.ebx >>> 0)); // 830042: mov dword ptr [0xad9dac], ebx
        pc = 0x830048; continue;
      case 0x830048:
        R.esi = (R.m.u32(((0xde1d08) | 0) >>> 0)) | 0; // 830048: mov esi, dword ptr [0xde1d08]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83004e: cmp esi, ebx
        if (R.zf) { pc = 0x830068; continue; } // 830050: je 0x830068
        pc = 0x830052; continue;
      case 0x830052:
        R.ecx = ((R.esi >>> 0)) | 0; // 830052: mov ecx, esi
        R.call(0x8961e0, { n: 0, thisEcx: true, calleeClean: false }); // 830054: call 0x8961e0
        R.push((R.esi >>> 0)); // 830059: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83005a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83005f: add esp, 4
        R.m.w32(((0xde1d08) | 0) >>> 0, (R.ebx >>> 0)); // 830062: mov dword ptr [0xde1d08], ebx
        pc = 0x830068; continue;
      case 0x830068:
        R.esi = (R.m.u32(((0xae28f0) | 0) >>> 0)) | 0; // 830068: mov esi, dword ptr [0xae28f0]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83006e: cmp esi, ebx
        if (R.zf) { pc = 0x830088; continue; } // 830070: je 0x830088
        pc = 0x830072; continue;
      case 0x830072:
        R.ecx = ((R.esi >>> 0)) | 0; // 830072: mov ecx, esi
        R.call(0x555790, { n: 0, thisEcx: true, calleeClean: false }); // 830074: call 0x555790
        R.push((R.esi >>> 0)); // 830079: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83007a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83007f: add esp, 4
        R.m.w32(((0xae28f0) | 0) >>> 0, (R.ebx >>> 0)); // 830082: mov dword ptr [0xae28f0], ebx
        pc = 0x830088; continue;
      case 0x830088:
        R.esi = (R.m.u32(((0xde1f44) | 0) >>> 0)) | 0; // 830088: mov esi, dword ptr [0xde1f44]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83008e: cmp esi, ebx
        if (R.zf) { pc = 0x8300a8; continue; } // 830090: je 0x8300a8
        pc = 0x830092; continue;
      case 0x830092:
        R.ecx = ((R.esi >>> 0)) | 0; // 830092: mov ecx, esi
        R.call(0x8b1070, { n: 0, thisEcx: true, calleeClean: false }); // 830094: call 0x8b1070
        R.push((R.esi >>> 0)); // 830099: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83009a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83009f: add esp, 4
        R.m.w32(((0xde1f44) | 0) >>> 0, (R.ebx >>> 0)); // 8300a2: mov dword ptr [0xde1f44], ebx
        pc = 0x8300a8; continue;
      case 0x8300a8:
        R.esi = (R.m.u32(((0xad9c60) | 0) >>> 0)) | 0; // 8300a8: mov esi, dword ptr [0xad9c60]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8300ae: cmp esi, ebx
        if (R.zf) { pc = 0x8300c8; continue; } // 8300b0: je 0x8300c8
        pc = 0x8300b2; continue;
      case 0x8300b2:
        R.ecx = ((R.esi >>> 0)) | 0; // 8300b2: mov ecx, esi
        R.call(0x413410, { n: 0, thisEcx: true, calleeClean: false }); // 8300b4: call 0x413410
        R.push((R.esi >>> 0)); // 8300b9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8300ba: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8300bf: add esp, 4
        R.m.w32(((0xad9c60) | 0) >>> 0, (R.ebx >>> 0)); // 8300c2: mov dword ptr [0xad9c60], ebx
        pc = 0x8300c8; continue;
      case 0x8300c8:
        R.esi = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 8300c8: mov esi, dword ptr [0xde1f54]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8300ce: cmp esi, ebx
        if (R.zf) { pc = 0x8300e8; continue; } // 8300d0: je 0x8300e8
        pc = 0x8300d2; continue;
      case 0x8300d2:
        R.ecx = ((R.esi >>> 0)) | 0; // 8300d2: mov ecx, esi
        R.call(0x8bbe20, { n: 0, thisEcx: true, calleeClean: false }); // 8300d4: call 0x8bbe20
        R.push((R.esi >>> 0)); // 8300d9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8300da: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8300df: add esp, 4
        R.m.w32(((0xde1f54) | 0) >>> 0, (R.ebx >>> 0)); // 8300e2: mov dword ptr [0xde1f54], ebx
        pc = 0x8300e8; continue;
      case 0x8300e8:
        R.esi = (R.m.u32(((0xb63d28) | 0) >>> 0)) | 0; // 8300e8: mov esi, dword ptr [0xb63d28]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8300ee: cmp esi, ebx
        if (R.zf) { pc = 0x830108; continue; } // 8300f0: je 0x830108
        pc = 0x8300f2; continue;
      case 0x8300f2:
        R.ecx = ((R.esi >>> 0)) | 0; // 8300f2: mov ecx, esi
        R.call(0x62a8a0, { n: 0, thisEcx: true, calleeClean: false }); // 8300f4: call 0x62a8a0
        R.push((R.esi >>> 0)); // 8300f9: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8300fa: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8300ff: add esp, 4
        R.m.w32(((0xb63d28) | 0) >>> 0, (R.ebx >>> 0)); // 830102: mov dword ptr [0xb63d28], ebx
        pc = 0x830108; continue;
      case 0x830108:
        R.esi = (R.m.u32(((0xae2a3c) | 0) >>> 0)) | 0; // 830108: mov esi, dword ptr [0xae2a3c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83010e: cmp esi, ebx
        if (R.zf) { pc = 0x830128; continue; } // 830110: je 0x830128
        pc = 0x830112; continue;
      case 0x830112:
        R.ecx = ((R.esi >>> 0)) | 0; // 830112: mov ecx, esi
        R.call(0x5a5120, { n: 0, thisEcx: true, calleeClean: false }); // 830114: call 0x5a5120
        R.push((R.esi >>> 0)); // 830119: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83011a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83011f: add esp, 4
        R.m.w32(((0xae2a3c) | 0) >>> 0, (R.ebx >>> 0)); // 830122: mov dword ptr [0xae2a3c], ebx
        pc = 0x830128; continue;
      case 0x830128:
        R.esi = (R.m.u32(((0xad9c6c) | 0) >>> 0)) | 0; // 830128: mov esi, dword ptr [0xad9c6c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83012e: cmp esi, ebx
        if (R.zf) { pc = 0x830148; continue; } // 830130: je 0x830148
        pc = 0x830132; continue;
      case 0x830132:
        R.ecx = ((R.esi >>> 0)) | 0; // 830132: mov ecx, esi
        R.call(0x4185f0, { n: 0, thisEcx: true, calleeClean: false }); // 830134: call 0x4185f0
        R.push((R.esi >>> 0)); // 830139: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83013a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83013f: add esp, 4
        R.m.w32(((0xad9c6c) | 0) >>> 0, (R.ebx >>> 0)); // 830142: mov dword ptr [0xad9c6c], ebx
        pc = 0x830148; continue;
      case 0x830148:
        R.esi = (R.m.u32(((0xae2a30) | 0) >>> 0)) | 0; // 830148: mov esi, dword ptr [0xae2a30]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83014e: cmp esi, ebx
        if (R.zf) { pc = 0x830168; continue; } // 830150: je 0x830168
        pc = 0x830152; continue;
      case 0x830152:
        R.ecx = ((R.esi >>> 0)) | 0; // 830152: mov ecx, esi
        R.call(0x5698d0, { n: 0, thisEcx: true, calleeClean: false }); // 830154: call 0x5698d0
        R.push((R.esi >>> 0)); // 830159: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83015a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83015f: add esp, 4
        R.m.w32(((0xae2a30) | 0) >>> 0, (R.ebx >>> 0)); // 830162: mov dword ptr [0xae2a30], ebx
        pc = 0x830168; continue;
      case 0x830168:
        R.esi = (R.m.u32(((0xb7433c) | 0) >>> 0)) | 0; // 830168: mov esi, dword ptr [0xb7433c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83016e: cmp esi, ebx
        if (R.zf) { pc = 0x830188; continue; } // 830170: je 0x830188
        pc = 0x830172; continue;
      case 0x830172:
        R.ecx = ((R.esi >>> 0)) | 0; // 830172: mov ecx, esi
        R.call(0x794ba0, { n: 0, thisEcx: true, calleeClean: false }); // 830174: call 0x794ba0
        R.push((R.esi >>> 0)); // 830179: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83017a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83017f: add esp, 4
        R.m.w32(((0xb7433c) | 0) >>> 0, (R.ebx >>> 0)); // 830182: mov dword ptr [0xb7433c], ebx
        pc = 0x830188; continue;
      case 0x830188:
        R.esi = (R.m.u32(((0xdd7ef4) | 0) >>> 0)) | 0; // 830188: mov esi, dword ptr [0xdd7ef4]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83018e: cmp esi, ebx
        if (R.zf) { pc = 0x8301a8; continue; } // 830190: je 0x8301a8
        pc = 0x830192; continue;
      case 0x830192:
        R.ecx = ((R.esi >>> 0)) | 0; // 830192: mov ecx, esi
        R.call(0x85b7f0, { n: 0, thisEcx: true, calleeClean: false }); // 830194: call 0x85b7f0
        R.push((R.esi >>> 0)); // 830199: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83019a: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83019f: add esp, 4
        R.m.w32(((0xdd7ef4) | 0) >>> 0, (R.ebx >>> 0)); // 8301a2: mov dword ptr [0xdd7ef4], ebx
        pc = 0x8301a8; continue;
      case 0x8301a8:
        R.ecx = (R.m.u32(((0xae2c74) | 0) >>> 0)) | 0; // 8301a8: mov ecx, dword ptr [0xae2c74]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 8301ae: cmp ecx, ebx
        if (R.zf) { pc = 0x8301be; continue; } // 8301b0: je 0x8301be
        pc = 0x8301b2; continue;
      case 0x8301b2:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 8301b2: mov eax, dword ptr [ecx]
        R.push(0x1); // 8301b4: push 1
        R.callInd(R.m.u32(((R.eax) | 0) >>> 0)); // 8301b6: call dword ptr [eax]
        R.m.w32(((0xae2c74) | 0) >>> 0, (R.ebx >>> 0)); // 8301b8: mov dword ptr [0xae2c74], ebx
        pc = 0x8301be; continue;
      case 0x8301be:
        R.esi = (R.m.u32(((0xb74318) | 0) >>> 0)) | 0; // 8301be: mov esi, dword ptr [0xb74318]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8301c4: cmp esi, ebx
        if (R.zf) { pc = 0x8301de; continue; } // 8301c6: je 0x8301de
        pc = 0x8301c8; continue;
      case 0x8301c8:
        R.ecx = ((R.esi >>> 0)) | 0; // 8301c8: mov ecx, esi
        R.call(0x76a710, { n: 0, thisEcx: true, calleeClean: false }); // 8301ca: call 0x76a710
        R.push((R.esi >>> 0)); // 8301cf: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8301d0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8301d5: add esp, 4
        R.m.w32(((0xb74318) | 0) >>> 0, (R.ebx >>> 0)); // 8301d8: mov dword ptr [0xb74318], ebx
        pc = 0x8301de; continue;
      case 0x8301de:
        R.esi = (R.m.u32(((0xde2f70) | 0) >>> 0)) | 0; // 8301de: mov esi, dword ptr [0xde2f70]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8301e4: cmp esi, ebx
        if (R.zf) { pc = 0x8301fe; continue; } // 8301e6: je 0x8301fe
        pc = 0x8301e8; continue;
      case 0x8301e8:
        R.ecx = ((R.esi >>> 0)) | 0; // 8301e8: mov ecx, esi
        R.call(0x90d2e0, { n: 0, thisEcx: true, calleeClean: false }); // 8301ea: call 0x90d2e0
        R.push((R.esi >>> 0)); // 8301ef: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8301f0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8301f5: add esp, 4
        R.m.w32(((0xde2f70) | 0) >>> 0, (R.ebx >>> 0)); // 8301f8: mov dword ptr [0xde2f70], ebx
        pc = 0x8301fe; continue;
      case 0x8301fe:
        R.esi = (R.m.u32(((0xde1f58) | 0) >>> 0)) | 0; // 8301fe: mov esi, dword ptr [0xde1f58]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830204: cmp esi, ebx
        if (R.zf) { pc = 0x83021e; continue; } // 830206: je 0x83021e
        pc = 0x830208; continue;
      case 0x830208:
        R.ecx = ((R.esi >>> 0)) | 0; // 830208: mov ecx, esi
        R.call(0x903570, { n: 0, thisEcx: true, calleeClean: false }); // 83020a: call 0x903570
        R.push((R.esi >>> 0)); // 83020f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830210: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830215: add esp, 4
        R.m.w32(((0xde1f58) | 0) >>> 0, (R.ebx >>> 0)); // 830218: mov dword ptr [0xde1f58], ebx
        pc = 0x83021e; continue;
      case 0x83021e:
        R.esi = (R.m.u32(((0xae1000) | 0) >>> 0)) | 0; // 83021e: mov esi, dword ptr [0xae1000]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830224: cmp esi, ebx
        if (R.zf) { pc = 0x83023e; continue; } // 830226: je 0x83023e
        pc = 0x830228; continue;
      case 0x830228:
        R.ecx = ((R.esi >>> 0)) | 0; // 830228: mov ecx, esi
        R.call(0x5a8f60, { n: 0, thisEcx: false, calleeClean: false }); // 83022a: call 0x5a8f60
        R.push((R.esi >>> 0)); // 83022f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830230: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830235: add esp, 4
        R.m.w32(((0xae1000) | 0) >>> 0, (R.ebx >>> 0)); // 830238: mov dword ptr [0xae1000], ebx
        pc = 0x83023e; continue;
      case 0x83023e:
        R.esi = (R.m.u32(((0xdd7f00) | 0) >>> 0)) | 0; // 83023e: mov esi, dword ptr [0xdd7f00]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830244: cmp esi, ebx
        if (R.zf) { pc = 0x83025e; continue; } // 830246: je 0x83025e
        pc = 0x830248; continue;
      case 0x830248:
        R.ecx = ((R.esi >>> 0)) | 0; // 830248: mov ecx, esi
        R.call(0x8687c0, { n: 0, thisEcx: true, calleeClean: false }); // 83024a: call 0x8687c0
        R.push((R.esi >>> 0)); // 83024f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830250: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830255: add esp, 4
        R.m.w32(((0xdd7f00) | 0) >>> 0, (R.ebx >>> 0)); // 830258: mov dword ptr [0xdd7f00], ebx
        pc = 0x83025e; continue;
      case 0x83025e:
        R.esi = (R.m.u32(((0xb6b7c0) | 0) >>> 0)) | 0; // 83025e: mov esi, dword ptr [0xb6b7c0]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830264: cmp esi, ebx
        if (R.zf) { pc = 0x83027e; continue; } // 830266: je 0x83027e
        pc = 0x830268; continue;
      case 0x830268:
        R.ecx = ((R.esi >>> 0)) | 0; // 830268: mov ecx, esi
        R.call(0x7293c0, { n: 0, thisEcx: true, calleeClean: false }); // 83026a: call 0x7293c0
        R.push((R.esi >>> 0)); // 83026f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830270: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830275: add esp, 4
        R.m.w32(((0xb6b7c0) | 0) >>> 0, (R.ebx >>> 0)); // 830278: mov dword ptr [0xb6b7c0], ebx
        pc = 0x83027e; continue;
      case 0x83027e:
        R.esi = (R.m.u32(((0xb74350) | 0) >>> 0)) | 0; // 83027e: mov esi, dword ptr [0xb74350]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830284: cmp esi, ebx
        if (R.zf) { pc = 0x83029e; continue; } // 830286: je 0x83029e
        pc = 0x830288; continue;
      case 0x830288:
        R.ecx = ((R.esi >>> 0)) | 0; // 830288: mov ecx, esi
        R.call(0x7c0d00, { n: 0, thisEcx: true, calleeClean: false }); // 83028a: call 0x7c0d00
        R.push((R.esi >>> 0)); // 83028f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830290: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830295: add esp, 4
        R.m.w32(((0xb74350) | 0) >>> 0, (R.ebx >>> 0)); // 830298: mov dword ptr [0xb74350], ebx
        pc = 0x83029e; continue;
      case 0x83029e:
        R.esi = (R.m.u32(((0xb5e134) | 0) >>> 0)) | 0; // 83029e: mov esi, dword ptr [0xb5e134]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8302a4: cmp esi, ebx
        if (R.zf) { pc = 0x8302be; continue; } // 8302a6: je 0x8302be
        pc = 0x8302a8; continue;
      case 0x8302a8:
        R.ecx = ((R.esi >>> 0)) | 0; // 8302a8: mov ecx, esi
        R.call(0x58e330, { n: 0, thisEcx: true, calleeClean: false }); // 8302aa: call 0x58e330
        R.push((R.esi >>> 0)); // 8302af: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8302b0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8302b5: add esp, 4
        R.m.w32(((0xb5e134) | 0) >>> 0, (R.ebx >>> 0)); // 8302b8: mov dword ptr [0xb5e134], ebx
        pc = 0x8302be; continue;
      case 0x8302be:
        R.esi = (R.m.u32(((0xae2a58) | 0) >>> 0)) | 0; // 8302be: mov esi, dword ptr [0xae2a58]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8302c4: cmp esi, ebx
        if (R.zf) { pc = 0x8302de; continue; } // 8302c6: je 0x8302de
        pc = 0x8302c8; continue;
      case 0x8302c8:
        R.ecx = ((R.esi >>> 0)) | 0; // 8302c8: mov ecx, esi
        R.call(0x5aa0d0, { n: 0, thisEcx: true, calleeClean: false }); // 8302ca: call 0x5aa0d0
        R.push((R.esi >>> 0)); // 8302cf: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8302d0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8302d5: add esp, 4
        R.m.w32(((0xae2a58) | 0) >>> 0, (R.ebx >>> 0)); // 8302d8: mov dword ptr [0xae2a58], ebx
        pc = 0x8302de; continue;
      case 0x8302de:
        R.esi = (R.m.u32(((0xb63c98) | 0) >>> 0)) | 0; // 8302de: mov esi, dword ptr [0xb63c98]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8302e4: cmp esi, ebx
        if (R.zf) { pc = 0x8302fe; continue; } // 8302e6: je 0x8302fe
        pc = 0x8302e8; continue;
      case 0x8302e8:
        R.ecx = ((R.esi >>> 0)) | 0; // 8302e8: mov ecx, esi
        R.call(0x5fb730, { n: 0, thisEcx: true, calleeClean: false }); // 8302ea: call 0x5fb730
        R.push((R.esi >>> 0)); // 8302ef: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8302f0: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8302f5: add esp, 4
        R.m.w32(((0xb63c98) | 0) >>> 0, (R.ebx >>> 0)); // 8302f8: mov dword ptr [0xb63c98], ebx
        pc = 0x8302fe; continue;
      case 0x8302fe:
        R.esi = (R.m.u32(((0xb74448) | 0) >>> 0)) | 0; // 8302fe: mov esi, dword ptr [0xb74448]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830304: cmp esi, ebx
        if (R.zf) { pc = 0x83031e; continue; } // 830306: je 0x83031e
        pc = 0x830308; continue;
      case 0x830308:
        R.ecx = ((R.esi >>> 0)) | 0; // 830308: mov ecx, esi
        R.call(0x7f6aa0, { n: 0, thisEcx: true, calleeClean: false }); // 83030a: call 0x7f6aa0
        R.push((R.esi >>> 0)); // 83030f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830310: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830315: add esp, 4
        R.m.w32(((0xb74448) | 0) >>> 0, (R.ebx >>> 0)); // 830318: mov dword ptr [0xb74448], ebx
        pc = 0x83031e; continue;
      case 0x83031e:
        R.esi = (R.m.u32(((0xb7431c) | 0) >>> 0)) | 0; // 83031e: mov esi, dword ptr [0xb7431c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830324: cmp esi, ebx
        if (R.zf) { pc = 0x83033e; continue; } // 830326: je 0x83033e
        pc = 0x830328; continue;
      case 0x830328:
        R.ecx = ((R.esi >>> 0)) | 0; // 830328: mov ecx, esi
        R.call(0x785d00, { n: 0, thisEcx: true, calleeClean: false }); // 83032a: call 0x785d00
        R.push((R.esi >>> 0)); // 83032f: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830330: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830335: add esp, 4
        R.m.w32(((0xb7431c) | 0) >>> 0, (R.ebx >>> 0)); // 830338: mov dword ptr [0xb7431c], ebx
        pc = 0x83033e; continue;
      case 0x83033e:
        R.eax = (R.m.u32(((0xdd7ef0) | 0) >>> 0)) | 0; // 83033e: mov eax, dword ptr [0xdd7ef0]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 830343: cmp eax, ebx
        if (R.zf) { pc = 0x830356; continue; } // 830345: je 0x830356
        pc = 0x830347; continue;
      case 0x830347:
        R.push((R.eax >>> 0)); // 830347: push eax
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830348: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83034d: add esp, 4
        R.m.w32(((0xdd7ef0) | 0) >>> 0, (R.ebx >>> 0)); // 830350: mov dword ptr [0xdd7ef0], ebx
        pc = 0x830356; continue;
      case 0x830356:
        R.ecx = (R.m.u32(((0xb74434) | 0) >>> 0)) | 0; // 830356: mov ecx, dword ptr [0xb74434]
        R.sub((R.ecx >>> 0), (R.ebx >>> 0), 32); // 83035c: cmp ecx, ebx
        if (R.zf) { pc = 0x83036c; continue; } // 83035e: je 0x83036c
        pc = 0x830360; continue;
      case 0x830360:
        R.edx = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 830360: mov edx, dword ptr [ecx]
        R.push(0x1); // 830362: push 1
        R.callInd(R.m.u32(((R.edx) | 0) >>> 0)); // 830364: call dword ptr [edx]
        R.m.w32(((0xb74434) | 0) >>> 0, (R.ebx >>> 0)); // 830366: mov dword ptr [0xb74434], ebx
        pc = 0x83036c; continue;
      case 0x83036c:
        R.esi = (R.m.u32(((0xae1050) | 0) >>> 0)) | 0; // 83036c: mov esi, dword ptr [0xae1050]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830372: cmp esi, ebx
        if (R.zf) { pc = 0x83038c; continue; } // 830374: je 0x83038c
        pc = 0x830376; continue;
      case 0x830376:
        R.ecx = ((R.esi >>> 0)) | 0; // 830376: mov ecx, esi
        R.call(0x4c74f0, { n: 0, thisEcx: true, calleeClean: false }); // 830378: call 0x4c74f0
        R.push((R.esi >>> 0)); // 83037d: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83037e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830383: add esp, 4
        R.m.w32(((0xae1050) | 0) >>> 0, (R.ebx >>> 0)); // 830386: mov dword ptr [0xae1050], ebx
        pc = 0x83038c; continue;
      case 0x83038c:
        R.esi = (R.m.u32(((0xae2a38) | 0) >>> 0)) | 0; // 83038c: mov esi, dword ptr [0xae2a38]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 830392: cmp esi, ebx
        if (R.zf) { pc = 0x8303ac; continue; } // 830394: je 0x8303ac
        pc = 0x830396; continue;
      case 0x830396:
        R.ecx = ((R.esi >>> 0)) | 0; // 830396: mov ecx, esi
        R.call(0x59a5a0, { n: 0, thisEcx: true, calleeClean: false }); // 830398: call 0x59a5a0
        R.push((R.esi >>> 0)); // 83039d: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 83039e: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8303a3: add esp, 4
        R.m.w32(((0xae2a38) | 0) >>> 0, (R.ebx >>> 0)); // 8303a6: mov dword ptr [0xae2a38], ebx
        pc = 0x8303ac; continue;
      case 0x8303ac:
        R.eax = (R.m.u32(((0xae2d0c) | 0) >>> 0)) | 0; // 8303ac: mov eax, dword ptr [0xae2d0c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8303b1: cmp eax, ebx
        if (R.zf) { pc = 0x8303c4; continue; } // 8303b3: je 0x8303c4
        pc = 0x8303b5; continue;
      case 0x8303b5:
        R.push((R.eax >>> 0)); // 8303b5: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8303b6: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8303bb: add esp, 4
        R.m.w32(((0xae2d0c) | 0) >>> 0, (R.ebx >>> 0)); // 8303be: mov dword ptr [0xae2d0c], ebx
        pc = 0x8303c4; continue;
      case 0x8303c4:
        R.eax = (R.m.u32(((0xae2d14) | 0) >>> 0)) | 0; // 8303c4: mov eax, dword ptr [0xae2d14]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8303c9: cmp eax, ebx
        if (R.zf) { pc = 0x8303dc; continue; } // 8303cb: je 0x8303dc
        pc = 0x8303cd; continue;
      case 0x8303cd:
        R.push((R.eax >>> 0)); // 8303cd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8303ce: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8303d3: add esp, 4
        R.m.w32(((0xae2d14) | 0) >>> 0, (R.ebx >>> 0)); // 8303d6: mov dword ptr [0xae2d14], ebx
        pc = 0x8303dc; continue;
      case 0x8303dc:
        R.eax = (R.m.u32(((0xae2d1c) | 0) >>> 0)) | 0; // 8303dc: mov eax, dword ptr [0xae2d1c]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8303e1: cmp eax, ebx
        if (R.zf) { pc = 0x8303f4; continue; } // 8303e3: je 0x8303f4
        pc = 0x8303e5; continue;
      case 0x8303e5:
        R.push((R.eax >>> 0)); // 8303e5: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8303e6: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8303eb: add esp, 4
        R.m.w32(((0xae2d1c) | 0) >>> 0, (R.ebx >>> 0)); // 8303ee: mov dword ptr [0xae2d1c], ebx
        pc = 0x8303f4; continue;
      case 0x8303f4:
        R.eax = (R.m.u32(((0xae2d20) | 0) >>> 0)) | 0; // 8303f4: mov eax, dword ptr [0xae2d20]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8303f9: cmp eax, ebx
        if (R.zf) { pc = 0x83040c; continue; } // 8303fb: je 0x83040c
        pc = 0x8303fd; continue;
      case 0x8303fd:
        R.push((R.eax >>> 0)); // 8303fd: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8303fe: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 830403: add esp, 4
        R.m.w32(((0xae2d20) | 0) >>> 0, (R.ebx >>> 0)); // 830406: mov dword ptr [0xae2d20], ebx
        pc = 0x83040c; continue;
      case 0x83040c:
        R.eax = (R.m.u32(((0xae2d24) | 0) >>> 0)) | 0; // 83040c: mov eax, dword ptr [0xae2d24]
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 830411: cmp eax, ebx
        if (R.zf) { pc = 0x830424; continue; } // 830413: je 0x830424
        pc = 0x830415; continue;
      case 0x830415:
        R.push((R.eax >>> 0)); // 830415: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 830416: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83041b: add esp, 4
        R.m.w32(((0xae2d24) | 0) >>> 0, (R.ebx >>> 0)); // 83041e: mov dword ptr [0xae2d24], ebx
        pc = 0x830424; continue;
      case 0x830424:
        R.esi = (R.m.u32(((0xb7434c) | 0) >>> 0)) | 0; // 830424: mov esi, dword ptr [0xb7434c]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83042a: cmp esi, ebx
        if (R.zf) { pc = 0x830444; continue; } // 83042c: je 0x830444
        pc = 0x83042e; continue;
      case 0x83042e:
        R.ecx = ((R.esi >>> 0)) | 0; // 83042e: mov ecx, esi
        R.call(0x7a56f0, { n: 0, thisEcx: true, calleeClean: false }); // 830430: call 0x7a56f0
        R.push((R.esi >>> 0)); // 830435: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830436: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83043b: add esp, 4
        R.m.w32(((0xb7434c) | 0) >>> 0, (R.ebx >>> 0)); // 83043e: mov dword ptr [0xb7434c], ebx
        pc = 0x830444; continue;
      case 0x830444:
        R.esi = (R.m.u32(((0xb74340) | 0) >>> 0)) | 0; // 830444: mov esi, dword ptr [0xb74340]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83044a: cmp esi, ebx
        if (R.zf) { pc = 0x830464; continue; } // 83044c: je 0x830464
        pc = 0x83044e; continue;
      case 0x83044e:
        R.ecx = ((R.esi >>> 0)) | 0; // 83044e: mov ecx, esi
        R.call(0x79b800, { n: 0, thisEcx: true, calleeClean: false }); // 830450: call 0x79b800
        R.push((R.esi >>> 0)); // 830455: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830456: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83045b: add esp, 4
        R.m.w32(((0xb74340) | 0) >>> 0, (R.ebx >>> 0)); // 83045e: mov dword ptr [0xb74340], ebx
        pc = 0x830464; continue;
      case 0x830464:
        R.esi = (R.m.u32(((0xdd7ee4) | 0) >>> 0)) | 0; // 830464: mov esi, dword ptr [0xdd7ee4]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83046a: cmp esi, ebx
        if (R.zf) { pc = 0x830484; continue; } // 83046c: je 0x830484
        pc = 0x83046e; continue;
      case 0x83046e:
        R.ecx = ((R.esi >>> 0)) | 0; // 83046e: mov ecx, esi
        R.call(0x84be10, { n: 0, thisEcx: true, calleeClean: false }); // 830470: call 0x84be10
        R.push((R.esi >>> 0)); // 830475: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830476: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83047b: add esp, 4
        R.m.w32(((0xdd7ee4) | 0) >>> 0, (R.ebx >>> 0)); // 83047e: mov dword ptr [0xdd7ee4], ebx
        pc = 0x830484; continue;
      case 0x830484:
        R.esi = (R.m.u32(((0xde2f74) | 0) >>> 0)) | 0; // 830484: mov esi, dword ptr [0xde2f74]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 83048a: cmp esi, ebx
        if (R.zf) { pc = 0x8304a4; continue; } // 83048c: je 0x8304a4
        pc = 0x83048e; continue;
      case 0x83048e:
        R.ecx = ((R.esi >>> 0)) | 0; // 83048e: mov ecx, esi
        R.call(0x9227d0, { n: 0, thisEcx: true, calleeClean: false }); // 830490: call 0x9227d0
        R.push((R.esi >>> 0)); // 830495: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 830496: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 83049b: add esp, 4
        R.m.w32(((0xde2f74) | 0) >>> 0, (R.ebx >>> 0)); // 83049e: mov dword ptr [0xde2f74], ebx
        pc = 0x8304a4; continue;
      case 0x8304a4:
        R.esi = (R.m.u32(((0xb74430) | 0) >>> 0)) | 0; // 8304a4: mov esi, dword ptr [0xb74430]
        R.sub((R.esi >>> 0), (R.ebx >>> 0), 32); // 8304aa: cmp esi, ebx
        if (R.zf) { pc = 0x8304c4; continue; } // 8304ac: je 0x8304c4
        pc = 0x8304ae; continue;
      case 0x8304ae:
        R.ecx = ((R.esi >>> 0)) | 0; // 8304ae: mov ecx, esi
        R.call(0x7da690, { n: 0, thisEcx: true, calleeClean: false }); // 8304b0: call 0x7da690
        R.push((R.esi >>> 0)); // 8304b5: push esi
        R.call(0x944c94, { n: 1, thisEcx: false, calleeClean: false }); // 8304b6: call 0x944c94
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8304bb: add esp, 4
        R.m.w32(((0xb74430) | 0) >>> 0, (R.ebx >>> 0)); // 8304be: mov dword ptr [0xb74430], ebx
        pc = 0x8304c4; continue;
      case 0x8304c4:
        R.push(0xa813ac); // 8304c4: push 0xa813ac
        R.call(0x90cd50, { n: 1, thisEcx: false, calleeClean: false }); // 8304c9: call 0x90cd50
        R.eax = (R.m.u32(((0xae2338) | 0) >>> 0)) | 0; // 8304ce: mov eax, dword ptr [0xae2338]
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8304d3: add esp, 4
        R.sub((R.eax >>> 0), (R.ebx >>> 0), 32); // 8304d6: cmp eax, ebx
        R.esi = (R.pop()) | 0; // 8304d8: pop esi
        if (R.zf) { pc = 0x8304ea; continue; } // 8304d9: je 0x8304ea
        pc = 0x8304db; continue;
      case 0x8304db:
        R.push((R.eax >>> 0)); // 8304db: push eax
        R.call(0x9452ca, { n: 1, thisEcx: true, calleeClean: false }); // 8304dc: call 0x9452ca
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 8304e1: add esp, 4
        R.m.w32(((0xae2338) | 0) >>> 0, (R.ebx >>> 0)); // 8304e4: mov dword ptr [0xae2338], ebx
        pc = 0x8304ea; continue;
      case 0x8304ea:
        R.call(0x528080, { n: 0, thisEcx: false, calleeClean: false }); // 8304ea: call 0x528080
        R.push(0xffffffff); // 8304ef: push -1
        R.push(0x7d1); // 8304f1: push 0x7d1
        R.push((R.ebx >>> 0)); // 8304f6: push ebx
        R.push(0x1); // 8304f7: push 1
        R.ecx = (0xae2c90) | 0; // 8304f9: mov ecx, 0xae2c90
        R.call(0x54a130, { n: 4, thisEcx: true, calleeClean: true }); // 8304fe: call 0x54a130
        R.m.w8(((0xae2c88) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 830503: mov byte ptr [0xae2c88], bl
        R.m.w32(((0xdd711c) | 0) >>> 0, (R.ebx >>> 0)); // 830509: mov dword ptr [0xdd711c], ebx
        R.m.w32(((0xdd7130) | 0) >>> 0, (R.ebx >>> 0)); // 83050f: mov dword ptr [0xdd7130], ebx
        R.eax = (0x1) | 0; // 830515: mov eax, 1
        R.ebx = (R.pop()) | 0; // 83051a: pop ebx
        return R.ret(0); // 83051b: ret 
      default: throw new Error(`f_82ff40: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
