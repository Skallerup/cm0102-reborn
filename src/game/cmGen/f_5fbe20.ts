// 0x5fbe20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53b900=1, 5409b0=1, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5fbe20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5fbe20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5fbe20:
        R.eax = (R.m.u32(((R.esp + 0xc) | 0) >>> 0)) | 0; // 5fbe20: mov eax, dword ptr [esp + 0xc]
        R.esp = (R.sub((R.esp >>> 0), 0x200, 32)) | 0; // 5fbe24: sub esp, 0x200
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fbe2a: test eax, eax
        R.push((R.ebx >>> 0)); // 5fbe2c: push ebx
        R.push((R.ebp >>> 0)); // 5fbe2d: push ebp
        R.push((R.esi >>> 0)); // 5fbe2e: push esi
        R.push((R.edi >>> 0)); // 5fbe2f: push edi
        R.edi = ((R.ecx >>> 0)) | 0; // 5fbe30: mov edi, ecx
        if (!R.zf) { pc = 0x5fbe4f; continue; } // 5fbe32: jne 0x5fbe4f
        pc = 0x5fbe34; continue;
      case 0x5fbe34:
        R.eax = (((R.m.u16(((0xb77c7a) | 0) >>> 0)) << 16 >> 16)) | 0; // 5fbe34: movsx eax, word ptr [0xb77c7a]
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbe3b: lea eax, [eax + eax*2]
        R.eax = (R.shl((R.eax >>> 0), 0x8, 32)) | 0; // 5fbe3e: shl eax, 8
        R.eax = (R.m.u32(((R.eax + 0xb74c26) | 0) >>> 0)) | 0; // 5fbe41: mov eax, dword ptr [eax + 0xb74c26]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fbe47: test eax, eax
        if (R.zf) { pc = 0x5fbff7; continue; } // 5fbe49: je 0x5fbff7
        pc = 0x5fbe4f; continue;
      case 0x5fbe4f:
        R.ebp = (R.m.u32(((R.esp + 0x218) | 0) >>> 0)) | 0; // 5fbe4f: mov ebp, dword ptr [esp + 0x218]
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5fbe56: test ebp, ebp
        if (!R.zf) { pc = 0x5fbe5d; continue; } // 5fbe58: jne 0x5fbe5d
        pc = 0x5fbe5a; continue;
      case 0x5fbe5a:
        R.ebp = (R.m.u32(((R.eax + 0x39) | 0) >>> 0)) | 0; // 5fbe5a: mov ebp, dword ptr [eax + 0x39]
        pc = 0x5fbe5d; continue;
      case 0x5fbe5d:
        R.esi = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5fbe5d: mov esi, dword ptr [eax]
        R.ecx = (R.m.u32(((0xae2364) | 0) >>> 0)) | 0; // 5fbe5f: mov ecx, dword ptr [0xae2364]
        R.esi = (R.sub((R.esi >>> 0), (R.ecx >>> 0), 32)) | 0; // 5fbe65: sub esi, ecx
        R.esi = (R.add((R.esi >>> 0), 0x10, 32)) | 0; // 5fbe67: add esi, 0x10
        if (R.sf) { pc = 0x5fbf94; continue; } // 5fbe6a: js 0x5fbf94
        pc = 0x5fbe70; continue;
      case 0x5fbe70:
        R.ecx = (R.m.u32(((R.edi + 0x4) | 0) >>> 0)) | 0; // 5fbe70: mov ecx, dword ptr [edi + 4]
        R.ecx = (R.incdec((R.ecx >>> 0), -1, 32)) | 0; // 5fbe73: dec ecx
        R.sub((R.esi >>> 0), (R.ecx >>> 0), 32); // 5fbe74: cmp esi, ecx
        if (!R.cLE) { pc = 0x5fbf94; continue; } // 5fbe76: jg 0x5fbf94
        pc = 0x5fbe7c; continue;
      case 0x5fbe7c:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5fbe7c: test ebp, ebp
        if (R.zf) { pc = 0x5fbeb9; continue; } // 5fbe7e: je 0x5fbeb9
        pc = 0x5fbe80; continue;
      case 0x5fbe80:
        R.push((R.ebp >>> 0)); // 5fbe80: push ebp
        R.call(0x5409b0, { n: 1, thisEcx: false, calleeClean: false }); // 5fbe81: call 0x5409b0
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fbe86: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fbe89: test eax, eax
        if (R.zf) { pc = 0x5fbeb9; continue; } // 5fbe8b: je 0x5fbeb9
        pc = 0x5fbe8d; continue;
      case 0x5fbe8d:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5fbe8d: lea eax, [esi + esi*4]
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fbe90: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fbe93: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbe95: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fbe97: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbe9a: add eax, esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbe9c: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fbe9f: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fbea2: mov eax, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 5fbea4: pop edi
        R.esi = (R.pop()) | 0; // 5fbea5: pop esi
        R.ebp = (R.pop()) | 0; // 5fbea6: pop ebp
        R.m.w8(((R.edx + R.eax + 0x9a69) | 0) >>> 0, 0x4); // 5fbea7: mov byte ptr [edx + eax + 0x9a69], 4
        R.ebx = (R.pop()) | 0; // 5fbeaf: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbeb0: add esp, 0x200
        return R.ret(3); // 5fbeb6: ret 0xc
      case 0x5fbeb9:
        R.ebx = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 5fbeb9: mov ebx, dword ptr [esp + 0x214]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5fbec0: test ebx, ebx
        if (R.zf) { pc = 0x5fbf01; continue; } // 5fbec2: je 0x5fbf01
        pc = 0x5fbec4; continue;
      case 0x5fbec4:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5fbec4: test ebp, ebp
        if (R.zf) { pc = 0x5fbf3e; continue; } // 5fbec6: je 0x5fbf3e
        pc = 0x5fbec8; continue;
      case 0x5fbec8:
        R.push((R.ebp >>> 0)); // 5fbec8: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5fbec9: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fbece: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fbed1: test eax, eax
        if (R.zf) { pc = 0x5fbf01; continue; } // 5fbed3: je 0x5fbf01
        pc = 0x5fbed5; continue;
      case 0x5fbed5:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5fbed5: lea eax, [esi + esi*4]
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fbed8: mov edx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 5fbeda: pop edi
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fbedb: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fbede: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbee0: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fbee2: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbee5: add eax, esi
        R.esi = (R.pop()) | 0; // 5fbee7: pop esi
        R.ebp = (R.pop()) | 0; // 5fbee8: pop ebp
        R.ebx = (R.pop()) | 0; // 5fbee9: pop ebx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbeea: lea eax, [eax + eax*2]
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fbeed: lea ecx, [eax + eax*4]
        R.m.w8(((R.ecx + R.edx + 0x9a69) | 0) >>> 0, 0x3); // 5fbef0: mov byte ptr [ecx + edx + 0x9a69], 3
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbef8: add esp, 0x200
        return R.ret(3); // 5fbefe: ret 0xc
      case 0x5fbf01:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5fbf01: test ebp, ebp
        if (R.zf) { pc = 0x5fbf3e; continue; } // 5fbf03: je 0x5fbf3e
        pc = 0x5fbf05; continue;
      case 0x5fbf05:
        R.push((R.ebp >>> 0)); // 5fbf05: push ebp
        R.call(0x53b900, { n: 1, thisEcx: false, calleeClean: false }); // 5fbf06: call 0x53b900
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 5fbf0b: add esp, 4
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5fbf0e: test eax, eax
        if (R.zf) { pc = 0x5fbf3e; continue; } // 5fbf10: je 0x5fbf3e
        pc = 0x5fbf12; continue;
      case 0x5fbf12:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5fbf12: lea eax, [esi + esi*4]
        R.ecx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fbf15: mov ecx, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 5fbf17: pop edi
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fbf18: lea eax, [eax + eax*8]
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fbf1b: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbf1d: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fbf1f: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbf22: add eax, esi
        R.esi = (R.pop()) | 0; // 5fbf24: pop esi
        R.ebp = (R.pop()) | 0; // 5fbf25: pop ebp
        R.ebx = (R.pop()) | 0; // 5fbf26: pop ebx
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbf27: lea eax, [eax + eax*2]
        R.eax = (((R.eax + R.eax * 4) | 0)) | 0; // 5fbf2a: lea eax, [eax + eax*4]
        R.m.w8(((R.eax + R.ecx + 0x9a69) | 0) >>> 0, 0x2); // 5fbf2d: mov byte ptr [eax + ecx + 0x9a69], 2
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbf35: add esp, 0x200
        return R.ret(3); // 5fbf3b: ret 0xc
      case 0x5fbf3e:
        R.eax = (((R.esi + R.esi * 4) | 0)) | 0; // 5fbf3e: lea eax, [esi + esi*4]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 5fbf41: test ebx, ebx
        R.eax = (((R.eax + R.eax * 8) | 0)) | 0; // 5fbf43: lea eax, [eax + eax*8]
        if (R.zf) { pc = 0x5fbf6e; continue; } // 5fbf46: je 0x5fbf6e
        pc = 0x5fbf48; continue;
      case 0x5fbf48:
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fbf48: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbf4a: sub eax, esi
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fbf4c: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbf4f: add eax, esi
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbf51: lea eax, [eax + eax*2]
        R.edx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fbf54: lea edx, [eax + eax*4]
        R.eax = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fbf57: mov eax, dword ptr [edi]
        R.edi = (R.pop()) | 0; // 5fbf59: pop edi
        R.esi = (R.pop()) | 0; // 5fbf5a: pop esi
        R.ebp = (R.pop()) | 0; // 5fbf5b: pop ebp
        R.m.w8(((R.edx + R.eax + 0x9a69) | 0) >>> 0, 0x1); // 5fbf5c: mov byte ptr [edx + eax + 0x9a69], 1
        R.ebx = (R.pop()) | 0; // 5fbf64: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbf65: add esp, 0x200
        return R.ret(3); // 5fbf6b: ret 0xc
      case 0x5fbf6e:
        R.eax = (R.shl((R.eax >>> 0), 0x1, 32)) | 0; // 5fbf6e: shl eax, 1
        R.eax = (R.sub((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbf70: sub eax, esi
        R.edx = (R.m.u32(((R.edi) | 0) >>> 0)) | 0; // 5fbf72: mov edx, dword ptr [edi]
        R.eax = (R.shl((R.eax >>> 0), 0x5, 32)) | 0; // 5fbf74: shl eax, 5
        R.eax = (R.add((R.eax >>> 0), (R.esi >>> 0), 32)) | 0; // 5fbf77: add eax, esi
        R.edi = (R.pop()) | 0; // 5fbf79: pop edi
        R.esi = (R.pop()) | 0; // 5fbf7a: pop esi
        R.ebp = (R.pop()) | 0; // 5fbf7b: pop ebp
        R.eax = (((R.eax + R.eax * 2) | 0)) | 0; // 5fbf7c: lea eax, [eax + eax*2]
        R.ebx = (R.pop()) | 0; // 5fbf7f: pop ebx
        R.ecx = (((R.eax + R.eax * 4) | 0)) | 0; // 5fbf80: lea ecx, [eax + eax*4]
        R.m.w8(((R.ecx + R.edx + 0x9a69) | 0) >>> 0, 0x0); // 5fbf83: mov byte ptr [ecx + edx + 0x9a69], 0
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbf8b: add esp, 0x200
        return R.ret(3); // 5fbf91: ret 0xc
      case 0x5fbf94:
        R.eax = (((R.esp + 0x10) | 0)) | 0; // 5fbf94: lea eax, [esp + 0x10]
        R.ecx = (((R.esp + 0x110) | 0)) | 0; // 5fbf98: lea ecx, [esp + 0x110]
        R.push((R.eax >>> 0)); // 5fbf9f: push eax
        R.push((R.ecx >>> 0)); // 5fbfa0: push ecx
        R.push(0x0); // 5fbfa1: push 0
        R.push(0x0); // 5fbfa3: push 0
        R.push(0x9cf11c); // 5fbfa5: push 0x9cf11c
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5fbfaa: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5fbfaf: add esp, 0x14
        R.edx = (((R.esp + 0x10) | 0)) | 0; // 5fbfb2: lea edx, [esp + 0x10]
        R.eax = (((R.esp + 0x110) | 0)) | 0; // 5fbfb6: lea eax, [esp + 0x110]
        R.push(0x167); // 5fbfbd: push 0x167
        R.push((R.edx >>> 0)); // 5fbfc2: push edx
        R.push((R.eax >>> 0)); // 5fbfc3: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5fbfc4: call 0x90d130
        R.push((R.eax >>> 0)); // 5fbfc9: push eax
        R.push(0x9870e8); // 5fbfca: push 0x9870e8
        R.push(0xae24d0); // 5fbfcf: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5fbfd4: call 0x944c9f
        R.push(0x0); // 5fbfd9: push 0
        R.push(0xae24d0); // 5fbfdb: push 0xae24d0
        R.push(0x9870e0); // 5fbfe0: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5fbfe5: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5fbfea: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5fbfed: mov dword ptr [0xb67a34], 0
        pc = 0x5fbff7; continue;
      case 0x5fbff7:
        R.edi = (R.pop()) | 0; // 5fbff7: pop edi
        R.esi = (R.pop()) | 0; // 5fbff8: pop esi
        R.ebp = (R.pop()) | 0; // 5fbff9: pop ebp
        R.ebx = (R.pop()) | 0; // 5fbffa: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x200, 32)) | 0; // 5fbffb: add esp, 0x200
        return R.ret(3); // 5fc001: ret 0xc
      default: throw new Error(`f_5fbe20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
