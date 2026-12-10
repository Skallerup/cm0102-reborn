// 0x53d7f0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_53d7f0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x53d7f0;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x53d7f0:
        R.ecx = (R.m.u32(((R.esp + 0x4) | 0) >>> 0)) | 0; // 53d7f0: mov ecx, dword ptr [esp + 4]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 53d7f4: test ecx, ecx
        if (R.zf) { pc = 0x53d8f5; continue; } // 53d7f6: je 0x53d8f5
        pc = 0x53d7fc; continue;
      case 0x53d7fc:
        R.eax = (R.m.u32(((R.ecx + 0x53) | 0) >>> 0)) | 0; // 53d7fc: mov eax, dword ptr [ecx + 0x53]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 53d7ff: test eax, eax
        if (R.zf) { pc = 0x53d8f5; continue; } // 53d801: je 0x53d8f5
        pc = 0x53d807; continue;
      case 0x53d807:
        R.eax = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 53d807: mov eax, dword ptr [eax]
        R.edx = (R.m.u32(((0x9cf488) | 0) >>> 0)) | 0; // 53d809: mov edx, dword ptr [0x9cf488]
        R.sub((R.eax >>> 0), (R.edx >>> 0), 32); // 53d80f: cmp eax, edx
        if (!R.zf) { pc = 0x53d8f5; continue; } // 53d811: jne 0x53d8f5
        pc = 0x53d817; continue;
      case 0x53d817:
        R.eax = (R.m.u32(((R.ecx) | 0) >>> 0)) | 0; // 53d817: mov eax, dword ptr [ecx]
        R.ecx = (R.m.u32(((0x9d0120) | 0) >>> 0)) | 0; // 53d819: mov ecx, dword ptr [0x9d0120]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 53d81f: cmp eax, ecx
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d821: je 0x53d8ef
        pc = 0x53d827; continue;
      case 0x53d827:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 53d827: cmp eax, dword ptr [0x9d0134]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d82d: je 0x53d8ef
        pc = 0x53d833; continue;
      case 0x53d833:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e4) | 0) >>> 0), 32); // 53d833: cmp eax, dword ptr [0x9d02e4]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d839: je 0x53d8ef
        pc = 0x53d83f; continue;
      case 0x53d83f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02e8) | 0) >>> 0), 32); // 53d83f: cmp eax, dword ptr [0x9d02e8]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d845: je 0x53d8ef
        pc = 0x53d84b; continue;
      case 0x53d84b:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02ec) | 0) >>> 0), 32); // 53d84b: cmp eax, dword ptr [0x9d02ec]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d851: je 0x53d8ef
        pc = 0x53d857; continue;
      case 0x53d857:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02f0) | 0) >>> 0), 32); // 53d857: cmp eax, dword ptr [0x9d02f0]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d85d: je 0x53d8ef
        pc = 0x53d863; continue;
      case 0x53d863:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02f4) | 0) >>> 0), 32); // 53d863: cmp eax, dword ptr [0x9d02f4]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d869: je 0x53d8ef
        pc = 0x53d86f; continue;
      case 0x53d86f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02f8) | 0) >>> 0), 32); // 53d86f: cmp eax, dword ptr [0x9d02f8]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d875: je 0x53d8ef
        pc = 0x53d877; continue;
      case 0x53d877:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d02fc) | 0) >>> 0), 32); // 53d877: cmp eax, dword ptr [0x9d02fc]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d87d: je 0x53d8ef
        pc = 0x53d87f; continue;
      case 0x53d87f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0304) | 0) >>> 0), 32); // 53d87f: cmp eax, dword ptr [0x9d0304]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d885: je 0x53d8ef
        pc = 0x53d887; continue;
      case 0x53d887:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0308) | 0) >>> 0), 32); // 53d887: cmp eax, dword ptr [0x9d0308]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d88d: je 0x53d8ef
        pc = 0x53d88f; continue;
      case 0x53d88f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d030c) | 0) >>> 0), 32); // 53d88f: cmp eax, dword ptr [0x9d030c]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d895: je 0x53d8ef
        pc = 0x53d897; continue;
      case 0x53d897:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0310) | 0) >>> 0), 32); // 53d897: cmp eax, dword ptr [0x9d0310]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d89d: je 0x53d8ef
        pc = 0x53d89f; continue;
      case 0x53d89f:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0314) | 0) >>> 0), 32); // 53d89f: cmp eax, dword ptr [0x9d0314]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8a5: je 0x53d8ef
        pc = 0x53d8a7; continue;
      case 0x53d8a7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0318) | 0) >>> 0), 32); // 53d8a7: cmp eax, dword ptr [0x9d0318]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8ad: je 0x53d8ef
        pc = 0x53d8af; continue;
      case 0x53d8af:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d031c) | 0) >>> 0), 32); // 53d8af: cmp eax, dword ptr [0x9d031c]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8b5: je 0x53d8ef
        pc = 0x53d8b7; continue;
      case 0x53d8b7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0320) | 0) >>> 0), 32); // 53d8b7: cmp eax, dword ptr [0x9d0320]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8bd: je 0x53d8ef
        pc = 0x53d8bf; continue;
      case 0x53d8bf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0324) | 0) >>> 0), 32); // 53d8bf: cmp eax, dword ptr [0x9d0324]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8c5: je 0x53d8ef
        pc = 0x53d8c7; continue;
      case 0x53d8c7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0328) | 0) >>> 0), 32); // 53d8c7: cmp eax, dword ptr [0x9d0328]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8cd: je 0x53d8ef
        pc = 0x53d8cf; continue;
      case 0x53d8cf:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d032c) | 0) >>> 0), 32); // 53d8cf: cmp eax, dword ptr [0x9d032c]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8d5: je 0x53d8ef
        pc = 0x53d8d7; continue;
      case 0x53d8d7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0330) | 0) >>> 0), 32); // 53d8d7: cmp eax, dword ptr [0x9d0330]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8dd: je 0x53d8ef
        pc = 0x53d8df; continue;
      case 0x53d8df:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0334) | 0) >>> 0), 32); // 53d8df: cmp eax, dword ptr [0x9d0334]
        if (R.zf) { pc = 0x53d8ef; continue; } // 53d8e5: je 0x53d8ef
        pc = 0x53d8e7; continue;
      case 0x53d8e7:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0338) | 0) >>> 0), 32); // 53d8e7: cmp eax, dword ptr [0x9d0338]
        if (!R.zf) { pc = 0x53d8f5; continue; } // 53d8ed: jne 0x53d8f5
        pc = 0x53d8ef; continue;
      case 0x53d8ef:
        R.eax = (0x1) | 0; // 53d8ef: mov eax, 1
        return R.ret(0); // 53d8f4: ret 
      case 0x53d8f5:
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 53d8f5: xor eax, eax
        return R.ret(0); // 53d8f7: ret 
      default: throw new Error(`f_53d7f0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
