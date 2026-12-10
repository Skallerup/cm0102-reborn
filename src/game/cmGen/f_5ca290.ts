// 0x5ca290 – mekanisk oversat instruktion for instruktion fra cm0102.exe 3.9.68 af ~/cm0102-engine/tools/x86ts.py
// (transfer/kontrakt runde 2, 13/11-2026). Ret ikke i hånden – generér igen. Køretid: ./x86.ts.
// Kaldte funktioner (n argumenter, this, kaldte rydder, float): 54c5b0=2tc, 5c6b70=3c, 5e8290=9, 66f4e0=5, 90d130=0, 944c9f=0, 944cff=5t
/* eslint-disable */
import type { CmCtx } from '../cmMem';
import { enter, TRACE } from './x86';

export function f_5ca290(c: CmCtx, ecx: number, args: number[]): number {
  const R = enter(c, ecx, args);
  let pc = 0x5ca290;
  for (;;) {
    if (TRACE.on) TRACE.f!(pc, R);
    switch (pc) {
      case 0x5ca290:
        R.esp = (R.sub((R.esp >>> 0), 0x210, 32)) | 0; // 5ca290: sub esp, 0x210
        R.push((R.ebx >>> 0)); // 5ca296: push ebx
        R.push((R.ebp >>> 0)); // 5ca297: push ebp
        R.ebp = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5ca298: mov ebp, dword ptr [esp + 0x224]
        R.push((R.esi >>> 0)); // 5ca29f: push esi
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ca2a0: test ebp, ebp
        R.push((R.edi >>> 0)); // 5ca2a2: push edi
        R.ebx = ((R.ecx >>> 0)) | 0; // 5ca2a3: mov ebx, ecx
        if (R.zf) { pc = 0x5ca32b; continue; } // 5ca2a5: je 0x5ca32b
        pc = 0x5ca2ab; continue;
      case 0x5ca2ab:
        R.sub(R.m.u16(((R.esp + 0x230) | 0) >>> 0), 0x64, 16); // 5ca2ab: cmp word ptr [esp + 0x230], 0x64
        if (!R.cL) { pc = 0x5ca32b; continue; } // 5ca2b4: jge 0x5ca32b
        pc = 0x5ca2b6; continue;
      case 0x5ca2b6:
        R.eax = (((R.esp + 0x20) | 0)) | 0; // 5ca2b6: lea eax, [esp + 0x20]
        R.ecx = (((R.esp + 0x120) | 0)) | 0; // 5ca2ba: lea ecx, [esp + 0x120]
        R.push((R.eax >>> 0)); // 5ca2c1: push eax
        R.push((R.ecx >>> 0)); // 5ca2c2: push ecx
        R.push(0x0); // 5ca2c3: push 0
        R.push(0x0); // 5ca2c5: push 0
        R.push(0x9cd0a0); // 5ca2c7: push 0x9cd0a0
        R.call(0x944cff, { n: 5, thisEcx: true, calleeClean: false }); // 5ca2cc: call 0x944cff
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ca2d1: add esp, 0x14
        R.edx = (((R.esp + 0x20) | 0)) | 0; // 5ca2d4: lea edx, [esp + 0x20]
        R.eax = (((R.esp + 0x120) | 0)) | 0; // 5ca2d8: lea eax, [esp + 0x120]
        R.push(0x1575); // 5ca2df: push 0x1575
        R.push((R.edx >>> 0)); // 5ca2e4: push edx
        R.push((R.eax >>> 0)); // 5ca2e5: push eax
        R.call(0x90d130, { n: 0, thisEcx: false, calleeClean: false }); // 5ca2e6: call 0x90d130
        R.push((R.eax >>> 0)); // 5ca2eb: push eax
        R.push(0x9870e8); // 5ca2ec: push 0x9870e8
        R.push(0xae24d0); // 5ca2f1: push 0xae24d0
        R.call(0x944c9f, { n: 0, thisEcx: false, calleeClean: false }); // 5ca2f6: call 0x944c9f
        R.push(0x0); // 5ca2fb: push 0
        R.push(0xae24d0); // 5ca2fd: push 0xae24d0
        R.push(0x9870e0); // 5ca302: push 0x9870e0
        R.call(0x5e8290, { n: 9, thisEcx: false, calleeClean: false }); // 5ca307: call 0x5e8290
        R.esp = (R.add((R.esp >>> 0), 0x24, 32)) | 0; // 5ca30c: add esp, 0x24
        R.m.w32(((0xb67a34) | 0) >>> 0, 0x0); // 5ca30f: mov dword ptr [0xb67a34], 0
        pc = 0x5ca319; continue;
      case 0x5ca319:
        R.edi = (R.pop()) | 0; // 5ca319: pop edi
        R.esi = (R.pop()) | 0; // 5ca31a: pop esi
        R.ebp = (R.pop()) | 0; // 5ca31b: pop ebp
        R.eax = (0x1) | 0; // 5ca31c: mov eax, 1
        R.ebx = (R.pop()) | 0; // 5ca321: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ca322: add esp, 0x210
        return R.ret(4); // 5ca328: ret 0x10
      case 0x5ca32b:
        R.esi = (R.m.u32(((R.esp + 0x228) | 0) >>> 0)) | 0; // 5ca32b: mov esi, dword ptr [esp + 0x228]
        R.logic((R.esi >>> 0) & (R.esi >>> 0), 32); // 5ca332: test esi, esi
        if (R.zf) { pc = 0x5ca373; continue; } // 5ca334: je 0x5ca373
        pc = 0x5ca336; continue;
      case 0x5ca336:
        R.ecx = (((R.esp + 0x18) | 0)) | 0; // 5ca336: lea ecx, [esp + 0x18]
        R.push(0x2); // 5ca33a: push 2
        R.push((R.ecx >>> 0)); // 5ca33c: push ecx
        R.ecx = (0xae2c90) | 0; // 5ca33d: mov ecx, 0xae2c90
        R.call(0x54c5b0, { n: 2, thisEcx: true, calleeClean: true }); // 5ca342: call 0x54c5b0
        R.edx = (R.m.u32(((R.eax) | 0) >>> 0)) | 0; // 5ca347: mov edx, dword ptr [eax]
        R.eax = (R.m.u32(((R.eax + 0x4) | 0) >>> 0)) | 0; // 5ca349: mov eax, dword ptr [eax + 4]
        R.ecx = ((R.ecx & 0xffff0000) | (((R.m.u16(((R.esi + 0x6) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ca34c: mov cx, word ptr [esi + 6]
        R.m.w32(((R.esp + 0x14) | 0) >>> 0, (R.eax >>> 0)); // 5ca350: mov dword ptr [esp + 0x14], eax
        R.eax = (((R.esi + 0x4) | 0)) | 0; // 5ca354: lea eax, [esi + 4]
        R.m.w32(((R.esp + 0x10) | 0) >>> 0, (R.edx >>> 0)); // 5ca357: mov dword ptr [esp + 0x10], edx
        R.edi = ((R.edi & 0xffff0000) | (((R.m.u16(((R.esp + 0x12) | 0) >>> 0)) & 0xffff) << 0)) | 0; // 5ca35b: mov di, word ptr [esp + 0x12]
        R.sub(((R.edi >>> 0) & 0xffff), ((R.ecx >>> 0) & 0xffff), 16); // 5ca360: cmp di, cx
        if (!R.cBE) { pc = 0x5ca373; continue; } // 5ca363: ja 0x5ca373
        pc = 0x5ca365; continue;
      case 0x5ca365:
        if (R.cf) { pc = 0x5ca394; continue; } // 5ca365: jb 0x5ca394
        pc = 0x5ca367; continue;
      case 0x5ca367:
        R.ecx = (R.logic((R.ecx >>> 0) ^ (R.ecx >>> 0), 32)) | 0; // 5ca367: xor ecx, ecx
        R.sub(((R.edx >>> 0) & 0xffff), R.m.u16(((R.eax) | 0) >>> 0), 16); // 5ca369: cmp dx, word ptr [eax]
        R.ecx = ((R.ecx & 0xffffff00) | (((!R.cLE ? 1 : 0) & 0xff) << 0)) | 0; // 5ca36c: setg cl
        R.logic((R.ecx >>> 0) & (R.ecx >>> 0), 32); // 5ca36f: test ecx, ecx
        if (R.zf) { pc = 0x5ca394; continue; } // 5ca371: je 0x5ca394
        pc = 0x5ca373; continue;
      case 0x5ca373:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ca373: test ebp, ebp
        if (R.zf) { pc = 0x5ca385; continue; } // 5ca375: je 0x5ca385
        pc = 0x5ca377; continue;
      case 0x5ca377:
        R.push(0x9cd1d4); // 5ca377: push 0x9cd1d4
        R.push((R.ebp >>> 0)); // 5ca37c: push ebp
        R.call(0x66f4e0, { n: 2, thisEcx: false, calleeClean: false }); // 5ca37d: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x8, 32)) | 0; // 5ca382: add esp, 8
        pc = 0x5ca385; continue;
      case 0x5ca385:
        R.edi = (R.pop()) | 0; // 5ca385: pop edi
        R.esi = (R.pop()) | 0; // 5ca386: pop esi
        R.ebp = (R.pop()) | 0; // 5ca387: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ca388: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5ca38a: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ca38b: add esp, 0x210
        return R.ret(4); // 5ca391: ret 0x10
      case 0x5ca394:
        R.ecx = ((R.ecx & 0xffffff00) | (((R.m.u8(((R.esi + 0xc) | 0) >>> 0)) & 0xff) << 0)) | 0; // 5ca394: mov cl, byte ptr [esi + 0xc]
        R.esi = (R.m.u32(((R.esp + 0x224) | 0) >>> 0)) | 0; // 5ca397: mov esi, dword ptr [esp + 0x224]
        R.push((R.ecx >>> 0)); // 5ca39e: push ecx
        R.push((R.esi >>> 0)); // 5ca39f: push esi
        R.push((R.eax >>> 0)); // 5ca3a0: push eax
        R.ecx = ((R.ebx >>> 0)) | 0; // 5ca3a1: mov ecx, ebx
        R.call(0x5c6b70, { n: 3, thisEcx: false, calleeClean: true }); // 5ca3a3: call 0x5c6b70
        R.logic((R.eax >>> 0) & (R.eax >>> 0), 32); // 5ca3a8: test eax, eax
        if (!R.zf) { pc = 0x5ca319; continue; } // 5ca3aa: jne 0x5ca319
        pc = 0x5ca3b0; continue;
      case 0x5ca3b0:
        R.logic((R.ebp >>> 0) & (R.ebp >>> 0), 32); // 5ca3b0: test ebp, ebp
        if (R.zf) { pc = 0x5ca3cc; continue; } // 5ca3b2: je 0x5ca3cc
        pc = 0x5ca3b4; continue;
      case 0x5ca3b4:
        R.eax = (((R.m.u8(((R.esi + 0x52) | 0) >>> 0)) << 24 >> 24)) | 0; // 5ca3b4: movsx eax, byte ptr [esi + 0x52]
        R.esi = (R.add((R.esi >>> 0), 0x38, 32)) | 0; // 5ca3b8: add esi, 0x38
        R.push((R.esi >>> 0)); // 5ca3bb: push esi
        R.push((R.eax >>> 0)); // 5ca3bc: push eax
        R.push((R.eax >>> 0)); // 5ca3bd: push eax
        R.push(0x9cd188); // 5ca3be: push 0x9cd188
        R.push((R.ebp >>> 0)); // 5ca3c3: push ebp
        R.call(0x66f4e0, { n: 5, thisEcx: false, calleeClean: false }); // 5ca3c4: call 0x66f4e0
        R.esp = (R.add((R.esp >>> 0), 0x14, 32)) | 0; // 5ca3c9: add esp, 0x14
        pc = 0x5ca3cc; continue;
      case 0x5ca3cc:
        R.edi = (R.pop()) | 0; // 5ca3cc: pop edi
        R.esi = (R.pop()) | 0; // 5ca3cd: pop esi
        R.ebp = (R.pop()) | 0; // 5ca3ce: pop ebp
        R.eax = (R.logic((R.eax >>> 0) ^ (R.eax >>> 0), 32)) | 0; // 5ca3cf: xor eax, eax
        R.ebx = (R.pop()) | 0; // 5ca3d1: pop ebx
        R.esp = (R.add((R.esp >>> 0), 0x210, 32)) | 0; // 5ca3d2: add esp, 0x210
        return R.ret(4); // 5ca3d8: ret 0x10
      default: throw new Error(`f_5ca290: ukendt adresse ${pc.toString(16)}`);
    }
  }
}
