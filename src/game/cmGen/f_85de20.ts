// 0x85de20 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 417c10=2tc, 5e8290=9, 90d130=0, 944c9f=0, 944cff=5t, 944e46=1, 945333=4, 945667=2t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_85de20(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x85de20;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x85de20:
        R.esp = (R.sub((R.esp >>> 0), 0x208, 32)) | 0; // 85de20: sub esp, 0x208
        R.push((R.ebx >>> 0)); // 85de26: push ebx
        R.push((R.ebp >>> 0)); // 85de27: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x214) | 0) >>> 0)) | 0; // 85de28: mov ebp, dword ptr [esp + 0x214]
        R.push((R.esi >>> 0)); // 85de2f: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 85de30: test ebp, ebp
        R.esi = ((R.ecx >>> 0)) | 0; // 85de32: mov esi, ecx
        if (R.zf) { pc = 0x85df47; continue; } // 85de34: je 0x85df47
        pc = 0x85de3a; continue;
      case 0x85de3a:
        R.ebx = (R.m.u32(((R.esp + 0x21c) | 0) >>> 0)) | 0; // 85de3a: mov ebx, dword ptr [esp + 0x21c]
        R.logic((R.ebx >>> 0) & (R.ebx >>> 0), 32); // 85de41: test ebx, ebx
        if (R.zf) { pc = 0x85df47; continue; } // 85de43: je 0x85df47
        pc = 0x85de49; continue;
      case 0x85de49:
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85de49: mov ecx, dword ptr [esi]
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 85de4b: test ecx, ecx
        if (!R.zf) { pc = 0x85dea0; continue; } // 85de4d: jne 0x85dea0
        pc = 0x85de4f; continue;
      case 0x85de4f:
        R.push(0x168); // 85de4f: push 0x168
        R.call(0x944e46, { n: 1, thisEcx: false, calleeClean: false }); // 85de54: call 0x944e46
        R.esp = (R.add((R.esp >>> 0), 0x4, 32)) | 0; // 85de59: add esp, 4
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 85de5c: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85de5e: test eax, eax
        if (!R.zf) { pc = 0x85de97; continue; } // 85de60: jne 0x85de97
        pc = 0x85de62; continue;
      case 0x85de62:
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85de62: lea eax, [esp + 0x14]
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85de66: lea ecx, [esp + 0x114]
        R.push((R.eax >>> 0)); // 85de6d: push eax
        R.push((R.ecx >>> 0)); // 85de6e: push ecx
        R.push(0x0); // 85de6f: push 0
        R.push(0x0); // 85de71: push 0
        R.push(0xa835b0); // 85de73: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85de78: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85de7d: add esp, 0x14
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85de80: lea edx, [esp + 0x14]
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85de84: lea eax, [esp + 0x114]
        R.push(0x81b); // 85de8b: push 0x81b
        R.push((R.edx >>> 0)); // 85de90: push edx
        R.push((R.eax >>> 0)); // 85de91: push eax
        pc = 0x85df77; continue; // 85de92: jmp 0x85df77
      case 0x85de97:
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, 0x1e); // 85de97: mov dword ptr [esi + 8], 0x1e
        pc = 0x85defa; continue; // 85de9e: jmp 0x85defa
      case 0x85dea0:
        R.eax = (R.m.u32(((R.esi + 0x8) | 0) >>> 0)) | 0; // 85dea0: mov eax, dword ptr [esi + 8]
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85dea3: mov edx, dword ptr [esi + 4]
        R.sub((R.edx >>> 0), (R.eax >>> 0), 32); // 85dea6: cmp edx, eax
        if (!R.zf) { pc = 0x85defa; continue; } // 85dea8: jne 0x85defa
        pc = 0x85deaa; continue;
      case 0x85deaa:
        R.edx = (((R.eax + R.eax * 2 + 0x5a) | 0)) | 0; // 85deaa: lea edx, [eax + eax*2 + 0x5a]
        R.edx = (R.shl((R.edx >>> 0), 0x2, 32)) | 0; // 85deae: shl edx, 2
        R.push((R.edx >>> 0)); // 85deb1: push edx
        R.push((R.ecx >>> 0)); // 85deb2: push ecx
        R.call(0x945667, { n: 2, thisEcx: true, calleeClean: false }); // 85deb3: call 0x945667
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 85deb8: add esp, 8
        R.m.w32(((R.esi) | 0) >>> 0, (R.eax >>> 0)); // 85debb: mov dword ptr [esi], eax
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 85debd: test eax, eax
        if (!R.zf) { pc = 0x85def6; continue; } // 85debf: jne 0x85def6
        pc = 0x85dec1; continue;
      case 0x85dec1:
        R.eax = (((R.esp + 0x114) | 0)) | 0; // 85dec1: lea eax, [esp + 0x114]
        R.ecx = (((R.esp + 0x14) | 0)) | 0; // 85dec8: lea ecx, [esp + 0x14]
        R.push((R.eax >>> 0)); // 85decc: push eax
        R.push((R.ecx >>> 0)); // 85decd: push ecx
        R.push(0x0); // 85dece: push 0
        R.push(0x0); // 85ded0: push 0
        R.push(0xa835b0); // 85ded2: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85ded7: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85dedc: add esp, 0x14
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85dedf: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85dee6: lea eax, [esp + 0x14]
        R.push(0x82b); // 85deea: push 0x82b
        R.push((R.edx >>> 0)); // 85deef: push edx
        R.push((R.eax >>> 0)); // 85def0: push eax
        pc = 0x85df77; continue; // 85def1: jmp 0x85df77
      case 0x85def6:
        R.m.w32(((R.esi + 0x8) | 0) >>> 0, R.add(R.m.u32(((R.esi + 0x8) | 0) >>> 0), 0x1e, 32)); // 85def6: add dword ptr [esi + 8], 0x1e
        pc = 0x85defa; continue;
      case 0x85defa:
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85defa: mov eax, dword ptr [esi + 4]
        R.edx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85defd: mov edx, dword ptr [esi]
        R.push((R.ebx >>> 0)); // 85deff: push ebx
        R.ecx = (((R.eax + R.eax * 2) | 0)) | 0; // 85df00: lea ecx, [eax + eax*2]
        R.eax = (R.m.u32(((R.ebp) | 0) >>> 0)) | 0; // 85df03: mov eax, dword ptr [ebp]
        R.m.w32(((R.edx + R.ecx * 4) | 0) >>> 0, (R.eax >>> 0)); // 85df06: mov dword ptr [edx + ecx*4], eax
        R.eax = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85df09: mov eax, dword ptr [esi + 4]
        R.ecx = (((R.esp + 0x10) | 0)) | 0; // 85df0c: lea ecx, [esp + 0x10]
        R.edx = (((R.eax + R.eax * 2) | 0)) | 0; // 85df10: lea edx, [eax + eax*2]
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85df13: mov eax, dword ptr [esi]
        R.push((R.ecx >>> 0)); // 85df15: push ecx
        R.ecx = (((R.eax + R.edx * 4 + 0x4) | 0)) | 0; // 85df16: lea ecx, [eax + edx*4 + 4]
        R.call(0x417c10, { n: 2, thisEcx: true, calleeClean: true }); // 85df1a: call 0x417c10
        R.edx = (R.m.u32(((R.esi + 0x4) | 0) >>> 0)) | 0; // 85df1f: mov edx, dword ptr [esi + 4]
        R.ecx = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 85df22: mov ecx, dword ptr [esi]
        R.edx = (R.incdec((R.edx >>> 0), 1, 32)) | 0; // 85df24: inc edx
        R.push(0x85e380); // 85df25: push 0x85e380
        R.eax = ((R.edx >>> 0)) | 0; // 85df2a: mov eax, edx
        R.push(0xc); // 85df2c: push 0xc
        R.push((R.eax >>> 0)); // 85df2e: push eax
        R.push((R.ecx >>> 0)); // 85df2f: push ecx
        R.m.w32(((R.esi + 0x4) | 0) >>> 0, (R.edx >>> 0)); // 85df30: mov dword ptr [esi + 4], edx
        R.call(0x945333, { n: 4, thisEcx: false, calleeClean: false }); // 85df33: call 0x945333
        R.esp = (R.add((R.esp >>> 0), 0x10, 32)) | 0; // 85df38: add esp, 0x10
        R.esi = (R.pop()) | 0; // 85df3b: pop esi
        R.ebp = (R.pop()) | 0; // 85df3c: pop ebp
        R.ebx = (R.pop()) | 0; // 85df3d: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 85df3e: add esp, 0x208
        return R.ret(2); // 85df44: ret 8
      case 0x85df47:
        R.edx = (((R.esp + 0x114) | 0)) | 0; // 85df47: lea edx, [esp + 0x114]
        R.eax = (((R.esp + 0x14) | 0)) | 0; // 85df4e: lea eax, [esp + 0x14]
        R.push((R.edx >>> 0)); // 85df52: push edx
        R.push((R.eax >>> 0)); // 85df53: push eax
        R.push(0x0); // 85df54: push 0
        R.push(0x0); // 85df56: push 0
        R.push(0xa835b0); // 85df58: push 0xa835b0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 85df5d: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 85df62: add esp, 0x14
        R.ecx = (((R.esp + 0x114) | 0)) | 0; // 85df65: lea ecx, [esp + 0x114]
        R.edx = (((R.esp + 0x14) | 0)) | 0; // 85df6c: lea edx, [esp + 0x14]
        R.push(0x810); // 85df70: push 0x810
        R.push((R.ecx >>> 0)); // 85df75: push ecx
        R.push((R.edx >>> 0)); // 85df76: push edx
        pc = 0x85df77; continue;
      case 0x85df77:
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 85df77: call 0x90d130
        R.push((R.eax >>> 0)); // 85df7c: push eax
        R.push(0x9870e8); // 85df7d: push 0x9870e8
        R.push(0xae24d0); // 85df82: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 85df87: call 0x944c9f
        R.push(0x0); // 85df8c: push 0
        R.push(0xae24d0); // 85df8e: push 0xae24d0
        R.push(0x9870e0); // 85df93: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 85df98: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 85df9d: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 85dfa0: mov dword ptr [0xb67a34], 0
        R.esi = (R.pop()) | 0; // 85dfaa: pop esi
        R.ebp = (R.pop()) | 0; // 85dfab: pop ebp
        R.ebx = (R.pop()) | 0; // 85dfac: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x208, 32)) | 0; // 85dfad: add esp, 0x208
        return R.ret(2); // 85dfb3: ret 8
      default: throw new Error(`f_85de20: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
