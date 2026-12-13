// 0x7ad0e0 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 53c590=3, 53d980=3, 540a50=3, 7ad220=3c, 8ce990=4tc
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_7ad0e0(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x7ad0e0;
  for (;;) {
    if (TRACE.on) { const np = TRACE.f!(pc, R); if (np) pc = np; }
    switch (pc) {
      case 0x7ad0e0:
        R.esp = (R.sub((R.esp >>> 0), 0x14, 32)) | 0; // 7ad0e0: sub esp, 0x14
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.ecx >>> 0)); // 7ad0e3: mov dword ptr [esp + 0x10], ecx
        R.push((R.ebp >>> 0)); // 7ad0e7: push ebp
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7ad0e8: mov ecx, dword ptr [0xae2350]
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 7ad0ee: xor eax, eax
        R.push((R.esi >>> 0)); // 7ad0f0: push esi
        R.esi = (R.m.u32(((0xae23b4) | 0) >>> 0)) | 0; // 7ad0f1: mov esi, dword ptr [0xae23b4]
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 7ad0f7: lea edx, [ecx + ecx]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7ad0fa: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad100: sub ecx, edx
        R.ebp = (0xffff9e58) | 0; // 7ad102: mov ebp, 0xffff9e58
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 7ad107: test ecx, ecx
        R.m.w32(((R.esp + 0xc) | 0) >>> 0, (R.eax >>> 0)); // 7ad109: mov dword ptr [esp + 0xc], eax
        R.m.w32(((R.esp + 0x8) | 0) >>> 0, (R.eax >>> 0)); // 7ad10d: mov dword ptr [esp + 8], eax
        if (R.cLE) { pc = 0x7ad20b; continue; } // 7ad111: jle 0x7ad20b
        pc = 0x7ad117; continue;
      case 0x7ad117:
        R.push((R.ebx >>> 0)); // 7ad117: push ebx
        R.push((R.edi >>> 0)); // 7ad118: push edi
        R.edi = (R.m.u32(((R.esp + 0x28) | 0) >>> 0)) | 0; // 7ad119: mov edi, dword ptr [esp + 0x28]
        pc = 0x7ad11d; continue;
      case 0x7ad11d:
        R.edx = (R.m.u32(((R.esi + 0x53) | 0) >>> 0)) | 0; // 7ad11d: mov edx, dword ptr [esi + 0x53]
        R.push(0x1); // 7ad120: push 1
        R.push((R.edx >>> 0)); // 7ad122: push edx
        R.push((R.edi >>> 0)); // 7ad123: push edi
        R.call(0x53d980, { n: 3, thisEcx: false, calleeClean: false }); // 7ad124: call 0x53d980
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7ad129: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad12c: test eax, eax
        if (!R.zf) { pc = 0x7ad1dd; continue; } // 7ad12e: jne 0x7ad1dd
        pc = 0x7ad134; continue;
      case 0x7ad134:
        R.eax = (((R.esp + 0x18) | 0)) | 0; // 7ad134: lea eax, [esp + 0x18]
        R.push(0x1); // 7ad138: push 1
        R.push((R.eax >>> 0)); // 7ad13a: push eax
        R.push((R.esi >>> 0)); // 7ad13b: push esi
        R.call(0x540a50, { n: 3, thisEcx: false, calleeClean: false }); // 7ad13c: call 0x540a50
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7ad141: add esp, 0xc
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad144: test eax, eax
        if (R.zf) { pc = 0x7ad154; continue; } // 7ad146: je 0x7ad154
        pc = 0x7ad148; continue;
      case 0x7ad148:
        R.eax = (R.m.u32(((R.esp + 0x18) | 0) >>> 0)) | 0; // 7ad148: mov eax, dword ptr [esp + 0x18]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad14c: test eax, eax
        if (R.zf) { pc = 0x7ad1dd; continue; } // 7ad14e: je 0x7ad1dd
        pc = 0x7ad154; continue;
      case 0x7ad154:
        R.eax = (R.m.u32(((R.edi + 0x1e) | 0) >>> 0)) | 0; // 7ad154: mov eax, dword ptr [edi + 0x1e]
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad157: test eax, eax
        if (R.zf) { pc = 0x7ad192; continue; } // 7ad159: je 0x7ad192
        pc = 0x7ad15b; continue;
      case 0x7ad15b:
        R.ecx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 7ad15b: mov ecx, dword ptr [eax]
        R.eax = (R.m.u32(((0x9cf424) | 0) >>> 0)) | 0; // 7ad15d: mov eax, dword ptr [0x9cf424]
        R.sub((R.ecx >>> 0), (R.eax >>> 0), 32); // 7ad162: cmp ecx, eax
        if (!R.zf) { pc = 0x7ad192; continue; } // 7ad164: jne 0x7ad192
        pc = 0x7ad166; continue;
      case 0x7ad166:
        R.eax = (R.m.u32(((R.esi) | 0) >>> 0)) | 0; // 7ad166: mov eax, dword ptr [esi]
        R.ecx = (R.m.u32(((0x9d0120) | 0) >>> 0)) | 0; // 7ad168: mov ecx, dword ptr [0x9d0120]
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7ad16e: cmp eax, ecx
        if (R.zf) { pc = 0x7ad192; continue; } // 7ad170: je 0x7ad192
        pc = 0x7ad172; continue;
      case 0x7ad172:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0134) | 0) >>> 0), 32); // 7ad172: cmp eax, dword ptr [0x9d0134]
        if (R.zf) { pc = 0x7ad192; continue; } // 7ad178: je 0x7ad192
        pc = 0x7ad17a; continue;
      case 0x7ad17a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0128) | 0) >>> 0), 32); // 7ad17a: cmp eax, dword ptr [0x9d0128]
        if (R.zf) { pc = 0x7ad192; continue; } // 7ad180: je 0x7ad192
        pc = 0x7ad182; continue;
      case 0x7ad182:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d01a0) | 0) >>> 0), 32); // 7ad182: cmp eax, dword ptr [0x9d01a0]
        if (R.zf) { pc = 0x7ad192; continue; } // 7ad188: je 0x7ad192
        pc = 0x7ad18a; continue;
      case 0x7ad18a:
        R.sub((R.eax >>> 0), R.m.u32(((0x9d0124) | 0) >>> 0), 32); // 7ad18a: cmp eax, dword ptr [0x9d0124]
        if (!R.zf) { pc = 0x7ad1dd; continue; } // 7ad190: jne 0x7ad1dd
        pc = 0x7ad192; continue;
      case 0x7ad192:
        R.push(0x0); // 7ad192: push 0
        R.push(0x0); // 7ad194: push 0
        R.push((R.esi >>> 0)); // 7ad196: push esi
        R.call(0x53c590, { n: 3, thisEcx: false, calleeClean: false }); // 7ad197: call 0x53c590
        R.ecx = (R.m.u32(((0xde1f54) | 0) >>> 0)) | 0; // 7ad19c: mov ecx, dword ptr [0xde1f54]
        R.esp = (R.add((R.esp >>> 0), 0xc, 32)) | 0; // 7ad1a2: add esp, 0xc
        R.edx = (((R.esp + 0x28) | 0)) | 0; // 7ad1a5: lea edx, [esp + 0x28]
        R.ebx = ((R.ebx & 0xffffff00) | (((((R.eax >>> 0) & 0xff)) & 0xff) << 0)) | 0; // 7ad1a9: mov bl, al
        R.push(0x0); // 7ad1ab: push 0
        R.push((R.edx >>> 0)); // 7ad1ad: push edx
        R.push((R.esi >>> 0)); // 7ad1ae: push esi
        R.push((R.edi >>> 0)); // 7ad1af: push edi
        R.m.w8(((R.esp + 0x2c) | 0) >>> 0, ((R.ebx >>> 0) & 0xff)); // 7ad1b0: mov byte ptr [esp + 0x2c], bl
        R.call(0x8ce990, { n: 4, thisEcx: true, calleeClean: true }); // 7ad1b4: call 0x8ce990
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 7ad1b9: test eax, eax
        if (R.zf) { pc = 0x7ad1dd; continue; } // 7ad1bb: je 0x7ad1dd
        pc = 0x7ad1bd; continue;
      case 0x7ad1bd:
        R.sub(((R.ebx >>> 0) & 0xff), 0x32, 8); // 7ad1bd: cmp bl, 0x32
        if (!R.cL) { pc = 0x7ad1dd; continue; } // 7ad1c0: jge 0x7ad1dd
        pc = 0x7ad1c2; continue;
      case 0x7ad1c2:
        R.eax = (R.m.u32(((R.esp + 0x1c) | 0) >>> 0)) | 0; // 7ad1c2: mov eax, dword ptr [esp + 0x1c]
        R.ecx = (R.m.u32(((R.esp + 0x20) | 0) >>> 0)) | 0; // 7ad1c6: mov ecx, dword ptr [esp + 0x20]
        R.push((R.eax >>> 0)); // 7ad1ca: push eax
        R.push((R.esi >>> 0)); // 7ad1cb: push esi
        R.push((R.edi >>> 0)); // 7ad1cc: push edi
        R.call(0x7ad220, { n: 3, thisEcx: false, calleeClean: true }); // 7ad1cd: call 0x7ad220
        R.sub(((R.eax >>> 0) & 0xffff), ((R.ebp >>> 0) & 0xffff), 16); // 7ad1d2: cmp ax, bp
        if (R.cLE) { pc = 0x7ad1dd; continue; } // 7ad1d5: jle 0x7ad1dd
        pc = 0x7ad1d7; continue;
      case 0x7ad1d7:
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.esi >>> 0)); // 7ad1d7: mov dword ptr [esp + 0x14], esi
        R.ebp = ((R.eax >>> 0)) | 0; // 7ad1db: mov ebp, eax
        pc = 0x7ad1dd; continue;
      case 0x7ad1dd:
        R.ecx = (R.m.u32(((0xae2350) | 0) >>> 0)) | 0; // 7ad1dd: mov ecx, dword ptr [0xae2350]
        R.eax = (R.m.u32(((R.esp + 0x10) | 0) >>> 0)) | 0; // 7ad1e3: mov eax, dword ptr [esp + 0x10]
        R.eax = (R.incdec((R.eax >>> 0), 1, 32)) | 0; // 7ad1e7: inc eax
        R.esi = (R.add((R.esi >>> 0), 0x245, 32)) | 0; // 7ad1e8: add esi, 0x245
        R.edx = (((R.ecx + R.ecx) | 0)) | 0; // 7ad1ee: lea edx, [ecx + ecx]
        R.ecx = (R.m.u32(((0xae235c) | 0) >>> 0)) | 0; // 7ad1f1: mov ecx, dword ptr [0xae235c]
        R.ecx = (R.sub((R.ecx >>> 0), (R.edx >>> 0), 32)) | 0; // 7ad1f7: sub ecx, edx
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.eax >>> 0)); // 7ad1f9: mov dword ptr [esp + 0x10], eax
        R.sub((R.eax >>> 0), (R.ecx >>> 0), 32); // 7ad1fd: cmp eax, ecx
        if (R.cL) { pc = 0x7ad11d; continue; } // 7ad1ff: jl 0x7ad11d
        pc = 0x7ad205; continue;
      case 0x7ad205:
        R.eax = (R.m.u32(((R.esp + 0x14) | 0) >>> 0)) | 0; // 7ad205: mov eax, dword ptr [esp + 0x14]
        R.edi = (R.pop()) | 0; // 7ad209: pop edi
        R.ebx = (R.pop()) | 0; // 7ad20a: pop ebx
        pc = 0x7ad20b; continue;
      case 0x7ad20b:
        R.esi = (R.pop()) | 0; // 7ad20b: pop esi
        R.ebp = (R.pop()) | 0; // 7ad20c: pop ebp
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 7ad20d: add esp, 0x14
        return R.ret(1); // 7ad210: ret 4
      default: throw new Error(`f_7ad0e0: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
